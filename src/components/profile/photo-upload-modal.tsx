"use client";

import React, { useState, useRef } from 'react';

interface PhotoUploadModalProps {
    show: boolean;
    onClose: () => void;
    onSave: (image: File) => void;
}

export const PhotoUploadModal: React.FC<PhotoUploadModalProps> = ({ show, onClose, onSave }) => {
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [showCamera, setShowCamera] = useState(false);
    const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
    const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
    const videoRef = React.useRef<HTMLVideoElement>(null);
    const canvasRef = React.useRef<HTMLCanvasElement>(null);
    
    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode },
                audio: false
            });
            setCameraStream(stream);
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
            setShowCamera(true);
        } catch (err) {
            console.error('Error accessing camera:', err);
        }
    };
    
    const stopCamera = () => {
        if (cameraStream) {
            cameraStream.getTracks().forEach(track => track.stop());
            setCameraStream(null);
        }
        setShowCamera(false);
    };

    const switchCamera = async () => {
        const newFacingMode = facingMode === 'user' ? 'environment' : 'user';
        setFacingMode(newFacingMode);
        if (cameraStream) {
            cameraStream.getTracks().forEach(track => track.stop());
        }
        try {
            const newStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: newFacingMode },
                audio: false
            });
            setCameraStream(newStream);
            if (videoRef.current) {
                videoRef.current.srcObject = newStream;
            }
        } catch (err) {
            console.error('Error switching camera:', err);
        }
    };

    const capturePhoto = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            if (context) {
                context.drawImage(video, 0, 0, canvas.width, canvas.height);
                canvas.toBlob((blob) => {
                    if (blob) {
                        const file = new File([blob], 'camera-photo.jpg', { type: 'image/jpeg' });
                        setSelectedImage(file);
                        stopCamera();
                    }
                }, 'image/jpeg');
            }
        }
    };

    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
            <div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-semibold text-white">Update Profile Photo</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white"
                    >
                        <i className="fas fa-times text-lg"></i>
                    </button>
                </div>
                <div className="space-y-4">
                    {showCamera ? (
                        <div className="relative w-full h-64 bg-[#2A2A2A] rounded-lg overflow-hidden">
                            <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                className="w-full h-full object-cover"
                            />
                            <canvas ref={canvasRef} className="hidden" />
                            <div className="absolute bottom-4 left-0 right-0 flex justify-center items-center space-x-4">
                                <button
                                    onClick={switchCamera}
                                    className="w-12 h-12 rounded-full bg-[#2A2A2A] flex items-center justify-center text-white hover:bg-[#353535] !rounded-button"
                                >
                                    <i className="fas fa-sync-alt"></i>
                                </button>
                                <button
                                    onClick={capturePhoto}
                                    className="w-16 h-16 rounded-full bg-[#00ffcc] flex items-center justify-center text-[#1a2634] hover:bg-[#00ffcc]/90 !rounded-button"
                                >
                                    <i className="fas fa-camera text-2xl"></i>
                                </button>
                                <button
                                    onClick={stopCamera}
                                    className="w-12 h-12 rounded-full bg-[#2A2A2A] flex items-center justify-center text-white hover:bg-[#353535] !rounded-button"
                                >
                                    <i className="fas fa-times"></i>
                                </button>
                            </div>
                        </div>
                    ) : selectedImage && (
                        <div className="relative w-full h-64 bg-[#2A2A2A] rounded-lg overflow-hidden">
                            <img
                                src={URL.createObjectURL(selectedImage)}
                                alt="Selected"
                                className="w-full h-full object-contain"
                            />
                        </div>
                    )}
                    <div className="grid grid-cols-2 gap-3">
                        <label className="flex flex-col items-center justify-center p-4 bg-[#2A2A2A] rounded-lg cursor-pointer hover:bg-[#353535] !rounded-button">
                            <i className="fas fa-upload text-[#00ffcc] text-2xl mb-2"></i>
                            <span className="text-white text-sm">Upload from Device</span>
                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setSelectedImage(file);
                                    }
                                }}
                            />
                        </label>
                        <button
                            className="flex flex-col items-center justify-center p-4 bg-[#2A2A2A] rounded-lg cursor-pointer hover:bg-[#353535] !rounded-button"
                            onClick={startCamera}
                        >
                            <i className="fas fa-camera text-[#00ffcc] text-2xl mb-2"></i>
                            <span className="text-white text-sm">Take Photo</span>
                        </button>
                    </div>
                    {selectedImage && (
                        <div className="flex justify-end space-x-3 mt-4">
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="px-4 py-2 text-white bg-[#2A2A2A] rounded-lg hover:bg-[#353535] !rounded-button"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    if (selectedImage) {
                                        onSave(selectedImage);
                                    }
                                    onClose();
                                    setSelectedImage(null);
                                }}
                                className="px-4 py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg font-medium hover:bg-[#00ffcc]/90 !rounded-button"
                            >
                                Save Photo
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
