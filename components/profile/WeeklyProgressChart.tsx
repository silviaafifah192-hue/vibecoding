
import React from 'react';

export const WeeklyProgressChart: React.FC = () => {
    return (
        <div className="mt-12">
            <h2 className="text-2xl font-bold text-background-dark dark:text-background-light">Weekly Progress</h2>
            <div className="mt-6 rounded-lg bg-white dark:bg-background-dark/50 p-6 shadow-sm border border-primary/10">
                <div className="flex flex-col gap-2">
                    <p className="text-sm font-medium text-background-dark/70 dark:text-background-light/70">Study Hours</p>
                    <p className="text-4xl font-bold text-background-dark dark:text-background-light">25 hrs</p>
                </div>
                <div className="mt-8 grid h-48 grid-cols-7 items-end gap-4">
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-full rounded bg-primary/20" style={{height: "20%"}}></div>
                        <p className="text-xs font-medium text-background-dark/70 dark:text-background-light/70">Mon</p>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-full rounded bg-primary/20" style={{height: "10%"}}></div>
                        <p className="text-xs font-medium text-background-dark/70 dark:text-background-light/70">Tue</p>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-full rounded bg-primary" style={{height: "90%"}}></div>
                        <p className="text-xs font-bold text-primary">Wed</p>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-full rounded bg-primary/20" style={{height: "20%"}}></div>
                        <p className="text-xs font-medium text-background-dark/70 dark:text-background-light/70">Thu</p>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-full rounded bg-primary/20" style={{height: "50%"}}></div>
                        <p className="text-xs font-medium text-background-dark/70 dark:text-background-light/70">Fri</p>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-full rounded bg-primary/20" style={{height: "30%"}}></div>
                        <p className="text-xs font-medium text-background-dark/70 dark:text-background-light/70">Sat</p>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-full rounded bg-primary/20" style={{height: "80%"}}></div>
                        <p className="text-xs font-medium text-background-dark/70 dark:text-background-light/70">Sun</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
