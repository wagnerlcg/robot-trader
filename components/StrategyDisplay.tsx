import React from 'react';
import { Strategy } from '../types';
import DashboardCard from './DashboardCard';

interface StrategyDisplayProps {
    strategy: Strategy | null;
    isLoading: boolean;
}

const StrategyDisplay: React.FC<StrategyDisplayProps> = ({ strategy, isLoading }) => {
    return (
        <DashboardCard title="Estratégia Ativa" className="flex-grow">
            {isLoading ? (
                <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                        <svg className="animate-spin mx-auto h-10 w-10 text-cyan-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <p className="mt-2 text-gray-400">Consultando o oráculo de IA...</p>
                    </div>
                </div>
            ) : strategy ? (
                <div className="space-y-4 text-sm">
                    <div>
                        <h3 className="text-cyan-400 font-bold text-lg">{strategy.strategyName}</h3>
                        <p className="text-gray-300 italic">"{strategy.description}"</p>
                    </div>
                    <div className="p-3 bg-green-900/50 rounded-md border border-green-700">
                        <h4 className="font-semibold text-green-400">Condição de CALL:</h4>
                        <p className="text-gray-300">{strategy.entryConditions.call}</p>
                    </div>
                    <div className="p-3 bg-red-900/50 rounded-md border border-red-700">
                        <h4 className="font-semibold text-red-400">Condição de PUT:</h4>
                        <p className="text-gray-300">{strategy.entryConditions.put}</p>
                    </div>
                </div>
            ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                    <p>Nenhuma estratégia carregada. Gere uma para começar.</p>
                </div>
            )}
        </DashboardCard>
    );
};

export default StrategyDisplay;