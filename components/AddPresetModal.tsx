import React, { useState } from 'react';
import { SubjectPreset } from '../types';

interface AddPresetModalProps {
    onClose: () => void;
    onSave: (preset: Omit<SubjectPreset, 'id'>) => void;
}

export const AddPresetModal: React.FC<AddPresetModalProps> = ({ onClose, onSave }) => {
    const [name, setName] = useState('');
    const [workDuration, setWorkDuration] = useState(25);
    const [shortBreakDuration, setShortBreakDuration] = useState(5);
    const [longBreakDuration, setLongBreakDuration] = useState(15);
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) {
            setError('Nama preset tidak boleh kosong.');
            return;
        }
        if (workDuration <= 0 || shortBreakDuration <= 0 || longBreakDuration <= 0) {
            setError('Durasi harus lebih besar dari 0.');
            return;
        }
        setError('');
        onSave({
            name,
            workDuration: workDuration * 60,
            shortBreakDuration: shortBreakDuration * 60,
            longBreakDuration: longBreakDuration * 60,
        });
    };
    
    const inputClasses = "w-full rounded-lg border-2 border-primary/20 bg-background-light dark:bg-background-dark/50 py-2 px-3 text-gray-800 dark:text-gray-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50";
    const labelClasses = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";

    return (
        <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in-up"
            onClick={onClose}
        >
            <div 
                className="bg-white dark:bg-[#2a1a38] rounded-xl shadow-2xl p-8 w-full max-w-md m-4 relative transform transition-all"
                onClick={(e) => e.stopPropagation()}
            >
                <button onClick={onClose} aria-label="Tutup" className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
                    <span className="material-symbols-outlined">close</span>
                </button>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">Buat Preset Baru</h2>
                <form onSubmit={handleSubmit} noValidate>
                    <div className="mb-4">
                        <label htmlFor="preset-name" className={labelClasses}>Nama Preset</label>
                        <input type="text" id="preset-name" value={name} onChange={e => setName(e.target.value)} placeholder="Contoh: Belajar Ujian" className={inputClasses} required />
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                        <div>
                            <label htmlFor="work-duration" className={labelClasses}>Fokus (menit)</label>
                            <input type="number" id="work-duration" value={workDuration} onChange={e => setWorkDuration(Number(e.target.value))} min="1" className={inputClasses} required />
                        </div>
                        <div>
                             <label htmlFor="short-break-duration" className={labelClasses}>Istirahat Pendek</label>
                            <input type="number" id="short-break-duration" value={shortBreakDuration} onChange={e => setShortBreakDuration(Number(e.target.value))} min="1" className={inputClasses} required />
                        </div>
                        <div>
                             <label htmlFor="long-break-duration" className={labelClasses}>Istirahat Panjang</label>
                            <input type="number" id="long-break-duration" value={longBreakDuration} onChange={e => setLongBreakDuration(Number(e.target.value))} min="1" className={inputClasses} required />
                        </div>
                    </div>

                    {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}

                    <div className="flex justify-end gap-4 mt-6">
                        <button type="button" onClick={onClose} className="py-2 px-5 rounded-lg font-semibold bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">
                            Batal
                        </button>
                        <button type="submit" className="py-2 px-5 rounded-lg font-semibold bg-primary text-white hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30">
                            Simpan Preset
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};