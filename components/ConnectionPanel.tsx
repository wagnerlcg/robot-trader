import React, { useState } from 'react';
import { BotStatus } from '../types';
import { BROKERS } from '../constants';
import DashboardCard from './DashboardCard';
import CogIcon from './icons/CogIcon';

interface ConnectionPanelProps {
    onConnect: (broker: string, accountType: 'REAL' | 'PRÁTICA') => void;
    onDisconnect: () => void;
    isConnected: boolean;
    botStatus: BotStatus;
    addLog: (message: string, type: 'INFO' | 'SUCCESS' | 'ERROR') => void;
}

const ConnectionPanel: React.FC<ConnectionPanelProps> = ({
    onConnect,
    onDisconnect,
    isConnected,
    botStatus,
    addLog
}) => {
    const [selectedBroker, setSelectedBroker] = useState(BROKERS[0]);
    const [apiKey, setApiKey] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [accountType, setAccountType] = useState<'REAL' | 'PRÁTICA'>('PRÁTICA');
    const [isConnecting, setIsConnecting] = useState(false);


    const handleConnectClick = () => {
        if (selectedBroker === 'IQ Option') {
            if (!email.trim() || !password.trim()) {
                addLog('E-mail e senha são obrigatórios para a corretora IQ Option.', 'ERROR');
                return;
            }
        } else {
            if (!apiKey.trim()) {
                addLog('A Chave de API é obrigatória para esta corretora.', 'ERROR');
                return;
            }
        }
        
        setIsConnecting(true);
        addLog(`Tentando conectar à ${selectedBroker} na conta ${accountType}...`, 'INFO');

        // Simula um atraso de rede para tornar a experiência mais realista
        setTimeout(() => {
            // Para este conceito, a conexão sempre será bem-sucedida.
            // Em um aplicativo real, aqui ocorreria a chamada de API real.
            setIsConnecting(false);
            onConnect(selectedBroker, accountType);
        }, 1500);
    };

    const isInteractionDisabled = isConnected || botStatus === BotStatus.RUNNING || isConnecting;

    return (
        <DashboardCard title="Conexão da Corretora" icon={<CogIcon className="h-6 w-6 text-cyan-500" />}>
            <div className="space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Tipo de Conta</label>
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            onClick={() => setAccountType('PRÁTICA')}
                            disabled={isInteractionDisabled}
                            className={`w-full py-2 text-sm font-bold rounded-md transition-colors ${accountType === 'PRÁTICA' ? 'bg-cyan-600 text-white' : 'bg-gray-700 hover:bg-gray-600'} disabled:bg-gray-600/50 disabled:cursor-not-allowed`}
                        >
                            PRÁTICA
                        </button>
                        <button
                            onClick={() => setAccountType('REAL')}
                            disabled={isInteractionDisabled}
                            className={`w-full py-2 text-sm font-bold rounded-md transition-colors ${accountType === 'REAL' ? 'bg-yellow-600 text-white' : 'bg-gray-700 hover:bg-gray-600'} disabled:bg-gray-600/50 disabled:cursor-not-allowed`}
                        >
                            REAL
                        </button>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Corretora</label>
                    <select
                        value={selectedBroker}
                        onChange={(e) => setSelectedBroker(e.target.value)}
                        className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        disabled={isInteractionDisabled}
                    >
                        {BROKERS.map(opt => <option key={opt}>{opt}</option>)}
                    </select>
                </div>
                {selectedBroker === 'IQ Option' ? (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">E-mail</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="seu-email@exemplo.com"
                                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                disabled={isInteractionDisabled}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Senha</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Sua senha"
                                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                disabled={isInteractionDisabled}
                            />
                        </div>
                    </>
                ) : (
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Chave de API (Simulado)</label>
                        <input
                            type="password"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            placeholder="Cole sua chave de API aqui"
                            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            disabled={isInteractionDisabled}
                        />
                    </div>
                )}


                {!isConnected ? (
                    <button
                        onClick={handleConnectClick}
                        disabled={botStatus === BotStatus.RUNNING || isConnecting}
                        className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-md transition-all duration-200 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                        {isConnecting ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Conectando...
                            </>
                        ) : 'Conectar'}
                    </button>
                ) : (
                    <button
                        onClick={onDisconnect}
                        disabled={botStatus === BotStatus.RUNNING}
                        className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-md transition-all duration-200 disabled:bg-gray-600 disabled:cursor-not-allowed"
                    >
                        Desconectar
                    </button>
                )}
            </div>
        </DashboardCard>
    );
};

export default ConnectionPanel;