"use client";

import React, { useState } from 'react';

interface EditDisplayNameModalProps {
    show: boolean;
    onClose: () => void;
    currentDisplayName: string;
    onSave: (newName: string) => void;
}

export const EditDisplayNameModal: React.FC<EditDisplayNameModalProps> = ({ show, onClose, currentDisplayName, onSave }) => {
    const [tempDisplayName, setTempDisplayName] = useState(currentDisplayName);
    
    const handleDisplayNameSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const formElement = e.target as HTMLFormElement;
        const formData = new URLSearchParams();
        formData.append('displayName', tempDisplayName);
        try {
            const response = await fetch('https://readdy.ai/api/form/d0uhs11opp3hpmj4ahog', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData
            });
            if (response.ok) {
                onSave(tempDisplayName);
                onClose();
                alert('Display name updated successfully');
            } else {
                throw new Error('Failed to update display name');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to update display name. Please try again.');
        }
    };

    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
            <div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-semibold text-white">Edit Display Name</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white cursor-pointer"
                    >
                        <i className="fas fa-times text-lg"></i>
                    </button>
                </div>
                <form onSubmit={handleDisplayNameSubmit}>
                    <div className="mb-6">
                        <label htmlFor="displayName" className="block text-sm font-medium text-gray-300 mb-2">
                            Display Name
                        </label>
                        <input
                            id="displayName"
                            type="text"
                            name="displayName"
                            value={tempDisplayName}
                            onChange={(e) => setTempDisplayName(e.target.value)}
                            maxLength={50}
                            className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
                            required
                        />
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
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
