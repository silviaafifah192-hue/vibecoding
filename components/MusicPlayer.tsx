
import React, { useState, useRef, useEffect } from 'react';

const HINDIA_PLAYLIST = [
    {
        title: 'Evaluasi',
        artist: 'Hindia',
        src: 'https://assets.mixkit.co/music/preview/mixkit-a-very-happy-christmas-897.mp3',
    },
    {
        title: 'Secukupnya',
        artist: 'Hindia',
        src: 'https://assets.mixkit.co/music/preview/mixkit-sun-and-his-daughter-580.mp3',
    },
    {
        title: 'Rumah Ke Rumah',
        artist: 'Hindia',
        src: 'https://assets.mixkit.co/music/preview/mixkit-hollidays-690.mp3',
    },
];

export const MusicPlayer: React.FC = () => {
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    const currentTrack = HINDIA_PLAYLIST[currentTrackIndex];

    useEffect(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.play().catch(error => console.log("Playback was prevented.", error));
            } else {
                audioRef.current.pause();
            }
        }
    }, [isPlaying]);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.src = currentTrack.src;
            if (isPlaying) {
                 audioRef.current.play().catch(error => console.log("Playback was prevented.", error));
            }
        }
    }, [currentTrack, isPlaying]);


    const handlePlayPause = () => {
        setIsPlaying(!isPlaying);
    };

    const handleNextTrack = () => {
        setCurrentTrackIndex((prevIndex) => (prevIndex + 1) % HINDIA_PLAYLIST.length);
    };

    const handlePrevTrack = () => {
        setCurrentTrackIndex((prevIndex) => (prevIndex - 1 + HINDIA_PLAYLIST.length) % HINDIA_PLAYLIST.length);
    };

    return (
        <div className="relative z-10 text-center bg-primary/5 dark:bg-primary/10 rounded-lg p-4 mb-6">
            <audio ref={audioRef} onEnded={handleNextTrack} preload="auto" />
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-secondary rounded-md flex items-center justify-center">
                        <span className="material-symbols-outlined text-white text-3xl">music_note</span>
                    </div>
                    <div>
                        <p className="font-bold text-gray-800 dark:text-white">{currentTrack.title}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{currentTrack.artist}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={handlePrevTrack} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/20 transition-colors text-gray-600 dark:text-gray-300" aria-label="Previous song">
                        <span className="material-symbols-outlined">fast_rewind</span>
                    </button>
                    <button onClick={handlePlayPause} className="w-12 h-12 flex items-center justify-center rounded-full bg-white dark:bg-background-dark text-primary shadow-md" aria-label={isPlaying ? "Pause music" : "Play music"}>
                        <span className="material-symbols-outlined text-3xl">
                            {isPlaying ? 'pause' : 'play_arrow'}
                        </span>
                    </button>
                    <button onClick={handleNextTrack} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/20 transition-colors text-gray-600 dark:text-gray-300" aria-label="Next song">
                        <span className="material-symbols-outlined">fast_forward</span>
                    </button>
                </div>
            </div>
        </div>
    );
};
