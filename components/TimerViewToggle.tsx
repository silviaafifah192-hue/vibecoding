import React from 'react';
import { TimerView } from '../types';

interface TimerViewToggleProps {
    currentView: TimerView;
    onViewChange: (view: TimerView) => void;
}

export const TimerViewToggle: React.FC<TimerViewToggleProps> = ({ currentView, onViewChange }) => {
    const baseClasses = "flex items-center justify-center size-10 rounded-full transition-colors";
    const activeClasses = "bg-primary/20 text-primary";
    const inactiveClasses = "bg-transparent hover:bg-primary/10 text-gray-500 dark:text-gray-400";

    return (
        <div className="relative z-20 flex items-center justify-center gap-2 p-1 rounded-full bg-gray-100 dark:bg-black/20 mb-6 w-fit mx-auto">
            <button 
                onClick={() => onViewChange(TimerView.CLASSIC)} 
                className={`${baseClasses} ${currentView === TimerView.CLASSIC ? activeClasses : inactiveClasses}`}
                aria-label="Switch to classic timer view"
            >
                <span className="material-symbols-outlined">clock_loader_60</span>
            </button>
            <button 
                onClick={() => onViewChange(TimerView.CANDLE)} 
                className={`${baseClasses} ${currentView === TimerView.CANDLE ? activeClasses : inactiveClasses}`}
                aria-label="Switch to candle timer view"
            >
                <span className="material-symbols-outlined">candle</span>
            </button>
        </div>
    );
};