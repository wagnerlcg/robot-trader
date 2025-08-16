import React from 'react';
import { BotStatus } from '../types';
import CogIcon from './icons/CogIcon';

interface HeaderProps {
    status: BotStatus;
    isConnected: boolean;
    sessionPnl: number;
    accountType: 'REAL' | 'PRÁTICA';
}

const Header: React.FC<HeaderProps> = ({ status, isConnected, sessionPnl, accountType }) => {
    const isRunning = status === BotStatus.RUNNING;
    const statusColor = isRunning ? 'bg-green-500' : 'bg-red-500';
    const connectionColor = isConnected ? 'bg-green-500' : 'bg-gray-500';
    const pnlColor = sessionPnl >= 0 ? 'text-green-400' : 'text-red-400';
    const accountTypeColor = accountType === 'REAL' ? 'text-yellow-400' : 'text-cyan-400';

    return (
        <header className="flex justify-between items-center p-4 bg-gray-800 rounded-lg shadow-lg">
            <div className="flex items-center space-x-3">
                <CogIcon className="h-8 w-8 text-cyan-500" />
                <h1 className="text-xl md:text-2xl font-bold text-white tracking-wider">
                    Opções Binárias <span className="text-cyan-500">Robô IA</span>
                </h1>
            </div>
            <div className="flex items-center space-x-2 md:space-x-4">
                 <div className="flex items-center space-x-3">
                    <span className="hidden md:inline text-sm font-medium text-gray-400">CONTA</span>
                     <div className={`flex items-center px-3 py-1 bg-gray-900 rounded-full font-bold text-xs md:text-sm ${accountTypeColor}`}>
                        {isConnected ? accountType : '-'}
                    </div>
                </div>
                 <div className="flex items-center space-x-3">
                    <span className="hidden md:inline text-sm font-medium text-gray-400">CONEXÃO</span>
                    <div className="flex items-center space-x-2 px-3 py-1 bg-gray-900 rounded-full">
                        <span className={`h-3 w-3 rounded-full ${connectionColor}`}></span>
                        <span className="font-bold text-xs md:text-sm">{isConnected ? 'CONECTADO' : 'DESCONECTADO'}</span>
                    </div>
                </div>
                 <div className="flex items-center space-x-3">
                    <span className="hidden md:inline text-sm font-medium text-gray-400">L/P SESSÃO</span>
                    <div className="flex items-center px-3 py-1 bg-gray-900 rounded-full">
                        <span className={`font-bold text-xs md:text-sm ${pnlColor}`}>
                           R$ {sessionPnl.toFixed(2)}
                        </span>
                    </div>
                </div>
                 <div className="flex items-center space-x-3">
                    <span className="hidden md:inline text-sm font-medium text-gray-400">ROBÔ</span>
                    <div className="flex items-center space-x-2 px-3 py-1 bg-gray-900 rounded-full">
                        <span className={`h-3 w-3 rounded-full ${statusColor} ${isRunning ? 'animate-pulse' : ''}`}></span>
                        <span className="font-bold text-xs md:text-sm">{status}</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;