"use client";

import React, { useState } from 'react';

interface EditProfileModalProps {
    show: boolean;
    onClose: () => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({ show, onClose }) => {
    const [profileForm, setProfileForm] = useState({
        name: "Alexander Mitchell",
        email: "alex.mitchell@example.com",
        bio: "Passionate about mindfulness and personal growth. Love exploring new meditation techniques."
    });

    const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setProfileForm({
            ...profileForm,
            [e.target.name]: e.target.value
        });
    };

    const handleProfileSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const formElement = e.target as HTMLFormElement;
        const formData = new URLSearchParams();
        const formElements = formElement.elements as unknown as HTMLFormControlsCollection;
        for (let i = 0; i < formElements.length; i++) {
            const element = formElements[i] as HTMLInputElement | HTMLTextAreaElement;
            if (element.name && element.value) {
                if (element.value.length > 500) {
                    alert('Text content exceeds 500 characters limit');
                    return;
                }
                formData.append(element.name, element.value);
            }
        }
        try {
            const response = await fetch(formElement.action, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData
            });
            if (response.ok) {
                onClose();
                alert('Profile updated successfully');
            } else {
                throw new Error('Failed to update profile');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to update profile. Please try again.');
        }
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
                <form action="https://readdy.ai/api/form/d0uhs11opp3hpmj4ahog" method="POST" onSubmit={handleProfileSubmit}>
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
