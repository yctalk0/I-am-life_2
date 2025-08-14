"use client";

import React, { useState } from 'react';

interface SoundSettingsModalProps {
    show: boolean;
    onClose: () => void;
}

export const SoundSettingsModal: React.FC<SoundSettingsModalProps> = ({ show, onClose }) => {
    const [soundSettings, setSoundSettings] = useState({
        meditationVolume: 70,
        notificationVolume: 60,
        soundEffects: true,
        soundTheme: 'nature',
        backgroundSounds: {
            rain: true,
            ocean: false,
            forest: false,
            wind: false,
            stream: false
        }
    });

    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
            <div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-semibold text-white">Sound Settings</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white"
                    >
                        <i className="fas fa-times text-lg"></i>
                    </button>
                </div>
                <form action="https://readdy.ai/api/form/d0u7pv6ibuhhfj1s07rg" method="POST" className="space-y-6">
                    <div>
                        <h4 className="text-sm font-medium text-gray-300 mb-4">Volume Controls</h4>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="text-sm text-white">Meditation Volume</label>
                                    <span className="text-sm text-gray-400">{soundSettings.meditationVolume}%</span>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={soundSettings.meditationVolume}
                                    onChange={(e) => setSoundSettings({
                                        ...soundSettings,
                                        meditationVolume: parseInt(e.target.value)
                                    })}
                                    className="w-full h-2 bg-[#2A2A2A] rounded-lg appearance-none cursor-pointer"
                                />
                            </div>
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="text-sm text-white">Notification Volume</label>
                                    <span className="text-sm text-gray-400">{soundSettings.notificationVolume}%</span>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={soundSettings.notificationVolume}
                                    onChange={(e) => setSoundSettings({
                                        ...soundSettings,
                                        notificationVolume: parseInt(e.target.value)
                                    })}
                                    className="w-full h-2 bg-[#2A2A2A] rounded-lg appearance-none cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-sm font-medium text-gray-300 mb-4">Sound Theme</h4>
                        <div className="grid grid-cols-2 gap-3">
                            {['Nature', 'Ambient', 'Minimal', 'Crystal'].map((theme) => (
                                <button
                                    type="button"
                                    key={theme}
                                    onClick={() => setSoundSettings({
                                        ...soundSettings,
                                        soundTheme: theme.toLowerCase()
                                    })}
                                    className={`p-4 rounded-lg flex items-center justify-center text-sm font-medium !rounded-button ${soundSettings.soundTheme === theme.toLowerCase()
                                            ? 'bg-[#00ffcc] text-[#1a2634]'
                                            : 'bg-[#2A2A2A] text-white hover:bg-[#353535]'
                                        }`}
                                >
                                    {theme}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h4 className="text-sm font-medium text-gray-300 mb-4">Background Sounds</h4>
                        <div className="space-y-3">
                            {Object.entries(soundSettings.backgroundSounds).map(([sound, enabled]) => (
                                <div key={sound} className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
                                    <span className="text-white capitalize">{sound}</span>
                                    <div className="relative">
                                        <input
                                            type="checkbox"
                                            id={`sound-${sound}`}
                                            checked={enabled}
                                            onChange={() => setSoundSettings({
                                                ...soundSettings,
                                                backgroundSounds: {
                                                    ...soundSettings.backgroundSounds,
                                                    [sound]: !enabled
                                                }
                                            })}
                                            className="sr-only"
                                        />
                                        <div
                                            className={`w-10 h-6 rounded-full shadow-inner ${enabled ? 'bg-[#00ffcc]' : 'bg-gray-600'
                                                }`}
                                        ></div>
                                        <div
                                            className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${enabled ? 'transform translate-x-4' : ''
                                                }`}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h4 className="text-sm font-medium text-gray-300 mb-4">Sound Effects</h4>
                        <div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
                            <span className="text-white">Enable Sound Effects</span>
                            <div className="relative">
                                <input
                                    type="checkbox"
                                    checked={soundSettings.soundEffects}
                                    onChange={(e) => setSoundSettings({
                                        ...soundSettings,
                                        soundEffects: e.target.checked
                                    })}
                                    className="sr-only"
                                />
                                <div
                                    className={`w-10 h-6 rounded-full shadow-inner ${soundSettings.soundEffects ? 'bg-[#00ffcc]' : 'bg-gray-600'
                                        }`}
                                ></div>
                                <div
                                    className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${soundSettings.soundEffects ? 'transform translate-x-4' : ''
                                        }`}
                                ></div>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-end space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-white bg-[#2A2A2A] rounded-lg hover:bg-[#353535] !rounded-button"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg font-medium hover:bg-[#00ffcc]/90 !rounded-button"
                        >
                            Save Settings
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
