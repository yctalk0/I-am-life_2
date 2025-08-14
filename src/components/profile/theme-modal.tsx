"use client";

import React from 'react';

interface ThemeModalProps {
    show: boolean;
    onClose: () => void;
    selectedTheme: string;
    setSelectedTheme: (theme: string) => void;
}

export const ThemeModal: React.FC<ThemeModalProps> = ({ show, onClose, selectedTheme, setSelectedTheme }) => {
    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
            <div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-semibold text-white">Select Theme</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white"
                    >
                        <i className="fas fa-times text-lg"></i>
                    </button>
                </div>
                <div className="grid grid-cols-1 gap-3 mb-6">
                    {[
                        'Light',
                        'Dark',
                        'System Default',
                        'Ocean Blue',
                        'Forest Green',
                        'Midnight Purple'
                    ].map((theme) => (
                        <button
                            key={theme}
                            onClick={() => setSelectedTheme(theme)}
                            className={`flex items-center justify-between p-4 rounded-lg transition-colors ${selectedTheme === theme
                                    ? 'bg-[#00ffcc] text-[#1a2634]'
                                    : 'bg-[#2A2A2A] text-white hover:bg-[#353535]'
                                } !rounded-button`}
                        >
                            <div className="flex items-center">
                                <i className={`fas ${theme === 'Light' ? 'fa-sun' :
                                        theme === 'Dark' ? 'fa-moon' :
                                            theme === 'System Default' ? 'fa-desktop' :
                                                theme === 'Ocean Blue' ? 'fa-water' :
                                                    theme === 'Forest Green' ? 'fa-leaf' :
                                                        'fa-stars'
                                    } mr-3`}></i>
                                <span className="font-medium">{theme}</span>
                            </div>
                            {selectedTheme === theme && (
                                <i className="fas fa-check"></i>
                            )}
                        </button>
                    ))}
                </div>
                <div className="flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-white bg-[#2A2A2A] rounded-lg hover:bg-[#353535] !rounded-button"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg font-medium hover:bg-[#00ffcc]/90 !rounded-button"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
}
