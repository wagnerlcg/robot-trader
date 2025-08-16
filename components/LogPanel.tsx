import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';
import DashboardCard from './DashboardCard';

interface LogPanelProps {
    logs: LogEntry[];
}

const LogPanel: React.FC<LogPanelProps> = ({ logs }) => {
    const logContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (logContainerRef.current) {
            logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
        }
    }, [logs]);

    const getLogColor = (type: LogEntry['type']) => {
        switch (type) {
            case 'SUCCESS': return 'text-green-400';
            case 'ERROR': return 'text-red-400';
            default: return 'text-gray-400';
        }
    };

    return (
        <DashboardCard title="Registros" className="flex-grow">
            <div ref={logContainerRef} className="overflow-y-auto h-full bg-gray-900/50 p-2 rounded-md font-mono text-xs">
                 {logs.map((log) => (
                    <div key={log.timestamp.getTime() + log.message} className="flex">
                        <span className="text-gray-500 mr-2">{log.timestamp.toLocaleTimeString()}</span>
                        <span className={getLogColor(log.type)}>{log.message}</span>
                    </div>
                ))}
            </div>
        </DashboardCard>
    );
};

export default LogPanel;