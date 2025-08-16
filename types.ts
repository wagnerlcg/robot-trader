export enum BotStatus {
    RUNNING = 'EXECUTANDO',
    STOPPED = 'PARADO',
}

export enum TradeResult {
    WIN = 'VITÓRIA',
    LOSS = 'DERROTA',
}

export interface Trade {
    id: string;
    timestamp: Date;
    asset: string;
    direction: 'CALL' | 'PUT';
    amount: number;
    result: TradeResult;
    pnl: number;
}

export interface LogEntry {
    timestamp: Date;
    message: string;
    type: 'INFO' | 'SUCCESS' | 'ERROR';
}

export interface Strategy {
    strategyName: string;
    description: string;
    entryConditions: {
        call: string;
        put: string;
    };
}