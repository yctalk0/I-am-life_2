"use client";

import React, { useState } from 'react';

interface EmailPreferencesModalProps {
    show: boolean;
    onClose: () => void;
}

export const EmailPreferencesModal: React.FC<EmailPreferencesModalProps> = ({ show, onClose }) => {
    const [emailPreferences, setEmailPreferences] = useState({
        dailySummary: true,
        promotionalEmails: false,
        sessionReminders: true,
        achievementNotifications: true,
        communityUpdates: false,
        frequency: 'daily'
    });

    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
            <div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-semibold text-white">Email Preferences</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white"
                    >
                        <i className="fas fa-times text-lg"></i>
                    </button>
                </div>
                <form action="https://readdy.ai/api/form/d0u7pv6ibuhhfj1s07rg" method="POST">
                    <div className="space-y-6">
                        <div>
                            <h4 className="text-sm font-medium text-gray-300 mb-4">Notification Types</h4>
                            <div className="space-y-4">
                                {[
                                    {
                                        id: 'dailySummary',
                                        label: 'Daily Summary',
                                        description: 'Get a daily recap of your meditation progress'
                                    },
                                    {
                                        id: 'promotionalEmails',
                                        label: 'Promotional Emails',
                                        description: 'Receive updates about new features and special offers'
                                    },
                                    {
                                        id: 'sessionReminders',
                                        label: 'Session Reminders',
                                        description: 'Get reminded about your scheduled meditation sessions'
                                    },
                                    {
                                        id: 'achievementNotifications',
                                        label: 'Achievement Notifications',
                                        description: 'Be notified when you earn new badges or reach milestones'
                                    },
                                    {
                                        id: 'communityUpdates',
                                        label: 'Community Updates',
                                        description: 'Stay informed about community events and activities'
                                    }
                                ].map((preference) => (
                                    <div key={preference.id} className="flex items-start justify-between p-4 bg-[#2A2A2A] rounded-lg">
                                        <div className="flex-1">
                                            <h5 className="text-white font-medium mb-1">{preference.label}</h5>
                                            <p className="text-gray-400 text-sm">{preference.description}</p>
                                        </div>
                                        <div className="relative ml-4">
                                            <input
                                                type="checkbox"
                                                name={preference.id}
                                                id={preference.id}
                                                className="sr-only"
                                                checked={emailPreferences[preference.id as keyof typeof emailPreferences]}
                                                onChange={(e) => setEmailPreferences({
                                                    ...emailPreferences,
                                                    [preference.id]: e.target.checked
                                                })}
                                            />
                                            <div
                                                className={`w-10 h-6 rounded-full shadow-inner ${emailPreferences[preference.id as keyof typeof emailPreferences]
                                                        ? 'bg-[#00ffcc]'
                                                        : 'bg-gray-600'
                                                    }`}
                                            ></div>
                                            <div
                                                className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${emailPreferences[preference.id as keyof typeof emailPreferences]
                                                        ? 'transform translate-x-4'
                                                        : ''
                                                    }`}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h4 className="text-sm font-medium text-gray-300 mb-4">Email Frequency</h4>
                            <div className="grid grid-cols-3 gap-3">
                                {['Daily', 'Weekly', 'Never'].map((frequency) => (
                                    <button
                                        key={frequency}
                                        type="button"
                                        className={`p-3 rounded-lg text-sm font-medium text-center !rounded-button ${emailPreferences.frequency.toLowerCase() === frequency.toLowerCase()
                                                ? 'bg-[#00ffcc] text-[#1a2634]'
                                                : 'bg-[#2A2A2A] text-white hover:bg-[#353535]'
                                            }`}
                                        onClick={() => setEmailPreferences({
                                            ...emailPreferences,
                                            frequency: frequency.toLowerCase()
                                        })}
                                    >
                                        {frequency}
                                    </button>
                                ))}
                            </div>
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
                            Save Preferences
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
