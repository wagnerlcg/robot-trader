import React from 'react';
import { BotStatus } from '../types';
import { ASSETS, TIMEFRAMES, INDICATORS } from '../constants';
import DashboardCard from './DashboardCard';
import PlayIcon from './icons/PlayIcon';
import StopIcon from './icons/StopIcon';
import CogIcon from './icons/CogIcon';

interface Config {
    asset: string;
    timeframe: string;
    indicators: string[];
}

interface ControlPanelProps {
    config: Config;
    setConfig: React.Dispatch<React.SetStateAction<Config>>;
    entryAmount: number;
    setEntryAmount: React.Dispatch<React.SetStateAction<number>>;
    stopWin: number;
    setStopWin: React.Dispatch<React.SetStateAction<number>>;
    stopLoss: number;
    setStopLoss: React.Dispatch<React.SetStateAction<number>>;
    onGenerate: () => void;
    onStart: () => void;
    onStop: () => void;
    isGenerating: boolean;
    botStatus: BotStatus;
    hasStrategy: boolean;
    isConnected: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
    config,
    setConfig,
    entryAmount,
    setEntryAmount,
    stopWin,
    setStopWin,
    stopLoss,
    setStopLoss,
    onGenerate,
    onStart,
    onStop,
    isGenerating,
    botStatus,
    hasStrategy,
    isConnected
}) => {
    
    const handleIndicatorChange = (indicator: string) => {
        setConfig(prev => {
            const newIndicators = prev.indicators.includes(indicator)
                ? prev.indicators.filter(i => i !== indicator)
                : [...prev.indicators, indicator];
            return { ...prev, indicators: newIndicators };
        });
    };
    
    const isDisabled = !isConnected || botStatus === BotStatus.RUNNING;
    
    const renderSelect = (label: string, value: string, options: string[], field: keyof Omit<Config, 'indicators'>) => (
        <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
            <select
                value={value}
                onChange={(e) => setConfig(prev => ({ ...prev, [field]: e.target.value }))}
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                disabled={isDisabled}
            >
                {options.map(opt => <option key={opt}>{opt}</option>)}
            </select>
        </div>
    );

    const renderNumberInput = (
        label: string, 
        value: number, 
        setter: React.Dispatch<React.SetStateAction<number>>,
        min: number = 1
    ) => (
         <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
            <input
                type="number"
                value={value}
                onChange={(e) => setter(Math.max(min, parseInt(e.target.value, 10) || 0))}
                min={min}
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                disabled={isDisabled}
            />
        </div>
    );

    return (
        <DashboardCard title="Painel de Controle" icon={<CogIcon className="h-6 w-6 text-cyan-500"/>}>
            <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {renderNumberInput('Valor Entrada', entryAmount, setEntryAmount, 1)}
                    {renderNumberInput('Stop Win', stopWin, setStopWin, 1)}
                    {renderNumberInput('Stop Loss', stopLoss, setStopLoss, 1)}
                </div>
                {renderSelect('Ativo', config.asset, ASSETS, 'asset')}
                {renderSelect('Tempo Gráfico', config.timeframe, TIMEFRAMES, 'timeframe')}

                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Indicadores</label>
                    <div className="grid grid-cols-2 gap-2">
                        {INDICATORS.map(indicator => (
                            <button
                                key={indicator}
                                onClick={() => handleIndicatorChange(indicator)}
                                disabled={isDisabled}
                                className={`text-xs px-2 py-1 rounded ${config.indicators.includes(indicator) ? 'bg-cyan-600 text-white' : 'bg-gray-700 hover:bg-gray-600'} transition-colors disabled:bg-gray-600/50 disabled:text-gray-400 disabled:cursor-not-allowed`}
                            >
                                {indicator}
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    onClick={onGenerate}
                    disabled={isGenerating || isDisabled}
                    className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded-md transition-all duration-200 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    {isGenerating ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Gerando Estratégia...
                        </>
                    ) : 'Gerar Estratégia com IA'}
                </button>

                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={onStart}
                        disabled={!hasStrategy || botStatus === BotStatus.RUNNING || !isConnected}
                        className="flex items-center justify-center w-full bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-md transition duration-200 disabled:bg-gray-600 disabled:cursor-not-allowed"
                    >
                        <PlayIcon className="h-5 w-5 mr-2" /> Iniciar Robô
                    </button>
                    <button
                        onClick={onStop}
                        disabled={botStatus === BotStatus.STOPPED}
                        className="flex items-center justify-center w-full bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-md transition duration-200 disabled:bg-gray-600 disabled:cursor-not-allowed"
                    >
                        <StopIcon className="h-5 w-5 mr-2" /> Parar Robô
                    </button>
                </div>
            </div>
        </DashboardCard>
    );
};

export default ControlPanel;