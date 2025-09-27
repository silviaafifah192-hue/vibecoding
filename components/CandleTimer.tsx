import React from 'react';
import { SessionType } from '../types';

interface CandleTimerProps {
    timeRemaining: number;
    totalDuration: number;
    sessionType: SessionType;
    onPlayPause: () => void;
}

const getSessionTitle = (sessionType: SessionType): string => {
    switch (sessionType) {
        case SessionType.WORK:
            return "Waktu Fokus";
        case SessionType.SHORT_BREAK:
            return "Istirahat Singkat";
        case SessionType.LONG_BREAK:
            return "Istirahat Panjang";
        default:
            return "Bersiap";
    }
};

export const CandleTimer: React.FC<CandleTimerProps> = ({ timeRemaining, totalDuration, sessionType, onPlayPause }) => {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    const animationStyle = {
        '--animation-duration': `${totalDuration}s`,
    } as React.CSSProperties;

    return (
        <div style={animationStyle} className="relative z-10">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-black text-gray-900 dark:text-white">{getSessionTitle(sessionType)}</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-2">{formattedTime}</p>
            </div>
            <div 
                className="relative h-72 mb-12 flex items-center justify-center cursor-pointer group"
                onClick={onPlayPause}
                role="button"
                aria-label="Mulai atau jeda timer"
            >
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300 rounded-xl"></div>
                <div className="candle">
                    <div className="wick"></div>
                    <div className="flame-wrapper">
                        <div className="flame-glow"></div>
                        <div className="flame"></div>
                    </div>
                    <div className="wax"></div>
                </div>
            </div>
        </div>
    );
};
