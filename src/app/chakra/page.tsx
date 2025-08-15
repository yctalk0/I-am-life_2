"use client";
// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useEffect } from 'react';
const App: React.FC = () => {
const [selectedDuration, setSelectedDuration] = useState<string>('all');
const [selectedChakra, setSelectedChakra] = useState<string>('all');
const [searchQuery, setSearchQuery] = useState<string>('');
const [showPlayer, setShowPlayer] = useState<boolean>(false);
const [currentTrack, setCurrentTrack] = useState<any>(null);
const [isPlaying, setIsPlaying] = useState<boolean>(false);
const [currentTime, setCurrentTime] = useState<number>(0);
const [duration, setDuration] = useState<number>(0);
const [volume, setVolume] = useState<number>(80);
const [isLooping, setIsLooping] = useState<boolean>(false);
const [timer, setTimer] = useState<number | null>(null);
const [isFavorite, setIsFavorite] = useState<boolean>(false);
const [savedTracks, setSavedTracks] = useState<string[]>([]);
const [showToast, setShowToast] = useState<boolean>(false);
const [toastMessage, setToastMessage] = useState<string>('');
useEffect(() => {
const saved = localStorage.getItem('savedTracks');
if (saved) {
setSavedTracks(JSON.parse(saved));
}
}, []);
const handleSaveTrack = (trackId: string) => {
const newSavedTracks = savedTracks.includes(trackId)
? savedTracks.filter(id => id !== trackId)
: [...savedTracks, trackId];
setSavedTracks(newSavedTracks);
localStorage.setItem('savedTracks', JSON.stringify(newSavedTracks));
const message = savedTracks.includes(trackId)
? 'Track removed from favorites'
: 'Track saved to favorites';
setToastMessage(message);
setShowToast(true);
setTimeout(() => setShowToast(false), 2000);
};
const audioRef = React.useRef<HTMLAudioElement | null>(null);
useEffect(() => {
if ('mediaSession' in navigator && currentTrack) {
navigator.mediaSession.metadata = new MediaMetadata({
title: currentTrack.name,
artist: 'Chakra Meditation',
album: currentTrack.purpose,
artwork: [
{ src: currentTrack.image, sizes: '512x512', type: 'image/jpeg' }
]
});
navigator.mediaSession.setActionHandler('play', () => {
audioRef.current?.play();
setIsPlaying(true);
});
navigator.mediaSession.setActionHandler('pause', () => {
audioRef.current?.pause();
setIsPlaying(false);
});
navigator.mediaSession.setActionHandler('seekto', (details) => {
if (details.seekTime && audioRef.current) {
audioRef.current.currentTime = details.seekTime;
setCurrentTime(details.seekTime);
}
});
navigator.mediaSession.setActionHandler('previoustrack', () => {
// Handle previous track
});
navigator.mediaSession.setActionHandler('nexttrack', () => {
// Handle next track
});
}
}, [currentTrack]);
useEffect(() => {
if (audioRef.current) {
if (isPlaying) {
audioRef.current.play();
} else {
audioRef.current.pause();
}
}
}, [isPlaying]);
// Chakra Meditation tracks data
const chakraMeditationTracks = [
{
id: 'crown-chakra',
name: 'Crown Chakra (Sahasrara)',
duration: '20 min',
purpose: 'Divine connection, spiritual awareness & enlightenment',
image: 'https://readdy.ai/api/search-image?query=Mystical%20violet%20lotus%20flower%20with%20glowing%20crown%20chakra%20symbol%2C%20ethereal%20energy%20visualization%2C%20sacred%20geometry%20mandala%20patterns%2C%20spiritual%20meditation%20art%2C%20centered%20composition%20on%20dark%20background%20with%20purple%20light%2C%20professional%20digital%20art&width=120&height=120&seq=110&orientation=squarish'
},
{
id: 'third-eye-chakra',
name: 'Third Eye Chakra (Ajna)',
duration: '20 min',
purpose: 'Intuition, wisdom & inner vision',
image: 'https://readdy.ai/api/search-image?query=Mystical%20indigo%20lotus%20flower%20with%20glowing%20third%20eye%20chakra%20symbol%2C%20ethereal%20energy%20visualization%2C%20sacred%20geometry%20mandala%20patterns%2C%20spiritual%20meditation%20art%2C%20centered%20composition%20on%20dark%20background%20with%20indigo%20light%2C%20professional%20digital%20art&width=120&height=120&seq=111&orientation=squarish'
},
{
id: 'throat-chakra',
name: 'Throat Chakra (Vishuddha)',
duration: '20 min',
purpose: 'Communication, self-expression & truth',
image: 'https://readdy.ai/api/search-image?query=Mystical%20blue%20lotus%20flower%20with%20glowing%20throat%20chakra%20symbol%2C%20ethereal%20energy%20visualization%2C%20sacred%20geometry%20mandala%20patterns%2C%20spiritual%20meditation%20art%2C%20centered%20composition%20on%20dark%20background%20with%20blue%20light%2C%20professional%20digital%20art&width=120&height=120&seq=112&orientation=squarish'
},
{
id: 'heart-chakra',
name: 'Heart Chakra (Anahata)',
duration: '20 min',
purpose: 'Love, compassion & healing',
image: 'https://readdy.ai/api/search-image?query=Mystical%20green%20lotus%20flower%20with%20glowing%20heart%20chakra%20symbol%2C%20ethereal%20energy%20visualization%2C%20sacred%20geometry%20mandala%20patterns%2C%20spiritual%20meditation%20art%2C%20centered%20composition%20on%20dark%20background%20with%20green%20light%2C%20professional%20digital%20art&width=120&height=120&seq=113&orientation=squarish'
},
{
id: 'solar-plexus-chakra',
name: 'Solar Plexus Chakra (Manipura)',
duration: '20 min',
purpose: 'Personal power, confidence & self-esteem',
image: 'https://readdy.ai/api/search-image?query=Mystical%20yellow%20lotus%20flower%20with%20glowing%20solar%20plexus%20chakra%20symbol%2C%20ethereal%20energy%20visualization%2C%20sacred%20geometry%20mandala%20patterns%2C%20spiritual%20meditation%20art%2C%20centered%20composition%20on%20dark%20background%20with%20yellow%20light%2C%20professional%20digital%20art&width=120&height=120&seq=114&orientation=squarish'
},
{
id: 'sacral-chakra',
name: 'Sacral Chakra (Svadhisthana)',
duration: '20 min',
purpose: 'Creativity, emotions & relationships',
image: 'https://readdy.ai/api/search-image?query=Mystical%20orange%20lotus%20flower%20with%20glowing%20sacral%20chakra%20symbol%2C%20ethereal%20energy%20visualization%2C%20sacred%20geometry%20mandala%20patterns%2C%20spiritual%20meditation%20art%2C%20centered%20composition%20on%20dark%20background%20with%20orange%20light%2C%20professional%20digital%20art&width=120&height=120&seq=115&orientation=squarish'
},
{
id: 'root-chakra',
name: 'Root Chakra (Muladhara)',
duration: '20 min',
purpose: 'Grounding, stability & security',
image: 'https://readdy.ai/api/search-image?query=Mystical%20red%20lotus%20flower%20with%20glowing%20root%20chakra%20symbol%2C%20ethereal%20energy%20visualization%2C%20sacred%20geometry%20mandala%20patterns%2C%20spiritual%20meditation%20art%2C%20centered%20composition%20on%20dark%20background%20with%20red%20light%2C%20professional%20digital%20art&width=120&height=120&seq=116&orientation=squarish'
}
];
// Filter tracks based on duration, chakra, and search query
const filteredTracks = chakraMeditationTracks.filter(track => {
// Duration filter
if (selectedDuration !== 'all') {
const trackDuration = parseInt(track.duration);
const durationFilter = parseInt(selectedDuration);
if (trackDuration !== durationFilter) return false;
}
// Chakra filter
if (selectedChakra !== 'all' && !track.name.toLowerCase().includes(selectedChakra.toLowerCase())) {
return false;
}
// Search query filter
if (searchQuery && !track.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
!track.purpose.toLowerCase().includes(searchQuery.toLowerCase())) {
return false;
}
return true;
});
// Format duration for display
const formatDuration = (durationStr: string): string => {
return durationStr;
};
// Handle play track
const handlePlayTrack = (track: any) => {
setCurrentTrack(track);
setShowPlayer(true);
setIsPlaying(true);
setDuration(parseInt(track.duration) * 60);
setCurrentTime(0);
setIsFavorite(false);
};
return (
<div className="bg-[#1a2634] min-h-screen text-white">
{/* Navigation Bar */}
<div className="fixed w-full top-0 z-50 bg-[#1a2634]/80 backdrop-blur-sm border-b border-[#2a3844]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
            <div className="flex items-center">
            <a
            href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/cd389063-1b07-45a6-9809-2420da51064e"
            data-readdy="true"
            className="text-white mr-3 cursor-pointer"
            >
            <i className="fas fa-arrow-left text-xl"></i>
            </a>
            <div className="text-lg font-semibold text-white">Chakra Meditation</div>
            </div>
            <div className="flex items-center space-x-4">
            <button className="text-white hover:text-[#00ffcc] cursor-pointer">
            <i className="fas fa-search text-xl"></i>
            </button>
            <button className="text-white hover:text-[#00ffcc] cursor-pointer">
            <i className="fas fa-ellipsis-v text-xl"></i>
            </button>
            </div>
        </div>
    </div>
</div>
{/* Main Content */}
<div className="pt-16 pb-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
{/* Filter Section */}
<div className="mb-6">
<div className="flex flex-col md:flex-row md:flex-wrap md:items-center gap-4">
    <div className="flex-shrink-0">
        <h3 className="text-white/60 text-sm mb-2">Duration</h3>
        <div className="flex flex-wrap gap-2">
        <button
        onClick={() => setSelectedDuration('all')}
        className={`px-3 py-2 ${selectedDuration === 'all' ? 'bg-[#00ffcc] text-[#1a2634]' : 'bg-[#2a3844] text-white'} rounded-full text-sm whitespace-nowrap !rounded-button`}
        >
        All
        </button>
        {['15', '20', '30'].map(duration => (
        <button
        key={duration}
        onClick={() => setSelectedDuration(duration)}
        className={`px-3 py-2 ${selectedDuration === duration ? 'bg-[#00ffcc] text-[#1a2634]' : 'bg-[#2a3844] text-white'} rounded-full text-sm whitespace-nowrap !rounded-button`}
        >
        {duration} min
        </button>
        ))}
        </div>
    </div>
    <div className="flex-shrink-0">
        <h3 className="text-white/60 text-sm mb-2">Chakra</h3>
        <div className="flex flex-wrap gap-2">
        <button
        onClick={() => setSelectedChakra('all')}
        className={`px-3 py-2 ${selectedChakra === 'all' ? 'bg-[#00ffcc] text-[#1a2634]' : 'bg-[#2a3844] text-white'} rounded-full text-sm whitespace-nowrap !rounded-button`}
        >
        All
        </button>
        {['Crown', 'Third Eye', 'Throat', 'Heart', 'Solar Plexus', 'Sacral', 'Root'].map(chakra => (
        <button
        key={chakra}
        onClick={() => setSelectedChakra(chakra)}
        className={`px-3 py-2 ${selectedChakra === chakra ? 'bg-[#00ffcc] text-[#1a2634]' : 'bg-[#2a3844] text-white'} rounded-full text-sm whitespace-nowrap !rounded-button`}
        >
        {chakra}
        </button>
        ))}
        </div>
    </div>
</div>
</div>
{/* Search Bar */}
<div className="relative mb-6">
<input
type="text"
placeholder="Search chakra meditation tracks..."
value={searchQuery}
onChange={(e) => setSearchQuery(e.target.value)}
className="w-full bg-[#2a3844] text-white placeholder-white/50 rounded-xl py-3 px-4 pr-10 border-none focus:ring-2 focus:ring-[#00ffcc]"
/>
<i className="fas fa-search absolute right-4 top-1/2 -translate-y-1/2 text-white/50"></i>
</div>
{/* Featured Track */}
<div className="mb-8">
<div className="relative h-48 md:h-64 rounded-xl overflow-hidden">
<img
src="https://readdy.ai/api/search-image?query=Seven%20chakras%20aligned%20vertically%20on%20human%20silhouette%2C%20rainbow%20colored%20energy%20centers%20from%20root%20to%20crown%2C%20mystical%20spiritual%20visualization%2C%20sacred%20geometry%20patterns%2C%20ethereal%20glow%2C%20centered%20composition%20on%20dark%20background%2C%20professional%20digital%20art%20with%20vibrant%20colors&width=375&height=192&seq=99&orientation=landscape"
alt="Featured Chakra Meditation"
className="w-full h-full object-cover"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4 md:p-6">
<span className="text-xs bg-[#00ffcc]/20 text-[#00ffcc] px-2 py-1 rounded-full inline-block mb-2 w-fit">Featured</span>
<h2 className="text-white text-xl md:text-2xl font-medium mb-1">Seven Chakras Journey</h2>
<p className="text-white/80 text-sm md:text-base">Complete Chakra Balancing • Energy Alignment</p>
</div>
<button
onClick={() => handlePlayTrack(chakraMeditationTracks[0])}
className="absolute right-4 bottom-4 w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#00ffcc] flex items-center justify-center text-[#1a2634] shadow-lg !rounded-button"
>
<i className="fas fa-play text-lg"></i>
</button>
</div>
</div>
{/* Tracks List */}
<div className="mb-6">
<div className="flex justify-between items-center mb-4">
<h3 className="text-white font-medium text-lg md:text-xl">Chakra Meditations</h3>
<button
onClick={() => {
const chakraInfoDialog = document.getElementById('chakraInfoDialog');
if (chakraInfoDialog) chakraInfoDialog.classList.remove('hidden');
}}
className="text-white/60 hover:text-[#00ffcc] transition-colors !rounded-button"
>
<i className="fas fa-info-circle text-xl"></i>
</button>
{/* Chakra Info Dialog */}
<div id="chakraInfoDialog" className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[70] hidden">
<div className="absolute inset-4 bg-[#2a3844] rounded-2xl p-6 overflow-y-auto">
<div className="flex justify-between items-center mb-6">
<h3 className="text-white text-xl font-medium">Understanding Chakras</h3>
<button
onClick={() => {
const chakraInfoDialog = document.getElementById('chakraInfoDialog');
if (chakraInfoDialog) chakraInfoDialog.classList.add('hidden');
}}
className="text-white/60 hover:text-white !rounded-button"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
<div className="space-y-8">
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-3">What are Chakras?</h4>
<p className="text-white/80 leading-relaxed">
Chakras are energy centers in the subtle body that play a vital role in our physical, emotional, and spiritual well-being. The word "chakra" comes from Sanskrit and means "wheel" or "disk," referring to the spinning wheels of energy throughout the body. There are seven main chakras that run along the spine, from the base to the crown of the head.
</p>
</div>
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-3">⚖️ How Chakra Meditation Balances Life</h4>
<div className="grid grid-cols-1 gap-4">
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">🌟 Energy Flow & Vitality</h5>
<ul className="text-white/70 text-sm space-y-2">
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Removes energy blockages that cause physical and emotional issues</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Enhances overall vitality and life force energy (prana)</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Creates harmony between mind, body, and spirit</span>
</li>
</ul>
</div>
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">💫 Emotional Balance</h5>
<ul className="text-white/70 text-sm space-y-2">
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Releases stored emotional trauma and negative patterns</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Cultivates emotional resilience and stability</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Promotes feelings of inner peace and contentment</span>
</li>
</ul>
</div>
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">🎯 Self-Awareness & Growth</h5>
<ul className="text-white/70 text-sm space-y-2">
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Deepens understanding of your authentic self</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Illuminates personal strengths and areas for growth</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Facilitates spiritual awakening and higher consciousness</span>
</li>
</ul>
</div>
</div>
</div>
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-3">The Seven Main Chakras</h4>
<div className="space-y-4">
<div className="bg-black/20 rounded-xl p-4 border-l-4 border-[#9c27b0]">
<h5 className="text-[#9c27b0] font-medium mb-2">Crown Chakra (Sahasrara)</h5>
<p className="text-white/70 text-sm">
<span className="block mb-1"><strong>Location:</strong> Top of the head</span>
<span className="block mb-1"><strong>Color:</strong> Violet/White</span>
<span className="block mb-1"><strong>Element:</strong> Thought/Consciousness</span>
<span className="block mb-1"><strong>Function:</strong> Connection to higher consciousness, spiritual awareness, and enlightenment</span>
<span className="block"><strong>When balanced:</strong> Experiences unity, spiritual connection, and inner wisdom</span>
</p>
</div>
<div className="bg-black/20 rounded-xl p-4 border-l-4 border-[#3f51b5]">
<h5 className="text-[#3f51b5] font-medium mb-2">Third Eye Chakra (Ajna)</h5>
<p className="text-white/70 text-sm">
<span className="block mb-1"><strong>Location:</strong> Center of the forehead</span>
<span className="block mb-1"><strong>Color:</strong> Indigo</span>
<span className="block mb-1"><strong>Element:</strong> Light</span>
<span className="block mb-1"><strong>Function:</strong> Intuition, imagination, wisdom, and the ability to think and make decisions</span>
<span className="block"><strong>When balanced:</strong> Clear thinking, intuitive insights, and good memory</span>
</p>
</div>
<div className="bg-black/20 rounded-xl p-4 border-l-4 border-[#2196f3]">
<h5 className="text-[#2196f3] font-medium mb-2">Throat Chakra (Vishuddha)</h5>
<p className="text-white/70 text-sm">
<span className="block mb-1"><strong>Location:</strong> Throat</span>
<span className="block mb-1"><strong>Color:</strong> Blue</span>
<span className="block mb-1"><strong>Element:</strong> Ether/Space</span>
<span className="block mb-1"><strong>Function:</strong> Communication, self-expression, and speaking your truth</span>
<span className="block"><strong>When balanced:</strong> Clear communication, authentic self-expression, and good listening skills</span>
</p>
</div>
<div className="bg-black/20 rounded-xl p-4 border-l-4 border-[#4caf50]">
<h5 className="text-[#4caf50] font-medium mb-2">Heart Chakra (Anahata)</h5>
<p className="text-white/70 text-sm">
<span className="block mb-1"><strong>Location:</strong> Center of chest</span>
<span className="block mb-1"><strong>Color:</strong> Green/Pink</span>
<span className="block mb-1"><strong>Element:</strong> Air</span>
<span className="block mb-1"><strong>Function:</strong> Love, compassion, empathy, and relationships</span>
<span className="block"><strong>When balanced:</strong> Loving, compassionate, empathetic, and peaceful</span>
</p>
</div>
<div className="bg-black/20 rounded-xl p-4 border-l-4 border-[#ffeb3b]">
<h5 className="text-[#ffeb3b] font-medium mb-2">Solar Plexus Chakra (Manipura)</h5>
<p className="text-white/70 text-sm">
<span className="block mb-1"><strong>Location:</strong> Upper abdomen</span>
<span className="block mb-1"><strong>Color:</strong> Yellow</span>
<span className="block mb-1"><strong>Element:</strong> Fire</span>
<span className="block mb-1"><strong>Function:</strong> Personal power, confidence, and self-esteem</span>
<span className="block"><strong>When balanced:</strong> Confident, productive, and purposeful</span>
</p>
</div>
<div className="bg-black/20 rounded-xl p-4 border-l-4 border-[#ff9800]">
<h5 className="text-[#ff9800] font-medium mb-2">Sacral Chakra (Svadhisthana)</h5>
<p className="text-white/70 text-sm">
<span className="block mb-1"><strong>Location:</strong> Lower abdomen</span>
<span className="block mb-1"><strong>Color:</strong> Orange</span>
<span className="block mb-1"><strong>Element:</strong> Water</span>
<span className="block mb-1"><strong>Function:</strong> Creativity, pleasure, and emotional well-being</span>
<span className="block"><strong>When balanced:</strong> Creative, passionate, and emotionally fluid</span>
</p>
</div>
<div className="bg-black/20 rounded-xl p-4 border-l-4 border-[#f44336]">
<h5 className="text-[#f44336] font-medium mb-2">Root Chakra (Muladhara)</h5>
<p className="text-white/70 text-sm">
<span className="block mb-1"><strong>Location:</strong> Base of spine</span>
<span className="block mb-1"><strong>Color:</strong> Red</span>
<span className="block mb-1"><strong>Element:</strong> Earth</span>
<span className="block mb-1"><strong>Function:</strong> Survival, grounding, stability, and security</span>
<span className="block"><strong>When balanced:</strong> Secure, stable, and confident in meeting basic needs</span>
</p>
</div>
</div>
</div>
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-3">Benefits of Chakra Meditation</h4>
<div className="grid grid-cols-1 gap-4">
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">Physical Benefits</h5>
<p className="text-white/70 text-sm">
Regular chakra meditation can help reduce stress, lower blood pressure, improve sleep quality, boost immune function, and increase energy levels. Each chakra is associated with specific organs and bodily functions, so balancing them can address various physical ailments.
</p>
</div>
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">Emotional Benefits</h5>
<p className="text-white/70 text-sm">
Chakra meditation helps process and release stored emotions, reduce anxiety and depression, increase emotional resilience, and cultivate more positive emotional states like joy, peace, and contentment.
</p>
</div>
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">Spiritual Benefits</h5>
<p className="text-white/70 text-sm">
This practice deepens your spiritual connection, enhances intuition and inner guidance, expands consciousness, and facilitates spiritual awakening and personal transformation.
</p>
</div>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<div className="bg-black/20 rounded-xl p-4">
<img
src="https://readdy.ai/api/search-image?query=Ancient%20chakra%20diagram%20with%20Sanskrit%20symbols%20and%20lotus%20flowers%2C%20mystical%20spiritual%20illustration%2C%20sacred%20geometry%20patterns%2C%20centered%20composition%20on%20aged%20parchment%20background%2C%20professional%20historical%20illustration&width=300&height=200&seq=100&orientation=landscape"
alt="Ancient Chakra Diagram"
className="w-full h-40 object-cover rounded-lg mb-4"
/>
<h5 className="text-[#00ffcc] font-medium mb-2">Ancient Origins</h5>
<p className="text-white/70 text-sm">
The concept of chakras originated in India between 1500 and 500 BCE in the oldest text called the Vedas. The chakra system as we know it today was developed in the early traditions of Hinduism and later adopted by Buddhism and other spiritual practices.
</p>
</div>
<div className="bg-black/20 rounded-xl p-4">
<img
src="https://readdy.ai/api/search-image?query=Modern%20scientific%20visualization%20of%20human%20energy%20field%20and%20chakras%2C%20digital%20art%20with%20brain%20wave%20patterns%20and%20nervous%20system%20overlay%2C%20centered%20composition%20on%20dark%20background%2C%20professional%20medical%20illustration%20with%20technological%20elements&width=300&height=200&seq=101&orientation=landscape"
alt="Modern Science Visualization"
className="w-full h-40 object-cover rounded-lg mb-4"
/>
<h5 className="text-[#00ffcc] font-medium mb-2">Modern Science</h5>
<p className="text-white/70 text-sm">
While traditional chakra systems are rooted in ancient wisdom, modern research in fields like neuroscience and psychoneuroimmunology is beginning to explore the connections between these energy centers and the body's physiological systems, including the endocrine system and nervous system.
</p>
</div>
</div>
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-3">How to Use Chakra Meditation</h4>
<div className="space-y-3">
<div className="flex items-start space-x-3">
<i className="fas fa-om text-[#00ffcc] mt-1"></i>
<p className="text-white/80">Choose a specific chakra to focus on based on your current needs</p>
</div>
<div className="flex items-start space-x-3">
<i className="fas fa-clock text-[#00ffcc] mt-1"></i>
<p className="text-white/80">Listen for 15-30 minutes during meditation or relaxation</p>
</div>
<div className="flex items-start space-x-3">
<i className="fas fa-heart text-[#00ffcc] mt-1"></i>
<p className="text-white/80">Visualize the corresponding color and location of the chakra</p>
</div>
<div className="flex items-start space-x-3">
<i className="fas fa-sync text-[#00ffcc] mt-1"></i>
<p className="text-white/80">Practice regularly for optimal benefits and chakra balancing</p>
</div>
</div>
</div>
<div className="mt-6 pt-6 border-t border-white/10">
<p className="text-white/60 text-sm italic">
Note: Chakra meditation is intended for spiritual growth and relaxation purposes. It is not a substitute for professional medical treatment. Regular practice can help you develop greater awareness of your energy centers and bring them into balance, supporting overall well-being and personal transformation.
</p>
</div>
</div>
</div>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
{filteredTracks.length > 0 ? (
<>
{filteredTracks.map(track => (
<div key={track.id} className="bg-[#2a3844] p-4 rounded-xl hover:bg-[#2a3844]/80 transition-colors">
<div className="flex items-center gap-4">
<div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
<img
src={track.image}
alt={track.name}
className="w-full h-full object-cover"
/>
</div>
<div className="flex-1">
<h4 className="text-white font-medium">{track.name}</h4>
<p className="text-white/60 text-xs">{track.duration}</p>
<p className="text-white/40 text-xs mt-1">{track.purpose}</p>
</div>
<div className="flex flex-col items-end space-y-2">
<button
onClick={() => handlePlayTrack(track)}
className="bg-[#00ffcc] text-[#1a2634] px-4 py-2 rounded-lg text-sm font-medium !rounded-button"
>
<i className="fas fa-play mr-2"></i>
Play
</button>
<button
onClick={() => handleSaveTrack(track.id)}
className={`text-sm !rounded-button ${
savedTracks.includes(track.id) ? 'text-[#00ffcc]' : 'text-white/60 hover:text-[#00ffcc]'
}`}
>
<i className={`${savedTracks.includes(track.id) ? 'fas' : 'far'} fa-heart mr-1`}></i>
Save
</button>
</div>
</div>
</div>
))}
</>
) : (
<div className="md:col-span-2 lg:col-span-3 bg-[#2a3844] p-6 rounded-xl text-center">
<i className="fas fa-search text-4xl text-white/30 mb-3"></i>
<p className="text-white/60">No chakra meditation tracks found matching your filters.</p>
<button
onClick={() => {
setSelectedDuration('all');
setSelectedChakra('all');
setSearchQuery('');
}}
className="mt-4 bg-[#00ffcc] text-[#1a2634] px-4 py-2 rounded-lg text-sm font-medium !rounded-button"
>
Clear Filters
</button>
</div>
)}
</div>
</div>
</div>
</div>
{/* Tab Bar */}
<div className="fixed bottom-0 left-0 right-0 bg-[#1a2634] border-t border-[#2a3844] px-4 py-2 z-40">
        <div className="flex justify-around items-center">
          <Link href="/" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-home text-xl mb-1"></i>
            <span className="text-xs font-bold">Home</span>
          </Link>
          <Link href="/dashboard" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-chart-bar text-xl mb-1"></i>
            <span className="text-xs font-bold">Dashboard</span>
          </Link>
          <a href="#" className="flex flex-col items-center py-2 text-amber-300 hover:text-amber-300/60 transition-colors duration-200 no-underline">
            <i className="fas fa-crown text-xl mb-1 drop-shadow-[0_0_3px_rgba(251,191,36,0.7)]"></i>
            <span className="text-xs drop-shadow-[0_0_3px_rgba(251,191,36,0.7)]">Premium</span>
          </a>
          <Link href="/journey" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-route text-xl mb-1"></i>
            <span className="text-xs font-bold">Journey</span>
          </Link>
          <a href="#" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-users text-xl mb-1"></i>
            <span className="text-xs font-bold">Community</span>
          </a>
        </div>
      </div>
{/* Audio Element */}
<audio
ref={audioRef}
src={currentTrack?.audioUrl}
onTimeUpdate={() => {
if (audioRef.current) {
setCurrentTime(audioRef.current.currentTime);
if ('mediaSession' in navigator) {
navigator.mediaSession.setPositionState({
duration: audioRef.current.duration,
playbackRate: audioRef.current.playbackRate,
position: audioRef.current.currentTime
});
}
}
}}
onEnded={() => {
setIsPlaying(false);
if (isLooping && audioRef.current) {
audioRef.current.currentTime = 0;
audioRef.current.play();
setIsPlaying(true);
}
}}
loop={isLooping}
/>
{/* Audio Player Modal */}
{showPlayer && currentTrack && (
<div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center">
<div className="w-full max-w-md p-6 relative">
{/* Close Button */}
<button
onClick={() => {
setShowPlayer(false);
setIsPlaying(false);
}}
className="absolute top-2 right-2 text-white/60 hover:text-white cursor-pointer !rounded-button"
>
<i className="fas fa-times text-xl"></i>
</button>
{/* Track Image */}
<div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-8">
<img
src={currentTrack.image}
alt={currentTrack.name}
className="w-full h-full object-cover"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
</div>
{/* Track Info */}
<div className="text-center mb-8">
<h3 className="text-white text-xl font-medium mb-2">{currentTrack.name}</h3>
<p className="text-white/60 text-sm">{currentTrack.purpose}</p>
</div>
{/* Progress Bar */}
<div className="mb-6">
<div className="h-1 bg-white/20 rounded-full overflow-hidden">
<div
className="h-full bg-[#00ffcc]"
style={{width: `${(currentTime/duration) * 100}%`}}
></div>
</div>
<div className="flex justify-between mt-2 text-sm text-white/60">
<span>{Math.floor(currentTime/60)}:{String(Math.floor(currentTime%60)).padStart(2, '0')}</span>
<span>{Math.floor(duration/60)}:{String(Math.floor(duration%60)).padStart(2, '0')}</span>
</div>
</div>
{/* Controls */}
<div className="flex items-center justify-center space-x-8 mb-8">
<button
onClick={() => setIsLooping(!isLooping)}
className={`text-2xl ${isLooping ? 'text-[#00ffcc]' : 'text-white/60'} hover:text-[#00ffcc] cursor-pointer !rounded-button`}
>
<i className="fas fa-redo-alt"></i>
</button>
<button
onClick={() => setIsPlaying(!isPlaying)}
className="w-16 h-16 rounded-full bg-[#00ffcc] flex items-center justify-center text-[#1a2634] text-2xl hover:bg-[#00ffcc]/80 cursor-pointer !rounded-button"
>
<i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'}`}></i>
</button>
<button
onClick={() => setIsFavorite(!isFavorite)}
className={`text-2xl ${isFavorite ? 'text-[#00ffcc]' : 'text-white/60'} hover:text-[#00ffcc] cursor-pointer !rounded-button`}
>
<i className={`${isFavorite ? 'fas' : 'far'} fa-heart`}></i>
</button>
</div>
{/* Volume Control */}
<div className="flex items-center space-x-4 mb-6">
<i className="fas fa-volume-down text-white/60"></i>
<input
type="range"
min="0"
max="100"
value={volume}
onChange={(e) => setVolume(Number(e.target.value))}
className="flex-1 h-1 bg-white/20 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#00ffcc]"
/>
<i className="fas fa-volume-up text-white/60"></i>
</div>
{/* Timer Setting */}
<div className="flex justify-center space-x-4">
{[15, 20, 30, 45].map((minutes) => (
<button
key={minutes}
onClick={() => setTimer(minutes)}
className={`px-3 py-1 rounded-full text-sm ${
timer === minutes
? 'bg-[#00ffcc] text-[#1a2634]'
: 'bg-white/10 text-white/60'
} hover:bg-[#00ffcc] hover:text-[#1a2634] cursor-pointer !rounded-button`}
>
{minutes}m
</button>
))}
</div>
{/* Additional Controls */}
<div className="flex justify-center space-x-6 mt-8">
<button
onClick={() => {
const shareDialog = document.getElementById('shareDialog');
if (shareDialog) shareDialog.classList.remove('hidden');
}}
className="flex flex-col items-center text-white/60 hover:text-[#00ffcc] cursor-pointer !rounded-button"
>
<i className="fas fa-share-alt text-xl"></i>
<span className="text-xs mt-1">Share</span>
</button>
<button
onClick={() => {
const downloadDialog = document.getElementById('downloadDialog');
if (downloadDialog) downloadDialog.classList.remove('hidden');
}}
className="flex flex-col items-center text-white/60 hover:text-[#00ffcc] cursor-pointer !rounded-button">
<i className="fas fa-download text-xl"></i>
<span className="text-xs mt-1">Download</span>
</button>
<button
onClick={() => {
const detailsDialog = document.getElementById('detailsDialog');
if (detailsDialog) detailsDialog.classList.remove('hidden');
}}
className="flex flex-col items-center text-white/60 hover:text-[#00ffcc] cursor-pointer !rounded-button">
<i className="fas fa-info-circle text-xl"></i>
<span className="text-xs mt-1">Details</span>
</button>
</div>
{/* Details Dialog */}
<div id="detailsDialog" className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] hidden">
<div className="absolute bottom-0 w-full bg-[#2a3844] rounded-t-2xl p-6 max-h-[90vh] overflow-y-auto">
<div className="flex justify-between items-center mb-6">
<h3 className="text-white text-lg font-medium">Track Details</h3>
<button
onClick={() => {
const detailsDialog = document.getElementById('detailsDialog');
if (detailsDialog) detailsDialog.classList.add('hidden');
}}
className="text-white/60 hover:text-white !rounded-button"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
<div className="space-y-6">
<div>
<h4 className="text-[#00ffcc] text-sm font-medium mb-2">Description</h4>
<p className="text-white/80 text-sm leading-relaxed">
This chakra meditation uses specific frequencies and sounds to activate and balance the {currentTrack.name.split(' ')[0]} Chakra. The carefully crafted sound bath combines singing bowls, gentle ambient tones, and binaural beats to create a deeply immersive healing experience.
</p>
</div>
<div>
<h4 className="text-[#00ffcc] text-sm font-medium mb-2">Healing Benefits</h4>
<ul className="text-white/80 text-sm space-y-2">
<li className="flex items-start">
<i className="fas fa-check-circle text-[#00ffcc] mt-1 mr-2"></i>
<span>Activates and balances the {currentTrack.name.split(' ')[0]} Chakra energy center</span>
</li>
<li className="flex items-start">
<i className="fas fa-check-circle text-[#00ffcc] mt-1 mr-2"></i>
<span>Releases energy blockages and promotes free energy flow</span>
</li>
<li className="flex items-start">
<i className="fas fa-check-circle text-[#00ffcc] mt-1 mr-2"></i>
<span>Enhances the specific qualities associated with this chakra</span>
</li>
<li className="flex items-start">
<i className="fas fa-check-circle text-[#00ffcc] mt-1 mr-2"></i>
<span>Creates deep relaxation and supports meditation practice</span>
</li>
</ul>
</div>
<div>
<h4 className="text-[#00ffcc] text-sm font-medium mb-2">Instruments Used</h4>
<div className="grid grid-cols-2 gap-4">
<div className="bg-black/20 rounded-lg p-3">
<i className="fas fa-bell text-[#00ffcc] mb-2"></i>
<p className="text-white/80 text-sm">Crystal Singing Bowls</p>
</div>
<div className="bg-black/20 rounded-lg p-3">
<i className="fas fa-drum text-[#00ffcc] mb-2"></i>
<p className="text-white/80 text-sm">Tibetan Bowls</p>
</div>
<div className="bg-black/20 rounded-lg p-3">
<i className="fas fa-circle text-[#00ffcc] mb-2"></i>
<p className="text-white/80 text-sm">Gongs</p>
</div>
<div className="bg-black/20 rounded-lg p-3">
<i className="fas fa-wave-square text-[#00ffcc] mb-2"></i>
<p className="text-white/80 text-sm">Binaural Beats</p>
</div>
</div>
</div>
<div>
<h4 className="text-[#00ffcc] text-sm font-medium mb-2">Listening Instructions</h4>
<div className="space-y-3 text-white/80 text-sm">
<p className="flex items-start">
<i className="fas fa-headphones text-[#00ffcc] mt-1 mr-2"></i>
<span>Use high-quality headphones for optimal experience</span>
</p>
<p className="flex items-start">
<i className="fas fa-couch text-[#00ffcc] mt-1 mr-2"></i>
<span>Find a quiet, comfortable space where you won't be disturbed</span>
</p>
<p className="flex items-start">
<i className="fas fa-moon text-[#00ffcc] mt-1 mr-2"></i>
<span>Visualize the color associated with this chakra during meditation</span>
</p>
<p className="flex items-start">
<i className="fas fa-bed text-[#00ffcc] mt-1 mr-2"></i>
<span>Focus your attention on the physical location of this chakra</span>
</p>
</div>
</div>
<div>
<h4 className="text-[#00ffcc] text-sm font-medium mb-2">User Reviews</h4>
<div className="space-y-4">
<div className="flex items-start space-x-3">
<div className="text-[#00ffcc]">
<i className="fas fa-star"></i>
<i className="fas fa-star"></i>
<i className="fas fa-star"></i>
<i className="fas fa-star"></i>
<i className="fas fa-star"></i>
</div>
<div className="flex-1">
<p className="text-white/80 text-sm">I felt a deep sense of balance and harmony after using this meditation. The sounds are incredibly soothing.</p>
<p className="text-white/40 text-xs mt-1">Emily K. • 3 days ago</p>
</div>
</div>
<div className="flex items-start space-x-3">
<div className="text-[#00ffcc]">
<i className="fas fa-star"></i>
<i className="fas fa-star"></i>
<i className="fas fa-star"></i>
<i className="fas fa-star"></i>
<i className="fas fa-star"></i>
</div>
<div className="flex-1">
<p className="text-white/80 text-sm">This has become an essential part of my daily meditation practice. I can really feel the energy shifting.</p>
<p className="text-white/40 text-xs mt-1">David L. • 1 week ago</p>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
{/* Download Dialog */}
<div id="downloadDialog" className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] hidden">
<div className="absolute bottom-0 w-full bg-[#2a3844] rounded-t-2xl p-6">
<div className="flex justify-between items-center mb-6">
<h3 className="text-white text-lg font-medium">Download Track</h3>
<button
onClick={() => {
const downloadDialog = document.getElementById('downloadDialog');
if (downloadDialog) downloadDialog.classList.add('hidden');
}}
className="text-white/60 hover:text-white !rounded-button"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
<div className="space-y-6">
<div className="space-y-4">
<div className="flex items-center justify-between bg-black/20 p-4 rounded-lg">
<div className="flex items-center">
<i className="fas fa-crown text-[#00ffcc] text-xl mr-3"></i>
<div>
<h4 className="text-white font-medium">High Quality</h4>
<p className="text-white/60 text-sm">320kbps • 45MB</p>
</div>
</div>
<input type="radio" name="quality" className="w-5 h-5 accent-[#00ffcc]" checked />
</div>
<div className="flex items-center justify-between bg-black/20 p-4 rounded-lg">
<div className="flex items-center">
<i className="fas fa-signal text-white/60 text-xl mr-3"></i>
<div>
<h4 className="text-white font-medium">Standard Quality</h4>
<p className="text-white/60 text-sm">128kbps • 18MB</p>
</div>
</div>
<input type="radio" name="quality" className="w-5 h-5 accent-[#00ffcc]" />
</div>
</div>
<div className="bg-black/20 p-4 rounded-lg">
<div className="flex justify-between text-white/60 text-sm mb-2">
<span>Estimated download time</span>
<span>~2 minutes</span>
</div>
<div className="flex justify-between text-white/60 text-sm">
<span>Available storage</span>
<span>2.4 GB</span>
</div>
</div>
<div id="downloadProgress" className="hidden">
<div className="h-2 bg-white/20 rounded-full overflow-hidden mb-2">
<div id="progressBar" className="h-full bg-[#00ffcc] w-0 transition-all duration-300"></div>
</div>
<div className="flex justify-between text-white/60 text-sm">
<span id="progressText">0%</span>
<span id="downloadSpeed">0 MB/s</span>
</div>
</div>
<div className="flex space-x-4">
<button
onClick={() => {
const downloadDialog = document.getElementById('downloadDialog');
const downloadProgress = document.getElementById('downloadProgress');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const downloadSpeed = document.getElementById('downloadSpeed');
if (downloadProgress) downloadProgress.classList.remove('hidden');
let progress = 0;
const interval = setInterval(() => {
progress += 1;
if (progressBar) progressBar.style.width = `${progress}%`;
if (progressText) progressText.textContent = `${progress}%`;
if (downloadSpeed) downloadSpeed.textContent = `${(Math.random() * 2 + 1).toFixed(1)} MB/s`;
if (progress >= 100) {
clearInterval(interval);
if (downloadDialog) downloadDialog.classList.add('hidden');
alert('Download completed successfully!');
}
}, 50);
}}
className="flex-1 bg-[#00ffcc] text-[#1a2634] py-3 rounded-lg font-medium !rounded-button"
>
Download Now
</button>
<button
onClick={() => {
const downloadDialog = document.getElementById('downloadDialog');
if (downloadDialog) downloadDialog.classList.add('hidden');
}}
className="flex-1 bg-white/10 text-white py-3 rounded-lg font-medium hover:bg-white/20 !rounded-button"
>
Cancel
</button>
</div>
</div>
</div>
</div>
{/* Share Dialog */}
<div id="shareDialog" className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] hidden">
<div className="absolute bottom-0 w-full bg-[#2a3844] rounded-t-2xl p-6">
<div className="flex justify-between items-center mb-6">
<h3 className="text-white text-lg font-medium">Share Meditation</h3>
<button
onClick={() => {
const shareDialog = document.getElementById('shareDialog');
if (shareDialog) shareDialog.classList.add('hidden');
}}
className="text-white/60 hover:text-white !rounded-button"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
<div className="grid grid-cols-4 gap-6">
<button className="flex flex-col items-center text-white/80 hover:text-[#00ffcc] !rounded-button">
<div className="w-12 h-12 rounded-full bg-[#1877f2] flex items-center justify-center mb-2">
<i className="fab fa-facebook-f text-xl"></i>
</div>
<span className="text-xs">Facebook</span>
</button>
<button className="flex flex-col items-center text-white/80 hover:text-[#00ffcc] !rounded-button">
<div className="w-12 h-12 rounded-full bg-[#1da1f2] flex items-center justify-center mb-2">
<i className="fab fa-twitter text-xl"></i>
</div>
<span className="text-xs">Twitter</span>
</button>
<button className="flex flex-col items-center text-white/80 hover:text-[#00ffcc] !rounded-button">
<div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] flex items-center justify-center mb-2">
<i className="fab fa-instagram text-xl"></i>
</div>
<span className="text-xs">Instagram</span>
</button>
<button className="flex flex-col items-center text-white/80 hover:text-[#00ffcc] !rounded-button">
<div className="w-12 h-12 rounded-full bg-[#25d366] flex items-center justify-center mb-2">
<i className="fab fa-whatsapp text-xl"></i>
</div>
<span className="text-xs">WhatsApp</span>
</button>
<button className="flex flex-col items-center text-white/80 hover:text-[#00ffcc] !rounded-button">
<div className="w-12 h-12 rounded-full bg-[#0088cc] flex items-center justify-center mb-2">
<i className="fab fa-telegram-plane text-xl"></i>
</div>
<span className="text-xs">Telegram</span>
</button>
<button className="flex flex-col items-center text-white/80 hover:text-[#00ffcc] !rounded-button">
<div className="w-12 h-12 rounded-full bg-[#ea4335] flex items-center justify-center mb-2">
<i className="fas fa-envelope text-xl"></i>
</div>
<span className="text-xs">Email</span>
</button>
<button
onClick={() => {
navigator.clipboard.writeText(window.location.href);
const shareDialog = document.getElementById('shareDialog');
if (shareDialog) shareDialog.classList.add('hidden');
}}
className="flex flex-col items-center text-white/80 hover:text-[#00ffcc] !rounded-button"
>
<div className="w-12 h-12 rounded-full bg-[#2a3844] border-2 border-white/20 flex items-center justify-center mb-2">
<i className="fas fa-link text-xl"></i>
</div>
<span className="text-xs">Copy Link</span>
</button>
</div>
</div>
</div>
</div>
</div>
)}
<style jsx>{`
.hide-scrollbar::-webkit-scrollbar {
display: none;
}
.hide-scrollbar {
-ms-overflow-style: none;
scrollbar-width: none;
}
`}</style>
{/* Toast Notification */}
{showToast && (
<div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-[#2a3844] text-white px-4 py-2 rounded-lg shadow-lg z-50 flex items-center">
<i className="fas fa-check-circle text-[#00ffcc] mr-2"></i>
{toastMessage}
</div>
)}
</div>
);
};
export default App;
