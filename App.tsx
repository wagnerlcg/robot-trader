import React, { useState, useEffect, useCallback, useRef } from 'react';
import { BotStatus, Trade, LogEntry, Strategy, TradeResult } from './types';
import { ASSETS, INDICATORS, TIMEFRAMES } from './constants';
import { generateTradingStrategy } from './services/geminiService';
import Header from './components/Header';
import Disclaimer from './components/Disclaimer';
import ControlPanel from './components/ControlPanel';
import StrategyDisplay from './components/StrategyDisplay';
import LiveChart from './components/LiveChart';
import TradeHistory from './components/TradeHistory';
import LogPanel from './components/LogPanel';
import ConnectionPanel from './components/ConnectionPanel';

const PAYOUT_RATE = 0.87; // Payout de 87% para vitórias

const App: React.FC = () => {
    const [botStatus, setBotStatus] = useState<BotStatus>(BotStatus.STOPPED);
    const [isConnected, setIsConnected] = useState(false);
    const [selectedBroker, setSelectedBroker] = useState('');
    const [accountType, setAccountType] = useState<'REAL' | 'PRÁTICA'>('PRÁTICA');

    // --- Novas Configurações de Risco ---
    const [entryAmount, setEntryAmount] = useState(10);
    const [stopWin, setStopWin] = useState(50);
    const [stopLoss, setStopLoss] = useState(50);
    const [sessionPnl, setSessionPnl] = useState(0);
    // ------------------------------------

    const [config, setConfig] = useState({
        asset: ASSETS[0],
        timeframe: TIMEFRAMES[0],
        indicators: [INDICATORS[0], INDICATORS[2]],
    });
    const [strategy, setStrategy] = useState<Strategy | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [trades, setTrades] = useState<Trade[]>([]);
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const [chartData, setChartData] = useState<{ time: number; value: number }[]>([]);

    const tradeIntervalRef = useRef<number | null>(null);

    const addLog = useCallback((message: string, type: 'INFO' | 'SUCCESS' | 'ERROR' = 'INFO') => {
        setLogs(prev => [...prev, { timestamp: new Date(), message, type }].slice(-100));
    }, []);

    useEffect(() => {
        addLog('Bem-vindo ao Robô Trader IA. Conecte-se a uma corretora para começar.');
        const now = Date.now();
        setChartData(
            Array.from({ length: 30 }, (_, i) => ({
                time: now - (30 - i) * 5000,
                value: 1.07000 + (Math.random() - 0.5) * 0.001
            }))
        );
    }, [addLog]);

    const handleStopBot = useCallback(() => {
        if (botStatus === BotStatus.STOPPED) return;

        setBotStatus(BotStatus.STOPPED);
        if (tradeIntervalRef.current) {
            clearInterval(tradeIntervalRef.current);
            tradeIntervalRef.current = null;
        }
    }, [botStatus]);

    // Efeito para checar Stop Win/Loss após cada atualização de PnL
    useEffect(() => {
        if (botStatus !== BotStatus.RUNNING) return;

        if (sessionPnl >= stopWin) {
            addLog(`Meta de Stop Win atingida: R$ ${stopWin.toFixed(2)}. Parando o robô.`, 'SUCCESS');
            handleStopBot();
        } else if (sessionPnl <= -stopLoss) {
            addLog(`Limite de Stop Loss atingido: -R$ ${stopLoss.toFixed(2)}. Parando o robô.`, 'ERROR');
            handleStopBot();
        }
    }, [sessionPnl, stopWin, stopLoss, botStatus, addLog, handleStopBot]);


    const handleConnect = (broker: string, accType: 'REAL' | 'PRÁTICA') => {
        setIsConnected(true);
        setSelectedBroker(broker);
        setAccountType(accType);
        addLog(`Conectado com sucesso à ${broker} na conta ${accType}.`, 'SUCCESS');
    };

    const handleDisconnect = () => {
        handleStopBot();
        setIsConnected(false);
        addLog(`Desconectado de ${selectedBroker}.`, 'INFO');
        setSelectedBroker('');
    };

    const handleGenerateStrategy = async () => {
        if (!isConnected) {
            addLog('Por favor, conecte-se a uma corretora antes de gerar uma estratégia.', 'ERROR');
            return;
        }
        setIsGenerating(true);
        addLog(`Gerando estratégia para ${config.asset} usando ${config.indicators.join(', ')}...`);
        try {
            const result = await generateTradingStrategy(config.asset, config.indicators, config.timeframe, 'Medium');
            setStrategy(result);
            addLog(`Nova estratégia "${result.strategyName}" gerada com sucesso.`, 'SUCCESS');
        } catch (error) {
            console.error(error);
            const errorMessage = error instanceof Error ? error.message : "Ocorreu um erro desconhecido.";
            addLog(`Falha ao gerar estratégia: ${errorMessage}`, 'ERROR');
            setStrategy(null);
        }
        setIsGenerating(false);
    };

    const runSimulation = useCallback(() => {
        setChartData(prev => {
            const lastValue = prev.length > 0 ? prev[prev.length - 1].value : 1.07100;
            const newValue = lastValue + (Math.random() - 0.5) * 0.0002;
            const newData = [...prev.slice(-59), { time: Date.now(), value: parseFloat(newValue.toFixed(5)) }];
            return newData;
        });

        if (Math.random() > 0.7) {
            const result = Math.random() > 0.4 ? TradeResult.WIN : TradeResult.LOSS;
            const pnl = result === TradeResult.WIN ? entryAmount * PAYOUT_RATE : -entryAmount;
            
            const trade: Trade = {
                id: Date.now().toString(),
                asset: config.asset,
                timestamp: new Date(),
                direction: Math.random() > 0.5 ? 'CALL' : 'PUT',
                amount: entryAmount,
                result: result,
                pnl: pnl,
            };

            setSessionPnl(prev => prev + pnl);
            setTrades(prev => [trade, ...prev].slice(-20));
            addLog(`Executado ${trade.direction} em ${trade.asset}. Resultado: ${trade.result} (R$ ${pnl.toFixed(2)})`);
        }
    }, [config.asset, addLog, entryAmount]);

    const handleStartBot = () => {
        if (!isConnected) {
            addLog('Não é possível iniciar, robô não está conectado à corretora.', 'ERROR');
            return;
        }
        if (!strategy) {
            addLog('Não é possível iniciar o robô sem uma estratégia.', 'ERROR');
            return;
        }
        setSessionPnl(0); // Reseta o PnL da sessão
        setBotStatus(BotStatus.RUNNING);
        addLog(`Robô iniciado com a estratégia: "${strategy.strategyName}".`, 'SUCCESS');
        addLog(`Configurações: Entrada R$ ${entryAmount}, Stop Win R$ ${stopWin}, Stop Loss R$ ${stopLoss}.`);
        runSimulation();
        tradeIntervalRef.current = window.setInterval(runSimulation, 5000);
    };

    const handleStopBotByUser = () => {
        if (botStatus === BotStatus.RUNNING) {
            addLog('Robô parado pelo usuário.', 'INFO');
        }
        handleStopBot();
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4">
            <Header status={botStatus} isConnected={isConnected} sessionPnl={sessionPnl} accountType={accountType} />
            <Disclaimer />
            <main className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4">
                <div className="lg:col-span-1 xl:col-span-1 flex flex-col gap-4">
                    <ConnectionPanel 
                        onConnect={handleConnect}
                        onDisconnect={handleDisconnect}
                        isConnected={isConnected}
                        botStatus={botStatus}
                        addLog={addLog}
                    />
                    <ControlPanel
                        config={config}
                        setConfig={setConfig}
                        entryAmount={entryAmount}
                        setEntryAmount={setEntryAmount}
                        stopWin={stopWin}
                        setStopWin={setStopWin}
                        stopLoss={stopLoss}
                        setStopLoss={setStopLoss}
                        onGenerate={handleGenerateStrategy}
                        onStart={handleStartBot}
                        onStop={handleStopBotByUser}
                        isGenerating={isGenerating}
                        botStatus={botStatus}
                        hasStrategy={!!strategy}
                        isConnected={isConnected}
                    />
                    <StrategyDisplay strategy={strategy} isLoading={isGenerating} />
                </div>
                <div className="lg:col-span-2 xl:col-span-3 flex flex-col gap-4">
                    <LiveChart data={chartData} asset={config.asset} />
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 h-[300px] xl:h-auto">
                         <TradeHistory trades={trades} />
                         <LogPanel logs={logs} />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;