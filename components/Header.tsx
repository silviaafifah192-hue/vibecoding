
import React from 'react';
import { Page } from '../types';

interface HeaderProps {
    currentPage: Page;
    onNavigate: (page: Page) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
    const navLinkClasses = "text-sm font-medium transition-colors";
    const activeClasses = "text-primary";
    const inactiveClasses = "hover:text-primary";

    return (
        <header className="flex items-center justify-between whitespace-nowrap border-b border-primary/20 dark:border-primary/30 px-10 py-4">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center transform hover:rotate-[-12deg] hover:scale-110 transition-transform duration-300">
                    <span className="material-symbols-outlined text-white">timer</span>
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">StudyBuddy</h2>
            </div>
            <nav className="hidden md:flex items-center gap-8">
                <button onClick={() => onNavigate(Page.TIMER)} className={`${navLinkClasses} ${currentPage === Page.TIMER ? activeClasses : inactiveClasses}`}>
                    Timer
                </button>
                <button onClick={() => onNavigate(Page.PROFILE)} className={`${navLinkClasses} ${currentPage === Page.PROFILE ? activeClasses : inactiveClasses}`}>
                    Profile
                </button>
            </nav>
            <div className="flex items-center gap-4">
                <button className="flex items-center justify-center size-10 rounded-full bg-background-light dark:bg-background-dark hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors relative group">
                    <span className="material-symbols-outlined text-gray-600 dark:text-gray-300 group-hover:animate-bounce">
                        notifications
                    </span>
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full border-2 border-background-light dark:border-background-dark"></span>
                </button>
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDBxiYrIqJP6v5K_eIbD5eV1z6QZ7fxdgUEby5wHxhiSoIkGo6uHQhzxcQK0ycW51R-diBkPiODGQrDbf6qZZHYMIatZhyLq8hWHU-GMzPd7KmDQ0zHJG_-eOzOp25RwOlbcd3U2vMrbBoB3GY8gv7tY-tzeuIcd8JDcJcsOEJ_O9czwM1qWe5h8O2R1BfZyw00oZBeVMJhXqTKM3znYOkWbP-eOs8yuH30GUt6Xg8FjBGo1mV70PqR4LyXwjaZwSAeW9Wzt8y_c9Y")`}}></div>
            </div>
        </header>
    );
};
