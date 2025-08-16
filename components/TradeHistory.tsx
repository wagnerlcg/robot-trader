import React from 'react';
import { Trade, TradeResult } from '../types';
import DashboardCard from './DashboardCard';

interface TradeHistoryProps {
    trades: Trade[];
}

const TradeHistory: React.FC<TradeHistoryProps> = ({ trades }) => {
    return (
        <DashboardCard title="Histórico de Operações" className="flex-grow">
            <div className="overflow-auto h-full">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-400 uppercase bg-gray-700/50 sticky top-0">
                        <tr>
                            <th scope="col" className="px-4 py-2">Hora</th>
                            <th scope="col" className="px-4 py-2">Direção</th>
                            <th scope="col" className="px-4 py-2">Resultado</th>
                            <th scope="col" className="px-4 py-2 text-right">Lucro/Perda</th>
                        </tr>
                    </thead>
                    <tbody>
                        {trades.length === 0 && (
                            <tr>
                                <td colSpan={4} className="text-center py-4 text-gray-500">Nenhuma operação ainda.</td>
                            </tr>
                        )}
                        {trades.map((trade) => (
                            <tr key={trade.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                                <td className="px-4 py-2">{trade.timestamp.toLocaleTimeString()}</td>
                                <td className={`px-4 py-2 font-bold ${trade.direction === 'CALL' ? 'text-green-400' : 'text-red-400'}`}>
                                    {trade.direction}
                                </td>
                                <td className={`px-4 py-2 font-bold ${trade.result === TradeResult.WIN ? 'text-green-400' : 'text-red-400'}`}>
                                    {trade.result}
                                </td>
                                <td className={`px-4 py-2 font-bold text-right ${trade.pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                    R$ {trade.pnl.toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </DashboardCard>
    );
};

export default TradeHistory;