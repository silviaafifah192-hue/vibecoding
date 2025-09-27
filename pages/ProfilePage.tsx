
import React from 'react';
import { ProgressStats } from '../components/profile/ProgressStats';
import { Badges } from '../components/profile/Badges';
import { AvatarCustomizer } from '../components/profile/AvatarCustomizer';
import { WeeklyProgressChart } from '../components/profile/WeeklyProgressChart';

export const ProfilePage: React.FC = () => {
    return (
        <main className="flex-1 px-4 py-8 md:px-10 lg:px-20 xl:px-40">
            <div className="mx-auto max-w-5xl">
                <h1 className="text-4xl font-bold text-background-dark dark:text-background-light mb-8">Your Profile</h1>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <ProgressStats />
                        <Badges />
                    </div>
                    <AvatarCustomizer />
                </div>
                <WeeklyProgressChart />
            </div>
        </main>
    );
};
