
"use client";

// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useEffect } from 'react';
import { getImageUrl } from '@/lib/getImageUrl';
import Link from 'next/link';

const App: React.FC = () => {
const [message, setMessage] = useState('');
const [selectedCategory, setSelectedCategory] = useState('');
const [isRecording, setIsRecording] = useState(false);
const [recordingTime, setRecordingTime] = useState(0);
const [showSendAnimation, setShowSendAnimation] = useState(false);
const [characterCount, setCharacterCount] = useState(0);
const [showTimer, setShowTimer] = useState(false);
const [meditationTime, setMeditationTime] = useState(0);
const [isTimerActive, setIsTimerActive] = useState(false);
const [savedDrafts, setSavedDrafts] = useState<Array<{message: string; category: string; date: string}>>([]);
const [selectedImage, setSelectedImage] = useState<string | null>(null);
const categories = [
{ name: 'Gratitude', icon: 'fa-heart', color: 'from-pink-500 to-rose-400' },
{ name: 'Desires', icon: 'fa-star', color: 'from-purple-500 to-indigo-400' },
{ name: 'Healing', icon: 'fa-leaf', color: 'from-green-500 to-emerald-400' },
{ name: 'Guidance', icon: 'fa-compass', color: 'from-blue-500 to-cyan-400' }
];
useEffect(() => {
let interval: NodeJS.Timeout;
if (isRecording) {
interval = setInterval(() => {
setRecordingTime(prev => prev + 1);
}, 1000);
}
return () => clearInterval(interval);
}, [isRecording]);
useEffect(() => {
let interval: NodeJS.Timeout;
if (isTimerActive) {
interval = setInterval(() => {
setMeditationTime(prev => prev + 1);
}, 1000);
}
return () => clearInterval(interval);
}, [isTimerActive]);
const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
const text = e.target.value;
setMessage(text);
setCharacterCount(text.length);
};
const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
const file = e.target.files?.[0];
if (file) {
const reader = new FileReader();
reader.onload = (e) => {
setSelectedImage(e.target?.result as string);
};
reader.readAsDataURL(file);
}
};
const removeImage = () => {
setSelectedImage(null);
};
const startRecording = () => {
setIsRecording(true);
setRecordingTime(0);
};
const stopRecording = () => {
setIsRecording(false);
const messageElement = document.createElement('div');
messageElement.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-[#00ffcc] text-[#1a2634] px-6 py-3 rounded-xl font-medium z-50 opacity-0 transition-opacity duration-300';
messageElement.textContent = 'Voice recording saved!';
document.body.appendChild(messageElement);
setTimeout(() => messageElement.classList.add('opacity-100'), 100);
setTimeout(() => {
messageElement.classList.remove('opacity-100');
setTimeout(() => document.body.removeChild(messageElement), 300);
}, 2000);
};
const formatTime = (seconds: number): string => {
const minutes = Math.floor(seconds / 60);
const remainingSeconds = seconds % 60;
return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
};
const sendToUniverse = () => {
if (!message.trim() && !isRecording) return;
setShowSendAnimation(true);
setTimeout(() => {
setShowSendAnimation(false);
const confirmationModal = document.createElement('div');
confirmationModal.className = 'fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center px-4';
confirmationModal.innerHTML = `
<div class="bg-[#1a2634] rounded-2xl w-full max-w-md overflow-hidden text-center p-8">
<div class="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
<i class="fas fa-check text-white text-3xl"></i>
</div>
<h3 class="text-2xl font-bold text-white mb-4">Message Sent to Universe</h3>
<p class="text-white/70 mb-6">Your message has been released into the cosmic energy field. The universe has received your intention and is working to manifest your desires.</p>
<div class="bg-[#2a3844] rounded-xl p-4 mb-6">
<p class="text-white/60 text-sm mb-2">Remember to:</p>
<ul class="text-white/80 text-sm space-y-1">
<li>• Stay open to signs and synchronicities</li>
<li>• Trust in divine timing</li>
<li>• Take inspired action when opportunities arise</li>
</ul>
</div>
<button onclick="this.closest('.fixed').remove()" class="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium hover:opacity-90 !rounded-button">
Continue Journey
</button>
</div>
`;
document.body.appendChild(confirmationModal);
setMessage('');
setSelectedCategory('');
setCharacterCount(0);
setSelectedImage(null);
}, 3000);
};
const startMeditationTimer = () => {
setShowTimer(true);
setIsTimerActive(true);
setMeditationTime(0);
};
const stopMeditationTimer = () => {
setIsTimerActive(false);
setShowTimer(false);
};
return (
<div className="relative bg-gradient-to-br from-[#0f0f23] via-[#1a1a3a] to-[#2d1b69] min-h-screen text-white overflow-hidden">
{/* Cosmic Background Elements */}
<div className="fixed inset-0 overflow-hidden pointer-events-none">
<div className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full opacity-60 animate-pulse"></div>
<div className="absolute top-20 right-20 w-1 h-1 bg-purple-300 rounded-full opacity-80 animate-pulse" style={{animationDelay: '1s'}}></div>
<div className="absolute top-40 left-1/4 w-1.5 h-1.5 bg-cyan-300 rounded-full opacity-70 animate-pulse" style={{animationDelay: '2s'}}></div>
<div className="absolute bottom-40 right-10 w-2 h-2 bg-pink-300 rounded-full opacity-50 animate-pulse" style={{animationDelay: '0.5s'}}></div>
<div className="absolute bottom-20 left-16 w-1 h-1 bg-white rounded-full opacity-90 animate-pulse" style={{animationDelay: '1.5s'}}></div>
{/* Floating particles */}
<div className="absolute top-1/4 left-1/3 w-8 h-8 rounded-full bg-gradient-to-r from-purple-400/20 to-transparent animate-bounce" style={{animationDuration: '3s'}}></div>
<div className="absolute bottom-1/3 right-1/4 w-6 h-6 rounded-full bg-gradient-to-r from-cyan-400/20 to-transparent animate-bounce" style={{animationDuration: '4s', animationDelay: '1s'}}></div>
</div>
{/* Navigation Bar */}
<div className="fixed w-full top-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
<div className="flex justify-between items-center px-4 py-4 mt-8">
<Link href="/dashboard?tab=deep" className="text-white hover:text-purple-300 transition-colors no-underline">
<i className="fas fa-arrow-left text-xl"></i>
</Link>
<h1 className="text-lg font-semibold text-white">Send Message to Universe</h1>
<button className="text-white/60 hover:text-white transition-colors">
<i className="fas fa-ellipsis-v text-xl"></i>
</button>
</div>
</div>
{/* Main Content */}
<div className="pt-28 pb-20 px-4 relative z-10">
{/* Cosmic Header */}
<div className="relative h-48 rounded-2xl overflow-hidden mb-8">
<img
src={getImageUrl('deep-affirm', '11_send_message_card.jpg')}
alt="Cosmic Universe"
className="w-full h-full object-cover"
data-ai-hint="cosmic portal galaxy"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-6">
<div>
<h2 className="text-2xl font-bold text-white mb-2">Connect with the Universe</h2>
<p className="text-white/80 text-sm">Share your deepest intentions and desires with cosmic consciousness</p>
</div>
</div>
</div>
{/* Message Composition Area */}
<div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/10">
<div className="flex items-center justify-between mb-4">
<h3 className="text-white font-semibold text-lg">Your Message</h3>
<div className="flex items-center gap-3">
{showTimer && (
<div className="bg-purple-500/20 px-3 py-1 rounded-full">
<span className="text-purple-300 text-sm font-mono">{formatTime(meditationTime)}</span>
</div>
)}
<button
onClick={showTimer ? stopMeditationTimer : startMeditationTimer}
className="text-white/60 hover:text-purple-300 transition-colors"
>
<i className={`fas ${showTimer ? 'fa-stop' : 'fa-clock'} text-lg`}></i>
</button>
</div>
</div>
<div className="relative">
{selectedImage && (
<div className="mb-4 relative">
<img src={selectedImage} className="w-full h-48 object-cover rounded-xl" alt="Selected" />
<button onClick={removeImage} className="absolute top-2 right-2 w-8 h-8 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-all cursor-pointer">
<i className="fas fa-times"></i>
</button>
</div>
)}
<textarea
id="messageInput"
value={message}
onChange={handleMessageChange}
placeholder="Share your message with the universe... Express your gratitude, desires, hopes, or ask for guidance. The universe is listening to your heart."
className="w-full bg-white/5 text-white placeholder-white/40 rounded-xl py-4 px-4 border border-white/10 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 resize-none min-h-[120px] transition-all duration-300"
rows={6}
/>
<div className="absolute bottom-3 right-3 text-white/40 text-xs">
{characterCount} characters
</div>
</div>
{/* Voice Recording */}
<div className="mt-4 flex items-center justify-between">
<div className="flex items-center gap-3">
<input
type="file"
accept="image/*"
onChange={handleImageUpload}
className="hidden"
id="imageUpload"
/>
<label
htmlFor="imageUpload"
className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 !rounded-button bg-white/10 hover:bg-white/20 border border-white/20 cursor-pointer"
>
<i className="fas fa-image text-white"></i>
</label>
<button
onClick={() => {
if (!selectedCategory) {
const toast = document.createElement('div');
toast.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-white px-6 py-3 rounded-xl font-medium z-50 opacity-0 transition-opacity duration-300';
toast.textContent = 'Please select an intention first';
document.body.appendChild(toast);
setTimeout(() => toast.classList.add('opacity-100'), 100);
setTimeout(() => {
toast.classList.remove('opacity-100');
setTimeout(() => toast.remove(), 300);
}, 2000);
return;
}
const messages = {
'Gratitude': [
"I am deeply grateful for all the blessings that surround me. Each moment is a gift.",
"Thank you, Universe, for the abundance that flows into my life effortlessly.",
"My heart is full of gratitude for the love, joy, and peace that fills my days.",
"I appreciate all the lessons and growth opportunities that come my way."
],
'Desires': [
"I am attracting my deepest desires with perfect timing and divine grace.",
"The Universe is orchestrating everything for my highest good.",
"I am worthy of receiving all that I desire. Everything is aligning perfectly.",
"My dreams are manifesting in ways beyond my imagination."
],
'Healing': [
"Divine healing energy flows through every cell of my being.",
"I release all that no longer serves me and welcome complete healing.",
"My body, mind, and spirit are in perfect harmony and balance.",
"I am surrounded by healing light that transforms everything."
],
'Guidance': [
"I trust in the Universe's perfect guidance for my journey.",
"Divine wisdom flows through me, guiding every step I take.",
"I am open to receiving signs and synchronicities from the Universe.",
"The path ahead is clear and divinely guided."
],
'Peace': [
"Inner peace flows through me like a gentle stream.",
"I choose peace in every moment and every situation.",
"Tranquility surrounds me and fills my entire being.",
"I am a beacon of peace in all circumstances."
],
'Love': [
"I am a magnet for divine love and beautiful relationships.",
"Love flows through me and touches everyone I meet.",
"My heart is open to giving and receiving love.",
"I am surrounded by loving energy in all forms."
],
'Success': [
"I am aligned with the energy of success and abundance.",
"Every step I take leads me closer to my goals.",
"Success flows to me naturally and effortlessly.",
"I am worthy of all the success that comes my way."
],
'Health': [
"My body is a temple of vibrant health and vitality.",
"Every breath fills me with renewed energy and strength.",
"I am becoming healthier and stronger each day.",
"Perfect health is my natural state of being."
],
'Wisdom': [
"I am connected to infinite wisdom and knowledge.",
"Divine insights flow to me at the perfect time.",
"My intuition guides me to make wise choices.",
"I access deep wisdom in every situation."
]
};
const categoryMessages = messages[selectedCategory as keyof typeof messages];
const randomMessage = categoryMessages[Math.floor(Math.random() * categoryMessages.length)];
setMessage(randomMessage);
const toast = document.createElement('div');
toast.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-xl font-medium z-50 opacity-0 transition-opacity duration-300';
toast.textContent = 'New message generated';
document.body.appendChild(toast);
setTimeout(() => toast.classList.add('opacity-100'), 100);
setTimeout(() => {
toast.classList.remove('opacity-100');
setTimeout(() => toast.remove(), 300);
}, 2000);
}}
className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 !rounded-button bg-white/10 hover:bg-white/20 border border-white/20 cursor-pointer"
>
<i className="fas fa-sync-alt text-white"></i>
</button>
<button
onClick={() => {
if (!selectedCategory) {
const toast = document.createElement('div');
toast.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-white px-6 py-3 rounded-xl font-medium z-50 opacity-0 transition-opacity duration-300';
toast.textContent = 'Please select an intention first';
document.body.appendChild(toast);
setTimeout(() => toast.classList.add('opacity-100'), 100);
setTimeout(() => {
toast.classList.remove('opacity-100');
setTimeout(() => toast.remove(), 300);
}, 2000);
return;
}
let generatedMessage = '';
switch (selectedCategory) {
case 'Gratitude':
generatedMessage = selectedImage
? "I am deeply grateful for the beautiful manifestation of this in my life. Thank you, Universe, for bringing such abundance and joy through this blessing."
: "I am filled with profound gratitude for all the blessings in my life. Thank you, Universe, for your constant support and guidance.";
break;
case 'Desires':
generatedMessage = selectedImage
? "I am manifesting this into my reality. I can feel the joy and excitement of having this in my life. The Universe is aligning all circumstances to bring this to me at the perfect time."
: "I am open to receiving all the abundance the Universe has in store for me. My desires are manifesting in divine timing.";
break;
case 'Healing':
generatedMessage = selectedImage
? "I send healing energy to this situation. Divine light surrounds and transforms everything, bringing perfect harmony and balance."
: "I am surrounded by healing energy. Every cell in my body is filled with divine light and vitality.";
break;
case 'Guidance':
generatedMessage = selectedImage
? "Universe, please guide me in this journey. Show me the signs and synchronicities that will lead me to the highest good."
: "I trust in the Universe's guidance. Every step I take is divinely guided and protected.";
break;
case 'Peace':
generatedMessage = selectedImage
? "I choose peace in this situation. Divine tranquility flows through every aspect, bringing harmony and balance."
: "Peace flows through me like a gentle river. I am calm, centered, and at peace with all that is.";
break;
case 'Love':
generatedMessage = selectedImage
? "I open my heart to give and receive love fully. This situation is blessed with pure, unconditional love."
: "I am a magnet for love. Divine love flows through me and touches everything in my life.";
break;
case 'Success':
generatedMessage = selectedImage
? "I am successfully manifesting this goal. Every step I take brings me closer to this achievement."
: "I am aligned with the energy of success. Everything I touch transforms into success.";
break;
case 'Health':
generatedMessage = selectedImage
? "I envision perfect health and vitality flowing through this situation. Divine healing energy transforms everything."
: "My body is a temple of divine health and vitality. I am becoming healthier and stronger each day.";
break;
case 'Wisdom':
generatedMessage = selectedImage
? "I seek divine wisdom in understanding this situation. Universal intelligence guides me to the perfect solution."
: "I am connected to infinite wisdom. Divine knowledge flows through me effortlessly.";
break;
default:
generatedMessage = "I am aligned with the Universe's infinite wisdom and love.";
}
setMessage(generatedMessage);
const toast = document.createElement('div');
toast.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-xl font-medium z-50 opacity-0 transition-opacity duration-300';
toast.textContent = 'Message generated based on your intention';
document.body.appendChild(toast);
setTimeout(() => toast.classList.add('opacity-100'), 100);
setTimeout(() => {
toast.classList.remove('opacity-100');
setTimeout(() => toast.remove(), 300);
}, 2000);
}}
className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 !rounded-button bg-white/10 hover:bg-white/20 border border-white/20 cursor-pointer"
>
<svg
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  className="text-white"
>
  <path
    d="M12 2C8.686 2 6 4.686 6 8C6 10.21 7.21 12.43 9 13.71L9 16C9 17.104 9.896 18 11 18H13C14.104 18 15 17.104 15 16V13.71C16.79 12.43 18 10.21 18 8C18 4.686 15.314 2 12 2Z"
    fill="currentColor"
  />
  <path
    d="M9 20C9 21.104 9.896 22 11 22H13C14.104 22 15 21.104 15 20H9Z"
    fill="currentColor"
  />
  <path
    d="M12 5.5L11.5 7L10 7.5L11.5 8L12 9.5L12.5 8L14 7.5L12.5 7L12 5.5Z"
    fill="#1a1a3a"
  >
    <animate
      attributeName="fill"
      values="#1a1a3a; #fff; #1a1a3a"
      dur="2s"
      repeatCount="indefinite"
    />
  </path>
  <text
    x="12"
    y="11.5"
    fontFamily="Arial, Helvetica, sans-serif"
    fontSize="3.5"
    fontWeight="bold"
    textAnchor="middle"
    fill="#1a1a3a"
  >
    AI
  </text>
  <path
    d="M4 8L2 8"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
  />
  <path
    d="M20 8L22 8"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
  />
  <path
    d="M12 1L12 3"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
  />
  <path
    d="M6.34281 3.65689L7.75702 5.0711"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
  />
  <path
    d="M17.6569 5.0711L16.2427 3.65689"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
  />
</svg>
</button>
</div>
<div className="flex items-center gap-2">
</div>
</div>
</div>
{/* Intention Categories */}
<div className="mb-8">
<h3 className="text-white font-semibold text-lg mb-4">Choose Your Intention</h3>
<div className="grid grid-cols-3 gap-2">
{[
{ name: 'Gratitude', icon: 'fa-heart', color: 'from-pink-500 to-rose-400' },
{ name: 'Desires', icon: 'fa-star', color: 'from-purple-500 to-indigo-400' },
{ name: 'Healing', icon: 'fa-leaf', color: 'from-green-500 to-emerald-400' },
{ name: 'Guidance', icon: 'fa-compass', color: 'from-blue-500 to-cyan-400' },
{ name: 'Peace', icon: 'fa-dove', color: 'from-sky-500 to-blue-400' },
{ name: 'Love', icon: 'fa-heart', color: 'from-red-500 to-pink-400' },
{ name: 'Success', icon: 'fa-trophy', color: 'from-yellow-500 to-amber-400' },
{ name: 'Health', icon: 'fa-heartbeat', color: 'from-emerald-500 to-green-400' },
{ name: 'Wisdom', icon: 'fa-brain', color: 'from-indigo-500 to-purple-400' }
].map((category) => (
<button
key={category.name}
onClick={() => setSelectedCategory(category.name)}
className={`relative p-2 rounded-xl transition-all duration-300 !rounded-button cursor-pointer ${
selectedCategory === category.name
? 'bg-gradient-to-r ' + category.color + ' shadow-lg scale-105'
: 'bg-white/5 hover:bg-white/10 border border-white/10'
}`}
>
<div className="flex flex-col items-center gap-1">
<div className={`w-8 h-8 rounded-full flex items-center justify-center ${
selectedCategory === category.name
? 'bg-white/20'
: 'bg-white/10'
}`}>
<i className={`fas ${category.icon} text-sm text-white`}></i>
</div>
<span className="text-white text-xs font-medium">{category.name}</span>
</div>
{selectedCategory === category.name && (
<div className="absolute top-1 right-1">
<i className="fas fa-check-circle text-white text-sm"></i>
</div>
)}
</button>
))}
</div>
</div>
{/* Additional Features */}
<div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/10">
<h3 className="text-white font-semibold text-lg mb-4">Enhance Your Message</h3>
<div className="space-y-4">
<div className="flex items-center justify-between">
<div className="flex items-center gap-3">
<i className="fas fa-history text-purple-400"></i>
<span className="text-white">Previous Messages</span>
</div>
<button
onClick={() => {
if (!message.trim()) {
const toast = document.createElement('div');
toast.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-white px-6 py-3 rounded-xl font-medium z-50 opacity-0 transition-opacity duration-300';
toast.textContent = 'Please enter a message first';
document.body.appendChild(toast);
setTimeout(() => toast.classList.add('opacity-100'), 100);
setTimeout(() => {
toast.classList.remove('opacity-100');
setTimeout(() => toast.remove(), 300);
}, 2000);
return;
}
const newDraft = {
message: message,
category: selectedCategory,
date: new Date().toISOString()
};
setSavedDrafts([...savedDrafts, newDraft]);
const toast = document.createElement('div');
toast.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-xl font-medium z-50 opacity-0 transition-opacity duration-300';
toast.textContent = 'Message saved successfully';
document.body.appendChild(toast);
setTimeout(() => toast.classList.add('opacity-100'), 100);
setTimeout(() => {
toast.classList.remove('opacity-100');
setTimeout(() => toast.remove(), 300);
}, 2000);
const modal = document.createElement('div');
modal.className = 'fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center px-4';
modal.innerHTML = `
<div class="bg-[#1a2634] rounded-2xl w-full max-w-md overflow-hidden">
<div class="p-6">
<div class="flex items-center justify-between mb-6">
<h3 class="text-xl font-semibold text-white">Saved Drafts</h3>
<button id="closeDraftsModal" class="text-white/60 hover:text-white">
<i class="fas fa-times text-xl"></i>
</button>
</div>
<div class="space-y-4 max-h-[60vh] overflow-y-auto">
${savedDrafts.length === 0 ?
'<p class="text-white/60 text-center py-8">No saved drafts yet</p>' :
savedDrafts.map(draft => `
<div class="bg-white/5 rounded-xl p-4 border border-white/10">
<div class="flex items-center justify-between mb-2">
<span class="text-purple-400 text-sm">${new Date(draft.date).toLocaleDateString()}</span>
${draft.category ? `<span class="text-white/60 text-sm">${draft.category}</span>` : ''}
</div>
<p class="text-white/80">${draft.message}</p>
</div>
`).join('')}
</div>
</div>
</div>
`;
document.body.appendChild(modal);
document.getElementById('closeDraftsModal')?.addEventListener('click', () => {
modal.remove();
});
}}
className="text-purple-400 hover:text-purple-300 transition-colors cursor-pointer"
>
<i className="fas fa-chevron-right"></i>
</button>
</div>

<div className="flex items-center justify-between">
<div className="flex items-center gap-3">
<i className="fas fa-bell text-yellow-400"></i>
<span className="text-white">Set Reminder</span>
</div>
<button
id="reminderSettingsBtn"
onClick={() => {
const modal = document.createElement('div');
modal.id = 'reminderModal';
modal.className = 'fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center px-4';
modal.innerHTML = `
<div class="bg-[#1a2634] rounded-2xl w-full max-w-md overflow-hidden">
<div class="p-6">
<div class="flex items-center justify-between mb-6">
<h3 class="text-xl font-semibold text-white">Set Reminders</h3>
<button id="closeReminderModal" class="text-white/60 hover:text-white">
<i class="fas fa-times text-xl"></i>
</button>
</div>
<div class="space-y-6">
<div class="space-y-4">
<div class="flex items-center justify-between">
<div class="flex items-center gap-3">
<i class="fas fa-sun text-yellow-400"></i>
<span class="text-white">Daily Gratitude Practice</span>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input type="checkbox" id="dailyGratitudeToggle" class="sr-only peer">
<div class="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-400"></div>
</label>
</div>
<div class="flex items-center justify-between">
<div class="flex items-center gap-3">
<i class="fas fa-moon text-purple-400"></i>
<span class="text-white">Weekly Intention Setting</span>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input type="checkbox" id="weeklyIntentionToggle" class="sr-only peer">
<div class="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-400"></div>
</label>
</div>
<div class="flex items-center justify-between">
<div class="flex items-center gap-3">
<i class="fas fa-om text-cyan-400"></i>
<span class="text-white">Meditation Reminders</span>
</div>
<label class="relative inline-flex items-center cursor-pointer">
<input type="checkbox" id="meditationToggle" class="sr-only peer">
<div class="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-400"></div>
</label>
</div>
</div>
<div class="space-y-4">
<div class="bg-white/5 rounded-xl p-4">
<label class="block text-white/80 mb-2">Reminder Frequency</label>
<select id="reminderFrequency" class="w-full bg-white/10 text-white rounded-lg p-3 border border-white/10 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20">
<option value="daily">Daily</option>
<option value="weekly">Weekly</option>
<option value="custom">Custom</option>
</select>
</div>
</div>
</div>
<div class="flex gap-3 mt-8">
<button id="cancelReminderBtn" class="flex-1 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium transition-all !rounded-button">
Cancel
</button>
<button id="saveReminderBtn" class="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium hover:opacity-90 transition-all !rounded-button">
Save Settings
</button>
</div>
</div>
</div>
`;
document.body.appendChild(modal);
// Add event listeners
document.getElementById('closeReminderModal')?.addEventListener('click', () => {
const modal = document.getElementById('reminderModal');
if (modal) modal.remove();
});
document.getElementById('cancelReminderBtn')?.addEventListener('click', () => {
const modal = document.getElementById('reminderModal');
if (modal) modal.remove();
});
document.getElementById('saveReminderBtn')?.addEventListener('click', () => {
const dailyGratitude = document.getElementById('dailyGratitudeToggle') as HTMLInputElement;
const weeklyIntention = document.getElementById('weeklyIntentionToggle') as HTMLInputElement;
const meditation = document.getElementById('meditationToggle') as HTMLInputElement;
const frequency = document.getElementById('reminderFrequency') as HTMLSelectElement;
const time = document.getElementById('reminderTime') as HTMLInputElement;
const settings = {
dailyGratitude: dailyGratitude.checked,
weeklyIntention: weeklyIntention.checked,
meditation: meditation.checked,
frequency: frequency.value,
time: time.value
};
// Show success message
const toast = document.createElement('div');
toast.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-xl font-medium z-50 opacity-0 transition-opacity duration-300';
toast.textContent = 'Reminder settings saved successfully';
document.body.appendChild(toast);
setTimeout(() => toast.classList.add('opacity-100'), 100);
setTimeout(() => {
toast.classList.remove('opacity-100');
setTimeout(() => toast.remove(), 300);
}, 2000);
const modal = document.getElementById('reminderModal');
if (modal) modal.remove();
});
}}
className="text-yellow-400 hover:text-yellow-300 transition-colors cursor-pointer"
>
<i className="fas fa-chevron-right"></i>
</button>
</div>
</div>
</div>
{/* Send Button */}
<div className="relative">
<button
onClick={sendToUniverse}
disabled={!message.trim() && !isRecording}
className={`w-full py-4 rounded-2xl font-semibold text-lg transition-all duration-300 !rounded-button cursor-pointer ${
message.trim() || isRecording
? 'bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 hover:shadow-lg hover:shadow-purple-500/25 text-white'
: 'bg-white/10 text-white/40 cursor-not-allowed'
}`}
>
<div className="flex items-center justify-center gap-3">
<i className="fas fa-paper-plane text-xl"></i>
<span>Send to Universe</span>
</div>
</button>
</div>
</div>
{/* Send Animation Overlay */}
{showSendAnimation && (
<div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center">
<div className="text-center">
<div className="relative w-32 h-32 mx-auto mb-8">
<div className="absolute inset-0 rounded-full border-4 border-purple-500/30"></div>
<div className="absolute inset-2 rounded-full border-4 border-pink-500/50 animate-spin"></div>
<div className="absolute inset-4 rounded-full border-4 border-cyan-500/70 animate-spin" style={{animationDirection: 'reverse'}}></div>
<div className="absolute inset-0 flex items-center justify-center">
<i className="fas fa-rocket text-white text-3xl animate-bounce"></i>
</div>
</div>
<h3 className="text-2xl font-bold text-white mb-2">Sending Your Message</h3>
<p className="text-white/70">Connecting with cosmic consciousness...</p>
<div className="mt-8 space-y-2">
<div className="flex items-center justify-center gap-2 text-white/60">
<div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
<div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
<div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
</div>
</div>
</div>
</div>
)}
</div>
);
};
export default App;
