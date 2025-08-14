"use client";

import React, { useState } from 'react';

interface PrivacySettingsModalProps {
    show: boolean;
    onClose: () => void;
}

export const PrivacySettingsModal: React.FC<PrivacySettingsModalProps> = ({ show, onClose }) => {
    const [privacySettings, setPrivacySettings] = useState({
        profileVisibility: 'private',
        dataSharing: false,
        activityTracking: true,
        thirdPartyIntegrations: false,
        adPersonalization: false,
        locationSharing: false,
        searchVisibility: true,
        messagePrivacy: 'everyone',
        contentVisibility: 'followers'
    });

    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
            <div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-semibold text-white">Privacy Settings</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white"
                    >
                        <i className="fas fa-times text-lg"></i>
                    </button>
                </div>
                <form action="https://readdy.ai/api/form/d0u7pv6ibuhhfj1s07rg" method="POST" className="space-y-6">
                    <div>
                        <h4 className="text-sm font-medium text-gray-300 mb-4">Profile Privacy</h4>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
                                <div>
                                    <h5 className="text-white font-medium mb-1">Profile Visibility</h5>
                                    <p className="text-gray-400 text-sm">Choose who can see your profile</p>
                                </div>
                                <select
                                    value={privacySettings.profileVisibility}
                                    onChange={(e) => setPrivacySettings({
                                        ...privacySettings,
                                        profileVisibility: e.target.value
                                    })}
                                    className="bg-[#353535] text-white px-3 py-1.5 rounded-lg border border-gray-700 focus:outline-none focus:border-[#00ffcc]"
                                >
                                    <option value="public">Public</option>
                                    <option value="private">Private</option>
                                </select>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
                                <div>
                                    <h5 className="text-white font-medium mb-1">Data Sharing</h5>
                                    <p className="text-gray-400 text-sm">Share usage data to improve your experience</p>
                                </div>
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        checked={privacySettings.dataSharing}
                                        onChange={(e) => setPrivacySettings({
                                            ...privacySettings,
                                            dataSharing: e.target.checked
                                        })}
                                        className="sr-only"
                                    />
                                    <div className={`w-10 h-6 rounded-full shadow-inner ${privacySettings.dataSharing ? 'bg-[#00ffcc]' : 'bg-gray-600'}`}></div>
                                    <div className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${privacySettings.dataSharing ? 'transform translate-x-4' : ''}`}></div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
                                <div>
                                    <h5 className="text-white font-medium mb-1">Activity Tracking</h5>
                                    <p className="text-gray-400 text-sm">Track your meditation progress and habits</p>
                                </div>
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        checked={privacySettings.activityTracking}
                                        onChange={(e) => setPrivacySettings({
                                            ...privacySettings,
                                            activityTracking: e.target.checked
                                        })}
                                        className="sr-only"
                                    />
                                    <div className={`w-10 h-6 rounded-full shadow-inner ${privacySettings.activityTracking ? 'bg-[#00ffcc]' : 'bg-gray-600'}`}></div>
                                    <div className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${privacySettings.activityTracking ? 'transform translate-x-4' : ''}`}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-sm font-medium text-gray-300 mb-4">App Permissions</h4>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
                                <div>
                                    <h5 className="text-white font-medium mb-1">Third-Party Integrations</h5>
                                    <p className="text-gray-400 text-sm">Allow connections with other apps</p>
                                </div>
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        checked={privacySettings.thirdPartyIntegrations}
                                        onChange={(e) => setPrivacySettings({
                                            ...privacySettings,
                                            thirdPartyIntegrations: e.target.checked
                                        })}
                                        className="sr-only"
                                    />
                                    <div className={`w-10 h-6 rounded-full shadow-inner ${privacySettings.thirdPartyIntegrations ? 'bg-[#00ffcc]' : 'bg-gray-600'}`}></div>
                                    <div className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${privacySettings.thirdPartyIntegrations ? 'transform translate-x-4' : ''}`}></div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
                                <div>
                                    <h5 className="text-white font-medium mb-1">Ad Personalization</h5>
                                    <p className="text-gray-400 text-sm">Personalize your ad experience</p>
                                </div>
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        checked={privacySettings.adPersonalization}
                                        onChange={(e) => setPrivacySettings({
                                            ...privacySettings,
                                            adPersonalization: e.target.checked
                                        })}
                                        className="sr-only"
                                    />
                                    <div className={`w-10 h-6 rounded-full shadow-inner ${privacySettings.adPersonalization ? 'bg-[#00ffcc]' : 'bg-gray-600'}`}></div>
                                    <div className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${privacySettings.adPersonalization ? 'transform translate-x-4' : ''}`}></div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
                                <div>
                                    <h5 className="text-white font-medium mb-1">Location Sharing</h5>
                                    <p className="text-gray-400 text-sm">Share your location for better recommendations</p>
                                </div>
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        checked={privacySettings.locationSharing}
                                        onChange={(e) => setPrivacySettings({
                                            ...privacySettings,
                                            locationSharing: e.target.checked
                                        })}
                                        className="sr-only"
                                    />
                                    <div className={`w-10 h-6 rounded-full shadow-inner ${privacySettings.locationSharing ? 'bg-[#00ffcc]' : 'bg-gray-600'}`}></div>
                                    <div className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${privacySettings.locationSharing ? 'transform translate-x-4' : ''}`}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-sm font-medium text-gray-300 mb-4">Content Privacy</h4>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
                                <div>
                                    <h5 className="text-white font-medium mb-1">Search Visibility</h5>
                                    <p className="text-gray-400 text-sm">Allow others to find you in search</p>
                                </div>
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        checked={privacySettings.searchVisibility}
                                        onChange={(e) => setPrivacySettings({
                                            ...privacySettings,
                                            searchVisibility: e.target.checked
                                        })}
                                        className="sr-only"
                                    />
                                    <div className={`w-10 h-6 rounded-full shadow-inner ${privacySettings.searchVisibility ? 'bg-[#00ffcc]' : 'bg-gray-600'}`}></div>
                                    <div className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${privacySettings.searchVisibility ? 'transform translate-x-4' : ''}`}></div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
                                <div>
                                    <h5 className="text-white font-medium mb-1">Message Privacy</h5>
                                    <p className="text-gray-400 text-sm">Control who can send you messages</p>
                                </div>
                                <select
                                    value={privacySettings.messagePrivacy}
                                    onChange={(e) => setPrivacySettings({
                                        ...privacySettings,
                                        messagePrivacy: e.target.value
                                    })}
                                    className="bg-[#353535] text-white px-3 py-1.5 rounded-lg border border-gray-700 focus:outline-none focus:border-[#00ffcc]"
                                >
                                    <option value="everyone">Everyone</option>
                                    <option value="followers">Followers Only</option>
                                    <option value="none">No One</option>
                                </select>
                            </div>
                            <div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
                                <div>
                                    <h5 className="text-white font-medium mb-1">Content Visibility</h5>
                                    <p className="text-gray-400 text-sm">Who can see your meditation activity</p>
                                </div>
                                <select
                                    value={privacySettings.contentVisibility}
                                    onChange={(e) => setPrivacySettings({
                                        ...privacySettings,
                                        contentVisibility: e.target.value
                                    })}
                                    className="bg-[#353535] text-white px-3 py-1.5 rounded-lg border border-gray-700 focus:outline-none focus:border-[#00ffcc]"
                                >
                                    <option value="everyone">Everyone</option>
                                    <option value="followers">Followers Only</option>
                                    <option value="private">Only Me</option>
                                </select>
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
