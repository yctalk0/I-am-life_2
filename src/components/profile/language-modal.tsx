"use client";

import React from 'react';

interface LanguageModalProps {
    show: boolean;
    onClose: () => void;
    selectedLanguage: string;
    onSave: (lang: string) => void;
}

export const LanguageModal: React.FC<LanguageModalProps> = ({ show, onClose, selectedLanguage, onSave }) => {
    const [currentLanguage, setCurrentLanguage] = React.useState(selectedLanguage);

    React.useEffect(() => {
        setCurrentLanguage(selectedLanguage);
    }, [selectedLanguage]);

    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
            <div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-semibold text-white">Select Language</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white"
                    >
                        <i className="fas fa-times text-lg"></i>
                    </button>
                </div>
                <div className="grid grid-cols-1 gap-3 mb-6">
                    {[
                        'English',
                        'Spanish',
                        'French',
                        'German',
                        'Chinese',
                        'Japanese',
                        'Korean',
                        'Russian',
                        'Portuguese',
                        'Italian'
                    ].map((language) => (
                        <button
                            key={language}
                            onClick={() => setCurrentLanguage(language)}
                            className={`flex items-center justify-between p-4 rounded-lg transition-colors ${currentLanguage === language
                                    ? 'bg-[#00ffcc] text-[#1a2634]'
                                    : 'bg-[#2A2A2A] text-white hover:bg-[#353535]'
                                } !rounded-button`}
                        >
                            <span className="font-medium">{language}</span>
                            {currentLanguage === language && (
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
                        onClick={() => {
                            onSave(currentLanguage);
                            onClose();
                        }}
                        className="px-4 py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg font-medium hover:bg-[#00ffcc]/90 !rounded-button"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
}
