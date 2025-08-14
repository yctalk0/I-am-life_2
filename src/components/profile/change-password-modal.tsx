"use client";

import React, { useState } from 'react';

interface ChangePasswordModalProps {
    show: boolean;
    onClose: () => void;
}

export const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({ show, onClose }) => {
    const [passwordForm, setPasswordForm] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [passwordError, setPasswordError] = useState('');

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPasswordForm({
            ...passwordForm,
            [e.target.name]: e.target.value
        });
        setPasswordError('');
    };

    const validatePassword = () => {
        if (passwordForm.newPassword.length < 8) {
            setPasswordError('Password must be at least 8 characters long');
            return false;
        }
        if (!/[A-Z]/.test(passwordForm.newPassword)) {
            setPasswordError('Password must contain at least one uppercase letter');
            return false;
        }
        if (!/[a-z]/.test(passwordForm.newPassword)) {
            setPasswordError('Password must contain at least one lowercase letter');
            return false;
        }
        if (!/[0-9]/.test(passwordForm.newPassword)) {
            setPasswordError('Password must contain at least one number');
            return false;
        }
        if (!/[!@#$%^&*]/.test(passwordForm.newPassword)) {
            setPasswordError('Password must contain at least one special character (!@#$%^&*)');
            return false;
        }
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            setPasswordError('Passwords do not match');
            return false;
        }
        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (validatePassword()) {
            try {
                const formData = new URLSearchParams();
                formData.append('currentPassword', passwordForm.currentPassword);
                formData.append('newPassword', passwordForm.newPassword);
                const response = await fetch('https://readdy.ai/api/form/d0u7pv6ibuhhfj1s07rg', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData
                });
                if (response.ok) {
                    onClose();
                    setPasswordForm({
                        currentPassword: '',
                        newPassword: '',
                        confirmPassword: ''
                    });
                } else {
                    setPasswordError('Failed to update password. Please try again.');
                }
            } catch (error) {
                setPasswordError('An error occurred. Please try again later.');
            }
        }
    };


    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
            <div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
                <h3 className="text-xl font-semibold text-white mb-4">Change Password</h3>
                <form action="https://readdy.ai/api/form/d0u7pv6ibuhhfj1s07rg" method="POST" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-300 mb-1">
                                Current Password
                            </label>
                            <input
                                id="currentPassword"
                                type="password"
                                name="currentPassword"
                                value={passwordForm.currentPassword}
                                onChange={handlePasswordChange}
                                className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="newPassword" className="block text-sm font-medium text-gray-300 mb-1">
                                New Password
                            </label>
                            <input
                                id="newPassword"
                                type="password"
                                name="newPassword"
                                value={passwordForm.newPassword}
                                onChange={handlePasswordChange}
                                className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-1">
                                Confirm New Password
                            </label>
                            <input
                                id="confirmPassword"
                                type="password"
                                name="confirmPassword"
                                value={passwordForm.confirmPassword}
                                onChange={handlePasswordChange}
                                className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
                                required
                            />
                        </div>
                        {passwordError && (
                            <p className="text-red-400 text-sm">{passwordError}</p>
                        )}
                        <div className="bg-[#2A2A2A] p-3 rounded-lg">
                            <h4 className="text-sm font-medium text-gray-300 mb-2">Password Requirements:</h4>
                            <ul className="text-xs text-gray-400 space-y-1">
                                <li>• Minimum 8 characters</li>
                                <li>• At least one uppercase letter</li>
                                <li>• At least one lowercase letter</li>
                                <li>• At least one number</li>
                                <li>• At least one special character (!@#$%^&*)</li>
                            </ul>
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
                            Update Password
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
