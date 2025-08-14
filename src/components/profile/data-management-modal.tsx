"use client";

import React, { useState } from 'react';

interface DataManagementModalProps {
    show: boolean;
    onClose: () => void;
}

export const DataManagementModal: React.FC<DataManagementModalProps> = ({ show, onClose }) => {
    const [selectedDataTypes, setSelectedDataTypes] = useState({
        profile: true,
        activities: true,
        preferences: true,
        achievements: true
    });
    const [dataRetention, setDataRetention] = useState('forever');

    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
            <div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-semibold text-white">Data Management</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white"
                    >
                        <i className="fas fa-times text-lg"></i>
                    </button>
                </div>
                {/* Data Overview Section */}
                <div className="mb-6">
                    <h4 className="text-sm font-medium text-gray-300 mb-4">Data Overview</h4>
                    <div className="bg-[#2A2A2A] rounded-lg p-4 space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-white">Profile Data</span>
                            <span className="text-gray-400">2.5 MB</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-white">Activity History</span>
                            <span className="text-gray-400">15.8 MB</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-white">Preferences</span>
                            <span className="text-gray-400">0.3 MB</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-white">Total Storage Used</span>
                            <span className="text-[#00ffcc]">18.6 MB</span>
                        </div>
                    </div>
                </div>
                {/* Data Export Section */}
                <div className="mb-6">
                    <h4 className="text-sm font-medium text-gray-300 mb-4">Export Data</h4>
                    <div className="space-y-3">
                        <button className="w-full flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg text-white hover:bg-[#353535] !rounded-button">
                            <div className="flex items-center">
                                <i className="fas fa-file-csv mr-3 text-[#00ffcc]"></i>
                                <span>Export as CSV</span>
                            </div>
                            <i className="fas fa-download"></i>
                        </button>
                        <button className="w-full flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg text-white hover:bg-[#353535] !rounded-button">
                            <div className="flex items-center">
                                <i className="fas fa-file-code mr-3 text-[#00ffcc]"></i>
                                <span>Export as JSON</span>
                            </div>
                            <i className="fas fa-download"></i>
                        </button>
                    </div>
                </div>
                {/* Data Selection Section */}
                <div className="mb-6">
                    <h4 className="text-sm font-medium text-gray-300 mb-4">Data Selection</h4>
                    <div className="space-y-3">
                        {Object.entries(selectedDataTypes).map(([type, selected]) => (
                            <div key={type} className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
                                <span className="text-white capitalize">{type}</span>
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        checked={selected}
                                        onChange={() => setSelectedDataTypes({
                                            ...selectedDataTypes,
                                            [type]: !selected
                                        })}
                                        className="sr-only"
                                    />
                                    <div className={`w-10 h-6 rounded-full shadow-inner ${selected ? 'bg-[#00ffcc]' : 'bg-gray-600'}`}></div>
                                    <div className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${selected ? 'transform translate-x-4' : ''}`}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                {/* Data Retention Section */}
                <div className="mb-6">
                    <h4 className="text-sm font-medium text-gray-300 mb-4">Data Retention</h4>
                    <select
                        value={dataRetention}
                        onChange={(e) => setDataRetention(e.target.value)}
                        className="w-full p-4 bg-[#2A2A2A] rounded-lg text-white border border-gray-700 focus:outline-none focus:border-[#00ffcc]"
                    >
                        <option value="forever">Keep Forever</option>
                        <option value="1year">Keep for 1 Year</option>
                        <option value="6months">Keep for 6 Months</option>
                        <option value="3months">Keep for 3 Months</option>
                    </select>
                </div>
                {/* Delete Data Section */}
                <div className="mb-6">
                    <h4 className="text-sm font-medium text-gray-300 mb-4">Delete Data</h4>
                    <button className="w-full flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg text-red-400 hover:bg-[#353535] !rounded-button">
                        <div className="flex items-center">
                            <i className="fas fa-trash-alt mr-3"></i>
                            <span>Delete Selected Data</span>
                        </div>
                        <i className="fas fa-exclamation-triangle"></i>
                    </button>
                    <p className="text-xs text-gray-400 mt-2">This action cannot be undone. Please be certain.</p>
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
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    )
}
