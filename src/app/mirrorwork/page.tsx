"use client";
// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useRef, useEffect } from 'react';
const App: React.FC = () => {
const [cameraActive, setCameraActive] = useState(false);
const [sessionDuration, setSessionDuration] = useState(5);
const [currentStep, setCurrentStep] = useState(1);
const [isMuted, setIsMuted] = useState(false);
const [isSessionActive, setIsSessionActive] = useState(false);
const [timeRemaining, setTimeRemaining] = useState(0);
const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
const videoRef = useRef<HTMLVideoElement>(null);
const audioRef = useRef<HTMLAudioElement>(null);
const timerRef = useRef<NodeJS.Timeout>();
const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
const [currentAffirmationIndex, setCurrentAffirmationIndex] = useState(0);
const affirmations = [
"I am enough just as I am",
"I love and accept myself completely",
"I am worthy of love and happiness",
"I trust myself and my decisions",
"I embrace my strengths and accept my weaknesses"
];
const handleCameraToggle = () => {
if (cameraActive) {
stopCamera();
} else {
startCamera();
}
};
const startCamera = async () => {
try {
const stream = await navigator.mediaDevices.getUserMedia({
video: { facingMode }
});
if (videoRef.current) {
videoRef.current.srcObject = stream;
}
setCameraActive(true);
} catch (err) {
console.error("Error accessing camera:", err);
}
};
const stopCamera = () => {
if (videoRef.current && videoRef.current.srcObject) {
const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
tracks.forEach(track => track.stop());
videoRef.current.srcObject = null;
setCameraActive(false);
}
};
const [isSwitching, setIsSwitching] = useState(false);
const [showToast, setShowToast] = useState(false);
const [toastMessage, setToastMessage] = useState('');

const switchCamera = async () => {
  if (cameraActive) {
    setIsSwitching(true);
    const newMode = facingMode === 'user' ? 'environment' : 'user';
    setToastMessage(`Switching to ${newMode === 'user' ? 'front' : 'rear'} camera`);
    setShowToast(true);
    stopCamera();
    setFacingMode(newMode);
    setTimeout(() => {
      startCamera();
      setIsSwitching(false);
      setTimeout(() => setShowToast(false), 2000);
    }, 1000);
  } else {
    setFacingMode(prevMode => prevMode === 'user' ? 'environment' : 'user');
  }
};
useEffect(() => {
const breathingInterval = setInterval(() => {
setBreathingPhase(prev => {
if (prev === 'inhale') return 'hold';
if (prev === 'hold') return 'exhale';
return 'inhale';
});
}, 2500);
return () => {
clearInterval(breathingInterval);
if (cameraActive) {
stopCamera();
}
if (timerRef.current) {
clearInterval(timerRef.current);
}
};
}, [cameraActive]);
useEffect(() => {
if (isSessionActive && timeRemaining > 0) {
timerRef.current = setInterval(() => {
setTimeRemaining(prev => {
if (prev <= 1) {
setIsSessionActive(false);
clearInterval(timerRef.current);
return 0;
}
return prev - 1;
});
}, 1000);
}
return () => {
if (timerRef.current) {
clearInterval(timerRef.current);
}
};
}, [isSessionActive, timeRemaining]);
useEffect(() => {
if (audioRef.current) {
audioRef.current.volume = 0.3;
if (isMuted) {
audioRef.current.pause();
} else if (isSessionActive) {
audioRef.current.play();
}
}
}, [isMuted, isSessionActive]);
const nextAffirmation = () => {
setCurrentAffirmationIndex((prev) => (prev + 1) % affirmations.length);
};
const prevAffirmation = () => {
setCurrentAffirmationIndex((prev) => (prev - 1 + affirmations.length) % affirmations.length);
};
const getStepInstructions = () => {
switch(currentStep) {
case 1:
return "Look into the mirror. Take a few deep breaths and center yourself.";
case 2:
return "Maintain eye contact with yourself. Notice your feelings without judgment.";
case 3:
return "Speak the affirmation aloud while maintaining eye contact.";
case 4:
return "Reflect on how the affirmation makes you feel. What emotions arise?";
default:
return "";
}
};
return (
<div className="relative h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex flex-col">
{/* Header Section */}
<header className="fixed top-0 w-full bg-gray-800 shadow-lg z-10 px-4 py-3 flex items-center justify-between border-b border-gray-700">
<button className="text-gray-300 hover:text-white cursor-pointer">
<i className="fas fa-arrow-left text-lg"></i>
</button>
<h1 className="text-xl font-medium text-white">Mirror Work Practice</h1>
<div className="text-sm font-medium text-gray-300">
{currentStep}/4
</div>
</header>
{/* Main Content */}
<main className="flex-1 pt-16 pb-20 px-4 overflow-y-auto">
{/* Mirror Simulation Area */}
<div className="mt-6 rounded-xl overflow-hidden border-4 border-gray-700 shadow-lg bg-gray-900 aspect-[3/4] mx-auto max-w-xs relative">
{cameraActive ? (
<video
ref={videoRef}
autoPlay
playsInline
className="w-full h-full object-cover"
></video>
) : (
<div className="w-full h-full bg-gray-800 flex items-center justify-center">
<div className="text-center text-gray-400">
<i className="fas fa-camera text-4xl mb-3"></i>
<p>Camera is turned off</p>
<p className="mt-2 text-sm">If you don't have a mirror, you can use the camera</p>
</div>
</div>
)}
{/* Mirror frame lighting effect */}
<div className="absolute inset-0 pointer-events-none shadow-inner ring-1 ring-white ring-opacity-30"></div>
{/* Camera controls */}
<div className="absolute bottom-3 right-3 flex space-x-2">
<button
id="cameraSwitchBtn"
onClick={switchCamera}
className="!rounded-button bg-gray-800 bg-opacity-70 p-2 rounded-full shadow-md cursor-pointer relative"
disabled={isSwitching}
>
<i className={`fas fa-sync-alt text-gray-300 ${isSwitching ? 'animate-spin' : ''}`}></i>
</button>
{showToast && (
  <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-lg shadow-lg text-sm transition-opacity duration-300 z-20">
    {toastMessage}
  </div>
)}
<button
onClick={handleCameraToggle}
className="!rounded-button bg-gray-800 bg-opacity-70 p-2 rounded-full shadow-md cursor-pointer"
>
<i className={`fas ${cameraActive ? 'fa-camera-slash' : 'fa-camera'} text-gray-300`}></i>
</button>
</div>
</div>
{/* Instruction Section */}
<div className="mt-6 bg-gray-800 rounded-lg shadow-md p-4 border border-gray-700">
<h2 className="text-lg font-medium text-gray-200 mb-2">Step {currentStep}</h2>
<p className="text-gray-300">{getStepInstructions()}</p>
{/* Breathing guide */}
<div className="mt-4 flex items-center justify-center">
<div className={`
w-12 h-12 rounded-full flex items-center justify-center transition-all duration-1000 ease-in-out
${breathingPhase === 'inhale' ? 'bg-blue-900 scale-125' :
breathingPhase === 'hold' ? 'bg-blue-800 scale-125' :
'bg-blue-900 scale-100'}
`}>
<span className="text-xs font-medium text-blue-200">
{breathingPhase === 'inhale' ? 'Inhale' :
breathingPhase === 'hold' ? 'Hold' : 'Exhale'}
</span>
</div>
</div>
</div>
{/* Affirmation Display */}
<div className="mt-6 bg-gray-800 rounded-lg shadow-md p-5 border border-gray-700">
<h3 className="text-sm uppercase tracking-wide text-gray-400 mb-2">Today's Affirmation</h3>
<div className="relative">
<button
onClick={prevAffirmation}
className="!rounded-button absolute left-0 top-1/2 -translate-y-1/2 bg-gray-700 h-8 w-8 rounded-full flex items-center justify-center cursor-pointer"
>
<i className="fas fa-chevron-left text-gray-300"></i>
</button>
<p className="text-center text-xl font-medium text-gray-200 py-6 px-10">
"{affirmations[currentAffirmationIndex]}"
</p>
<button
onClick={nextAffirmation}
className="!rounded-button absolute right-0 top-1/2 -translate-y-1/2 bg-gray-700 h-8 w-8 rounded-full flex items-center justify-center cursor-pointer"
>
<i className="fas fa-chevron-right text-gray-300"></i>
</button>
</div>
<div className="mt-2 flex justify-end">
<button className="!rounded-button text-sm text-blue-400 flex items-center cursor-pointer hover:text-blue-300">
<i className="fas fa-heart mr-1"></i> Save as favorite
</button>
</div>
</div>
{/* Session Controls */}
<div className="mt-6 bg-gray-800 rounded-lg shadow-md p-4 border border-gray-700">
<div className="flex justify-between items-center mb-4">
<h3 className="text-sm uppercase tracking-wide text-gray-400">Session Duration</h3>
<div className="flex space-x-2">
{[5, 10, 15].map((duration) => (
<button
key={duration}
onClick={() => setSessionDuration(duration)}
className={`!rounded-button px-3 py-1 text-sm rounded-full cursor-pointer ${
sessionDuration === duration
? 'bg-blue-600 text-white'
: 'bg-gray-700 text-gray-300'
}`}
>
{duration} min
</button>
))}
</div>
</div>
<div className="flex justify-between items-center">
<button
onClick={() => setIsMuted(!isMuted)}
className="!rounded-button flex items-center text-gray-300 hover:text-white cursor-pointer"
>
<i className={`fas ${isMuted ? 'fa-volume-mute' : 'fa-volume-up'} mr-2`}></i>
{isMuted ? 'Unmute' : 'Mute'} Guidance
</button>
<div className="flex space-x-2">
<button
onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
className="!rounded-button px-4 py-2 bg-gray-700 text-gray-300 hover:bg-gray-600 rounded-lg cursor-pointer"
disabled={currentStep === 1}
>
Previous
</button>
<button
onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
className="!rounded-button px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg cursor-pointer"
disabled={currentStep === 4}
>
Next
</button>
</div>
</div>
</div>
</main>
{/* Bottom Action Button */}
<div className="fixed bottom-0 left-0 right-0 bg-gray-800 shadow-lg p-4 border-t border-gray-700">
<audio
ref={audioRef}
src="https://readdy.ai/api/audio/meditation-background.mp3"
loop
/>
{isSessionActive && (
<div className="mb-3 flex items-center justify-between text-gray-300">
<div className="flex items-center">
<i className="fas fa-clock mr-2"></i>
<span>{Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}</span>
</div>
<div className="flex items-center">
<i className="fas fa-walking mr-2"></i>
<span>Step {currentStep} of 4</span>
</div>
</div>
)}
<button
id="sessionToggleBtn"
onClick={() => {
if (!isSessionActive) {
setTimeRemaining(sessionDuration * 60);
setIsSessionActive(true);
} else {
setIsSessionActive(false);
if (timerRef.current) {
clearInterval(timerRef.current);
}
setTimeRemaining(0);
}
}}
className={`!rounded-button w-full py-3 ${
isSessionActive
? 'bg-red-600 hover:bg-red-700'
: 'bg-blue-600 hover:bg-blue-700'
} text-white rounded-lg font-medium shadow-md cursor-pointer transition-colors`}
>
{isSessionActive ? 'End Session' : 'Start Session'}
</button>
</div>
</div>
);
};
export default App;
