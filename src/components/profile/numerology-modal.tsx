"use client";

import React, { useState } from 'react';

interface NumerologyModalProps {
    show: boolean;
    onClose: () => void;
}

export const NumerologyModal: React.FC<NumerologyModalProps> = ({ show, onClose }) => {
    const [numerologyForm, setNumerologyForm] = useState({
        firstName: 'Alexander',
        birthDate: '1990-07-15'
    });

    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
            <div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-semibold text-white">Edit Numerology Profile</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white"
                    >
                        <i className="fas fa-times text-lg"></i>
                    </button>
                </div>
                <form
                    action="https://readdy.ai/api/form/d0u7pv6ibuhhfj1s07rg"
                    method="POST"
                    className="space-y-6"
                    onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new URLSearchParams();
                        formData.append('firstName', numerologyForm.firstName);
                        formData.append('birthDate', numerologyForm.birthDate);
                        fetch('https://readdy.ai/api/form/d0u7pv6ibuhhfj1s07rg', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData
                        })
                            .then(response => {
                                if (response.ok) {
                                    onClose();
                                }
                            })
                            .catch(error => {
                                console.error('Error:', error);
                            });
                    }}
                >
                    <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-300 mb-2">
                            First Name
                        </label>
                        <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            value={numerologyForm.firstName}
                            onChange={(e) => setNumerologyForm({ ...numerologyForm, firstName: e.target.value })}
                            className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="birthDate" className="block text-sm font-medium text-gray-300 mb-2">
                            Date of Birth
                        </label>
                        <div className="relative">
                            <input
                                type="date"
                                id="birthDate"
                                name="birthDate"
                                value={numerologyForm.birthDate}
                                onChange={(e) => setNumerologyForm({ ...numerologyForm, birthDate: e.target.value })}
                                className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc] [color-scheme:dark]"
                                required
                            />
                        </div>
                    </div>
                    <div className="bg-[#2A2A2A] p-4 rounded-lg">
                        <h4 className="text-sm font-medium text-gray-300 mb-2">Note:</h4>
                        <p className="text-xs text-gray-400">Your numerology profile will be used to generate personalized affirmations and insights. Please ensure the information is accurate.</p>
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
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
