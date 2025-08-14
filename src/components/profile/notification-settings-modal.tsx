"use client";

import React, { useState } from 'react';

interface NotificationSettingsModalProps {
    show: boolean;
    onClose: () => void;
}

export const NotificationSettingsModal: React.FC<NotificationSettingsModalProps> = ({ show, onClose }) => {
    const [notificationSettings, setNotificationSettings] = useState({
        dailyAffirmations: true,
        sessionReminders: true,
        achievementAlerts: true,
        communityUpdates: false,
        productNews: false,
        notificationSound: 'chime',
        quietHoursEnabled: false,
        quietHoursStart: '22:00',
        quietHoursEnd: '07:00',
        deliveryPreference: 'both'
    });

    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
            <div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-semibold text-white">Notification Settings</h3>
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
                                        id: 'dailyAffirmations',
                                        label: 'Daily Affirmations',
                                        description: 'Get daily affirmation notifications'
                                    },
                                    {
                                        id: 'sessionReminders',
                                        label: 'Session Reminders',
                                        description: 'Reminders for your scheduled sessions'
                                    },
                                    {
                                        id: 'achievementAlerts',
                                        label: 'Achievement Alerts',
                                        description: 'Notifications for new achievements'
                                    },
                                    {
                                        id: 'communityUpdates',
                                        label: 'Community Updates',
                                        description: 'Updates from your meditation community'
                                    },
                                    {
                                        id: 'productNews',
                                        label: 'Product News',
                                        description: 'News about new features and updates'
                                    }
                                ].map((notification) => (
                                    <div key={notification.id} className="flex items-start justify-between p-4 bg-[#2A2A2A] rounded-lg">
                                        <div className="flex-1">
                                            <h5 className="text-white font-medium mb-1">{notification.label}</h5>
                                            <p className="text-gray-400 text-sm">{notification.description}</p>
                                        </div>
                                        <div className="relative ml-4">
                                            <input
                                                type="checkbox"
                                                name={notification.id}
                                                id={notification.id}
                                                className="sr-only"
                                                checked={notificationSettings[notification.id as keyof typeof notificationSettings]}
                                                onChange={(e) => setNotificationSettings({
                                                    ...notificationSettings,
                                                    [notification.id]: e.target.checked
                                                })}
                                            />
                                            <div
                                                className={`w-10 h-6 rounded-full shadow-inner ${notificationSettings[notification.id as keyof typeof notificationSettings]
                                                        ? 'bg-[#00ffcc]'
                                                        : 'bg-gray-600'
                                                    }`}
                                            ></div>
                                            <div
                                                className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${notificationSettings[notification.id as keyof typeof notificationSettings]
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
                            <h4 className="text-sm font-medium text-gray-300 mb-4">Notification Sound</h4>
                            <select
                                name="notificationSound"
                                value={notificationSettings.notificationSound}
                                onChange={(e) => setNotificationSettings({
                                    ...notificationSettings,
                                    notificationSound: e.target.value
                                })}
                                className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
                            >
                                <option value="chime">Chime</option>
                                <option value="bell">Bell</option>
                                <option value="calm">Calm</option>
                                <option value="none">None</option>
                            </select>
                        </div>
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="text-sm font-medium text-gray-300">Quiet Hours</h4>
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        name="quietHoursEnabled"
                                        id="quietHoursEnabled"
                                        className="sr-only"
                                        checked={notificationSettings.quietHoursEnabled}
                                        onChange={(e) => setNotificationSettings({
                                            ...notificationSettings,
                                            quietHoursEnabled: e.target.checked
                                        })}
                                    />
                                    <div
                                        className={`w-10 h-6 rounded-full shadow-inner ${notificationSettings.quietHoursEnabled ? 'bg-[#00ffcc]' : 'bg-gray-600'
                                            }`}
                                    ></div>
                                    <div
                                        className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${notificationSettings.quietHoursEnabled ? 'transform translate-x-4' : ''
                                            }`}
                                    ></div>
                                </div>
                            </div>
                            {notificationSettings.quietHoursEnabled && (
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm text-gray-400 mb-1">Start Time</label>
                                        <input
                                            type="time"
                                            name="quietHoursStart"
                                            value={notificationSettings.quietHoursStart}
                                            onChange={(e) => setNotificationSettings({
                                                ...notificationSettings,
                                                quietHoursStart: e.target.value
                                            })}
                                            className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-gray-400 mb-1">End Time</label>
                                        <input
                                            type="time"
                                            name="quietHoursEnd"
                                            value={notificationSettings.quietHoursEnd}
                                            onChange={(e) => setNotificationSettings({
                                                ...notificationSettings,
                                                quietHoursEnd: e.target.value
                                            })}
                                            className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                        <div>
                            <h4 className="text-sm font-medium text-gray-300 mb-4">Delivery Preferences</h4>
                            <div className="grid grid-cols-3 gap-3">
                                {['Push', 'In-App', 'Both'].map((preference) => (
                                    <button
                                        key={preference}
                                        type="button"
                                        className={`p-3 rounded-lg text-sm font-medium text-center !rounded-button ${notificationSettings.deliveryPreference.toLowerCase() === preference.toLowerCase()
                                                ? 'bg-[#00ffcc] text-[#1a2634]'
                                                : 'bg-[#2A2A2A] text-white hover:bg-[#353535]'
                                            }`}
                                        onClick={() => setNotificationSettings({
                                            ...notificationSettings,
                                            deliveryPreference: preference.toLowerCase()
                                        })}
                                    >
                                        {preference}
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
