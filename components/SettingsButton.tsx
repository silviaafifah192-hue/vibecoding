
import React from 'react';

interface SettingsButtonProps {
    onStartNew: () => void;
}

export const SettingsButton: React.FC<SettingsButtonProps> = ({ onStartNew }) => {
    return (
        <div className="relative z-10 text-center">
            <button
                onClick={onStartNew} 
                className="w-full max-w-xs mx-auto flex items-center justify-center gap-2 py-3 px-4 rounded-lg border-2 border-dashed border-primary/40 text-primary font-semibold hover:bg-primary/10 dark:hover:bg-primary/20 transition-all duration-300 hover:border-solid hover:shadow-inner group"
            >
                <span className="material-symbols-outlined group-hover:animate-spin-slow">settings</span>
                <span>Start New Session</span>
            </button>
        </div>
    );
};
