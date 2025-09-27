
import React from 'react';

export const ProgressStats: React.FC = () => {
    return (
        <>
            <h2 className="text-2xl font-bold text-background-dark dark:text-background-light mb-6">Your Progress</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div className="flex flex-col gap-2 rounded-lg bg-white dark:bg-background-dark/50 p-6 shadow-sm border border-primary/10">
                    <p className="text-sm font-medium text-background-dark/70 dark:text-background-light/70">Daily Streak</p>
                    <p className="text-3xl font-bold text-primary">🔥 3</p>
                </div>
                <div className="flex flex-col gap-2 rounded-lg bg-white dark:bg-background-dark/50 p-6 shadow-sm border border-primary/10">
                    <p className="text-sm font-medium text-background-dark/70 dark:text-background-light/70">Level</p>
                    <p className="text-3xl font-bold text-background-dark dark:text-background-light">Sophomore</p>
                </div>
                <div className="flex flex-col gap-2 rounded-lg bg-white dark:bg-background-dark/50 p-6 shadow-sm border border-primary/10">
                    <p className="text-sm font-medium text-background-dark/70 dark:text-background-light/70">Experience Points</p>
                    <p className="text-3xl font-bold text-background-dark dark:text-background-light">1500 XP</p>
                </div>
            </div>
        </>
    );
};
