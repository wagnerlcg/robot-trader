import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import DashboardCard from './DashboardCard';

interface ChartData {
    time: number;
    value: number;
}

interface LiveChartProps {
    data: ChartData[];
    asset: string;
}

const LiveChart: React.FC<LiveChartProps> = ({ data, asset }) => {
    const lastValue = data.length > 0 ? data[data.length - 1].value : 0;
    const firstValue = data.length > 0 ? data[0].value : 0;
    const strokeColor = lastValue >= firstValue ? '#22c55e' : '#ef4444';

    return (
        <DashboardCard title={`Gráfico ao Vivo de ${asset}`} className="h-96 min-h-[400px]">
             <ResponsiveContainer width="100%" height="100%">
                <LineChart
                    data={data}
                    margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
                    <XAxis 
                        dataKey="time" 
                        tickFormatter={(unixTime) => new Date(unixTime).toLocaleTimeString()}
                        stroke="#a0aec0"
                        tick={{ fontSize: 12 }}
                    />
                    <YAxis 
                        domain={['dataMin - 0.0001', 'dataMax + 0.0001']}
                        tickFormatter={(value) => value.toFixed(5)}
                        stroke="#a0aec0"
                        tick={{ fontSize: 12 }}
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#1a202c', border: '1px solid #2d3748' }}
                        labelStyle={{ color: '#cbd5e0' }}
                        formatter={(value: number) => [value.toFixed(5), 'Preço']}
                        labelFormatter={(label) => new Date(label).toLocaleString()}
                    />
                    <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke={strokeColor}
                        strokeWidth={2}
                        dot={false} 
                        isAnimationActive={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </DashboardCard>
    );
};

export default LiveChart;