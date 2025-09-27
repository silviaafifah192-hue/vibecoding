import React from 'react';
import { SubjectPreset } from '../types';

interface PresetSelectorProps {
    presets: SubjectPreset[];
    activePresetId: string;
    onSelect: (presetId: string) => void;
    onAddNew: () => void;
}

export const PresetSelector: React.FC<PresetSelectorProps> = ({ presets, activePresetId, onSelect, onAddNew }) => {
    return (
        <div className="relative z-20 mb-6">
            <label htmlFor="preset-select" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 text-center">
                Pilih Preset Sesi
            </label>
            <div className="relative mb-4">
                <select
                    id="preset-select"
                    value={activePresetId}
                    onChange={(e) => onSelect(e.target.value)}
                    className="w-full appearance-none rounded-lg border-2 border-primary/20 bg-background-light dark:bg-background-dark/50 py-3 px-4 pr-10 text-center font-semibold text-gray-800 dark:text-gray-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                    {presets.map((preset) => (
                        <option key={preset.id} value={preset.id}>
                            {preset.name}
                        </option>
                    ))}
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-primary">
                    expand_more
                </span>
            </div>
            <button
                onClick={onAddNew}
                className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg border-2 border-dashed border-primary/40 text-primary font-semibold hover:bg-primary/10 dark:hover:bg-primary/20 transition-all duration-300 hover:border-solid group"
            >
                <span className="material-symbols-outlined">add_circle</span>
                <span>Buat Preset Baru</span>
            </button>
        </div>
    );
};