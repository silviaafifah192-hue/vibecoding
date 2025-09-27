
import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Header } from './components/Header';
import { TimerDisplay } from './components/TimerDisplay';
import { Controls } from './components/Controls';
import { SettingsButton } from './components/SettingsButton';
import { ProfilePage } from './pages/ProfilePage';
import { CandleTimer } from './components/CandleTimer';
import { TimerViewToggle } from './components/TimerViewToggle';
import { SessionType, Page, TimerView, SubjectPreset } from './types';
import { PresetSelector } from './components/PresetSelector';
import { AddPresetModal } from './components/AddPresetModal';


const DEFAULT_PRESETS: SubjectPreset[] = [
    { id: 'default', name: 'Pomodoro Standar (25/5)', workDuration: 25 * 60, shortBreakDuration: 5 * 60, longBreakDuration: 15 * 60 },
    { id: 'kalkulus', name: 'Kalkulus (50/10)', workDuration: 50 * 60, shortBreakDuration: 10 * 60, longBreakDuration: 30 * 60 },
    { id: 'fisika', name: 'Fisika Dasar (45/10)', workDuration: 45 * 60, shortBreakDuration: 10 * 60, longBreakDuration: 25 * 60 },
    { id: 'baca-cepat', name: 'Membaca Cepat (20/5)', workDuration: 20 * 60, shortBreakDuration: 5 * 60, longBreakDuration: 15 * 60 },
];

