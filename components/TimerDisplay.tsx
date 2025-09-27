import React from 'react';
import { SessionType } from '../types';

interface TimerDisplayProps {
    timeRemaining: number;
    sessionType: SessionType;
    totalDuration: number;
    isSessionComplete: boolean;
    onPlayPause: () => void;
}

const getSessionLabel = (sessionType: SessionType): string => {
    switch (sessionType) {
        case SessionType.WORK:
            return "Waktunya fokus!";
        case SessionType.SHORT_BREAK:
            return "Waktunya istirahat singkat!";
        case SessionType.LONG_BREAK:
            return "Waktunya istirahat panjang!";
        default:
            return "";
    }
};

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ timeRemaining, sessionType, totalDuration, isSessionComplete, onPlayPause }) => {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    const circumference = 2 * Math.PI * 48; // 2 * pi * r
    const progress = totalDuration > 0 ? (totalDuration - timeRemaining) / totalDuration : 0;
    const strokeDashoffset = circumference * (1 - progress);

    const label = isSessionComplete ? "Nikmati istirahatmu!" : getSessionLabel(sessionType);
    
    return (
        <div className="text-center mb-8 relative z-10">
            <div 
                className="relative w-64 h-64 mx-auto mb-6 group cursor-pointer"
                onClick={onPlayPause}
                role="button"
                aria-label="Mulai atau jeda timer"
            >
                <div className="absolute inset-0 rounded-full bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300"></div>
                <svg className="w-full h-full" viewBox="0 0 100 100">
                    <circle className="text-gray-200 dark:text-primary/10" cx="50" cy="50" fill="transparent" r="48" stroke="currentColor" strokeWidth="4"></circle>
                    <circle 
                        className="text-primary transition-all duration-1000 ease-linear" 
                        cx="50" 
                        cy="50" 
                        fill="transparent" 
                        r="48" 
                        stroke="currentColor" 
                        strokeDasharray={circumference} 
                        strokeDashoffset={strokeDashoffset} 
                        strokeLinecap="round" 
                        strokeWidth="4" 
                        transform="rotate(-90 50 50)"
                    ></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <img alt="Cute study mascot" className="w-16 h-16 mx-auto mb-2 animate-bounce-slow" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBj_Zwjxuj_txfBKoB6nhZcS-WddITFxnk_HClZ1K5HyZjxH2f1dRsEpik4XGEvtXFSnI9uBuTnaVdsDAAY86XrtXwthMTDEs0AQXwgJiUX9o9yXW_EVqiPxWDkvosXeb3NXQ3CfGsebej4PH2qeHAjpTb_1hHnD9fYd1TWFRzxUjDp1jusf7SNMkHr4pFm8Sja0o-F-gbx14-VhEwUmx5tdCukYXZLIVIFD6wsAYnQOS3euPKsH9DXnnm3ujGE2RfaCy7qwdWD83k" />
                    <div className="text-5xl font-black text-gray-900 dark:text-white drop-shadow-sm">{formattedTime}</div>
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</div>
                </div>
            </div>

            {isSessionComplete && (
                 <div className="animate-fade-in-up">
                    <div className="flex items-center justify-center gap-2 mb-2">
                        <span className="material-symbols-outlined text-accent text-2xl">celebration</span>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white drop-shadow-sm">Sesi Selesai!</h1>
                        <span className="material-symbols-outlined text-accent text-2xl">celebration</span>
                    </div>
                    <p className="text-gray-500 dark:text-gray-300 mt-1">Kerja bagus! Nikmati istirahat yang pantas kamu dapatkan.</p>
                </div>
            )}
        </div>
    );
};
