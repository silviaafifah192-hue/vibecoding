import React from 'react';

interface ControlsProps {
    isActive: boolean;
    onPlayPause: () => void;
    onSkipPrev: () => void;
    onSkipNext: () => void;
}

export const Controls: React.FC<ControlsProps> = ({ isActive, onPlayPause, onSkipPrev, onSkipNext }) => {
    return (
        <div className="flex items-center justify-center gap-4 relative z-10 mb-6">
            <button 
                onClick={onSkipPrev}
                className="size-14 flex items-center justify-center rounded-full bg-primary/20 dark:bg-primary/30 text-gray-800 dark:text-white transform hover:-translate-y-1 transition-all duration-300"
                aria-label="Previous session"
            >
                <span className="material-symbols-outlined text-3xl">skip_previous</span>
            </button>
            <button 
                onClick={onPlayPause}
                className="size-20 flex items-center justify-center rounded-full bg-primary text-white font-bold text-lg hover:bg-primary/90 transform hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-primary/30"
                aria-label={isActive ? "Pause timer" : "Play timer"}
            >
                <span className="material-symbols-outlined text-5xl">
                    {isActive ? 'pause' : 'play_arrow'}
                </span>
            </button>
            <button 
                onClick={onSkipNext}
                className="size-14 flex items-center justify-center rounded-full bg-primary/20 dark:bg-primary/30 text-gray-800 dark:text-white transform hover:-translate-y-1 transition-all duration-300"
                aria-label="Next session"
            >
                <span className="material-symbols-outlined text-3xl">skip_next</span>
            </button>
        </div>
    );
};