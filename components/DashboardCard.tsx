
import React from 'react';

interface DashboardCardProps {
    title: string;
    icon?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, icon, children, className = '' }) => {
    return (
        <div className={`bg-gray-800 rounded-lg shadow-lg p-4 flex flex-col ${className}`}>
            <div className="flex items-center mb-3">
                {icon}
                <h2 className="text-lg font-semibold text-white ml-2">{title}</h2>
            </div>
            <div className="flex-grow">
                {children}
            </div>
        </div>
    );
};

export default DashboardCard;