const generateSessionsFromPreset = (preset: SubjectPreset) => [
    { type: SessionType.WORK, duration: preset.workDuration },
    { type: SessionType.SHORT_BREAK, duration: preset.shortBreakDuration },
    { type: SessionType.WORK, duration: preset.workDuration },
    { type: SessionType.SHORT_BREAK, duration: preset.shortBreakDuration },
    { type: SessionType.WORK, duration: preset.workDuration },
    { type: SessionType.SHORT_BREAK, duration: preset.shortBreakDuration },
    { type: SessionType.WORK, duration: preset.workDuration },
    { type: SessionType.LONG_BREAK, duration: preset.longBreakDuration },
];

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>(Page.TIMER);
    const [timerView, setTimerView] = useState<TimerView>(TimerView.CLASSIC);
    
    const [presets, setPresets] = useState<SubjectPreset[]>(() => {
        try {
            const storedPresets = localStorage.getItem('studyBuddyPresets');
            const customPresets = storedPresets ? JSON.parse(storedPresets) : [];
            const presetMap = new Map<string, SubjectPreset>();
            DEFAULT_PRESETS.forEach(p => presetMap.set(p.id, p));
            customPresets.forEach((p: SubjectPreset) => presetMap.set(p.id, p));
            return Array.from(presetMap.values());
        } catch (error) {
            console.error("Gagal memuat preset dari localStorage", error);
            return DEFAULT_PRESETS;
        }
    });
    
    const [activePresetId, setActivePresetId] = useState<string>(presets[0].id);
    const [isAddPresetModalOpen, setIsAddPresetModalOpen] = useState(false);

    useEffect(() => {
        try {
            const customPresets = presets.filter(p => !DEFAULT_PRESETS.some(dp => dp.id === p.id));
            localStorage.setItem('studyBuddyPresets', JSON.stringify(customPresets));
        } catch (error) {
            console.error("Gagal menyimpan preset ke localStorage", error);
        }
    }, [presets]);

    const activePreset = useMemo(() => presets.find(p => p.id === activePresetId) || presets[0], [presets, activePresetId]);
    const currentSessions = useMemo(() => generateSessionsFromPreset(activePreset), [activePreset]);
    
    const [sessionIndex, setSessionIndex] = useState(0);
    const [timeRemaining, setTimeRemaining] = useState(currentSessions[0].duration);
    const [isActive, setIsActive] = useState(false);
    const [isSessionComplete, setIsSessionComplete] = useState(false);

    const timerIntervalRef = useRef<number | null>(null);

    const currentSession = currentSessions[sessionIndex];

    const advanceToNextSession = useCallback(() => {
        const nextIndex = (sessionIndex + 1) % currentSessions.length;
        setSessionIndex(nextIndex);
        setTimeRemaining(currentSessions[nextIndex].duration);
        setIsActive(false);
        setIsSessionComplete(true);
    }, [sessionIndex, currentSessions]);

    useEffect(() => {
        if (isActive) {
            setIsSessionComplete(false);
            timerIntervalRef.current = window.setInterval(() => {
                setTimeRemaining(prevTime => {
                    if (prevTime <= 1) {
                        clearInterval(timerIntervalRef.current!);
                        advanceToNextSession();
                        return 0;
                    }
                    return prevTime - 1;
                });
            }, 1000);
        } else {
            if (timerIntervalRef.current) {
                clearInterval(timerIntervalRef.current);
            }
        }

        return () => {
            if (timerIntervalRef.current) {
                clearInterval(timerIntervalRef.current);
            }
        };
    }, [isActive, advanceToNextSession]);

    useEffect(() => {
        setSessionIndex(0);
        setTimeRemaining(currentSessions[0].duration);
        setIsActive(false);
        setIsSessionComplete(false);
    }, [currentSessions]);


    const handlePlayPause = () => {
        if (timeRemaining === 0 && !isSessionComplete) {
            advanceToNextSession();
             setTimeout(() => {
                setIsActive(true);
             }, 100);
        } else {
            setIsActive(!isActive);
        }
        if (isSessionComplete) setIsSessionComplete(false);
    };

    const handleSkip = (direction: 'next' | 'prev') => {
        const newIndex = direction === 'next'
            ? (sessionIndex + 1) % currentSessions.length
            : (sessionIndex - 1 + currentSessions.length) % currentSessions.length;
        
        setSessionIndex(newIndex);
        setTimeRemaining(currentSessions[newIndex].duration);
        setIsActive(false);
        setIsSessionComplete(false);
    };

    const handleStartNewSession = () => {
        setSessionIndex(0);
        setTimeRemaining(currentSessions[0].duration);
        setIsActive(false);
        setIsSessionComplete(false);
    };

    const handlePresetChange = (presetId: string) => {
        setActivePresetId(presetId);
    };

    const handleAddPreset = (newPresetData: Omit<SubjectPreset, 'id'>) => {
        const newPreset: SubjectPreset = {
            ...newPresetData,
            id: `custom-${Date.now()}`
        };
        setPresets(prevPresets => [...prevPresets, newPreset]);
        setActivePresetId(newPreset.id);
        setIsAddPresetModalOpen(false);
    };
    
    const timerContainerClasses = timerView === TimerView.CLASSIC 
        ? "w-full max-w-lg mx-auto p-8 bg-white dark:bg-[#2a1a38] rounded-xl shadow-2xl shadow-primary/20 border border-primary/10 relative overflow-hidden"
        : "w-full max-w-sm mx-auto p-8 bg-white/80 dark:bg-gray-900/50 rounded-xl shadow-2xl border border-primary/10 backdrop-blur-sm relative";


    return (
        <div className="flex flex-col min-h-screen">
            <Header currentPage={currentPage} onNavigate={setCurrentPage} />
            
            {currentPage === Page.TIMER && (
                <main className="flex-grow flex items-center justify-center py-12 px-4">
                    <div className={timerContainerClasses}>
                        {timerView === TimerView.CLASSIC && (
                            <>
                                <div className="absolute -top-10 -left-10 w-32 h-32 bg-secondary/50 rounded-full blur-2xl"></div>
                                <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-accent/40 rounded-full blur-3xl"></div>
                            </>
                        )}
                        
                        <TimerViewToggle currentView={timerView} onViewChange={setTimerView} />
                        
                        <PresetSelector 
                            presets={presets} 
                            activePresetId={activePresetId} 
                            onSelect={handlePresetChange} 
                            onAddNew={() => setIsAddPresetModalOpen(true)}
                        />
                        
                        {timerView === TimerView.CLASSIC ? (
                            <TimerDisplay
                                timeRemaining={timeRemaining}
                                sessionType={currentSession.type}
                                totalDuration={currentSession.duration}
                                isSessionComplete={isSessionComplete}
                                onPlayPause={handlePlayPause}
                            />
                        ) : (
                            <CandleTimer
                                timeRemaining={timeRemaining}
                                totalDuration={currentSession.duration}
                                sessionType={currentSession.type}
                                onPlayPause={handlePlayPause}
                            />
                        )}

                        <Controls
                            isActive={isActive}
                            onPlayPause={handlePlayPause}
                            onSkipNext={() => handleSkip('next')}
                            onSkipPrev={() => handleSkip('prev')}
                        />

                        {timerView === TimerView.CLASSIC && (
                            <SettingsButton onStartNew={handleStartNewSession} />
                        )}
                    </div>
                </main>
            )}

            {currentPage === Page.PROFILE && <ProfilePage />}

            {isAddPresetModalOpen && (
                <AddPresetModal 
                    onClose={() => setIsAddPresetModalOpen(false)}
                    onSave={handleAddPreset}
                />
            )}
        </div>
    );
};

export default App;
