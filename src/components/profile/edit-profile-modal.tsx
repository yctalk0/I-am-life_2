"use client";

import React, { useState, useEffect } from 'react';

interface EditProfileModalProps {
    show: boolean;
    onClose: () => void;
    userData: {
        name: string;
        email: string;
        bio: string;
    };
    onSave: (updatedData: { name: string; email: string; bio: string }) => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({ show, onClose, userData, onSave }) => {
    const [profileForm, setProfileForm] = useState(userData);

    useEffect(() => {
        setProfileForm(userData);
    }, [userData]);

    const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setProfileForm({
            ...profileForm,
            [e.target.name]: e.target.value
        });
    };

    const handleProfileSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(profileForm);
        onClose();
    };

    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
            <div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-semibold text-white">Edit Profile</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white cursor-pointer"
                    >
                        <i className="fas fa-times text-lg"></i>
                    </button>
                </div>
                <form onSubmit={handleProfileSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                                Display Name
                            </label>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                value={profileForm.name}
                                onChange={handleProfileChange}
                                maxLength={500}
                                className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={profileForm.email}
                                onChange={handleProfileChange}
                                className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="bio" className="block text-sm font-medium text-gray-300 mb-1">
                                Bio
                            </label>
                            <textarea
                                id="bio"
                                name="bio"
                                value={profileForm.bio}
                                onChange={handleProfileChange}
                                rows={4}
                                className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
                            />
                            <p className="text-xs text-gray-400 mt-1">Tell us a bit about yourself (max 150 characters)</p>
                        </div>
                    </div>
                    <div className="flex justify-end space-x-3 mt-6">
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
