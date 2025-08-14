
"use client";

// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useEffect } from 'react';
const App: React.FC = () => {
const [selectedDuration, setSelectedDuration] = useState<string>('all');
const [selectedFrequency, setSelectedFrequency] = useState<string>('all');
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
artist: 'Sound Bath Sessions',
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
// Sound Bath Sessions tracks data
const soundBathTracks = [
{
id: 'planet-1',
name: 'Surya (Sun) Frequency',
frequency: '432 Hz',
duration: '30 min',
purpose: 'Confidence, vitality & leadership',
image: 'https://readdy.ai/api/search-image?query=Mystical%20glowing%20golden%20sun%20orb%20emitting%20powerful%20rays%20of%20light%2C%20cosmic%20energy%20visualization%2C%20sacred%20geometry%20patterns%2C%20ethereal%20atmosphere%2C%20centered%20composition%2C%20professional%20photography%2C%20dark%20space%20background%20with%20golden%20light%2C%20spiritual%20meditation%20setting&width=120&height=120&seq=90&orientation=squarish'
},
{
id: 'planet-2',
name: 'Chandra (Moon) Frequency',
frequency: '210.42 Hz',
duration: '30 min',
purpose: 'Emotional balance & intuition',
image: 'https://readdy.ai/api/search-image?query=Luminous%20silver%20moon%20orb%20with%20gentle%20ethereal%20glow%2C%20cosmic%20energy%20visualization%2C%20sacred%20geometry%20patterns%2C%20peaceful%20atmosphere%2C%20centered%20composition%2C%20professional%20photography%2C%20dark%20space%20background%20with%20silver%20light%2C%20spiritual%20meditation%20setting&width=120&height=120&seq=91&orientation=squarish'
},
{
id: 'planet-3',
name: 'Mangala (Mars) Frequency',
frequency: '144.72 Hz',
duration: '30 min',
purpose: 'Courage & dynamic energy',
image: 'https://readdy.ai/api/search-image?query=Powerful%20red%20planet%20orb%20radiating%20fierce%20energy%2C%20cosmic%20visualization%2C%20sacred%20geometry%20patterns%2C%20intense%20atmosphere%2C%20centered%20composition%2C%20professional%20photography%2C%20dark%20space%20background%20with%20red%20light%2C%20spiritual%20meditation%20setting&width=120&height=120&seq=92&orientation=squarish'
},
{
id: 'planet-4',
name: 'Budha (Mercury) Frequency',
frequency: '141.27 Hz',
duration: '30 min',
purpose: 'Intelligence & communication',
image: 'https://readdy.ai/api/search-image?query=Mercury%20planet%20orb%20with%20swirling%20emerald%20energy%20patterns%2C%20cosmic%20visualization%2C%20sacred%20geometry%2C%20intellectual%20atmosphere%2C%20centered%20composition%2C%20professional%20photography%2C%20dark%20space%20background%20with%20green%20light%2C%20spiritual%20meditation%20setting&width=120&height=120&seq=93&orientation=squarish'
},
{
id: 'planet-5',
name: 'Guru or Brihaspati (Jupiter) Frequency',
frequency: '183.58 Hz',
duration: '30 min',
purpose: 'Wisdom & abundance',
image: 'https://readdy.ai/api/search-image?query=Realistic%20Jupiter%20planet%20with%20detailed%20bands%20and%20great%20red%20spot%2C%20glowing%20aura%2C%20majestic%20gas%20giant%20with%20swirling%20storms%2C%20professional%20space%20photography%2C%20centered%20composition%20on%20dark%20space%20background%2C%20high%20detail%20astronomical%20visualization%2C%20ethereal%20cosmic%20energy&width=120&height=120&seq=94&orientation=squarish'
},
{
id: 'planet-6',
name: 'Shukra (Venus) Frequency',
frequency: '221.23 Hz',
duration: '30 min',
purpose: 'Love & harmony',
image: 'https://readdy.ai/api/search-image?query=Beautiful%20white%20planet%20orb%20emanating%20loving%20energy%2C%20cosmic%20visualization%2C%20sacred%20geometry%20patterns%2C%20harmonious%20atmosphere%2C%20centered%20composition%2C%20professional%20photography%2C%20dark%20space%20background%20with%20white%20light%2C%20spiritual%20meditation%20setting&width=120&height=120&seq=95&orientation=squarish'
},
{
id: 'planet-7',
name: 'Shani (Saturn) Frequency',
frequency: '147.85 Hz',
duration: '30 min',
purpose: 'Discipline & transformation',
image: 'https://readdy.ai/api/search-image?query=Realistic%20Saturn%20planet%20with%20detailed%20rings%20and%20storms%2C%20deep%20indigo%20and%20purple%20hues%2C%20mystical%20cosmic%20energy%20aura%2C%20professional%20space%20photography%2C%20centered%20composition%20on%20dark%20space%20background%2C%20high%20detail%20astronomical%20visualization%2C%20ethereal%20spiritual%20energy&width=120&height=120&seq=96&orientation=squarish'
},
{
id: 'planet-8',
name: 'Rahu Frequency',
frequency: '187.61 Hz',
duration: '30 min',
purpose: 'Spiritual evolution',
image: 'https://readdy.ai/api/search-image?query=Mystical%20purple%20planet%20orb%20with%20evolutionary%20energy%2C%20cosmic%20visualization%2C%20sacred%20geometry%20patterns%2C%20spiritual%20atmosphere%2C%20centered%20composition%2C%20professional%20photography%2C%20dark%20space%20background%20with%20purple%20light%2C%20spiritual%20meditation%20setting&width=120&height=120&seq=97&orientation=squarish'
},
{
id: 'planet-9',
name: 'Ketu Frequency',
frequency: '192.83 Hz',
duration: '30 min',
purpose: 'Liberation & enlightenment',
image: 'https://readdy.ai/api/search-image?query=Ethereal%20orange%20planet%20orb%20radiating%20enlightened%20energy%2C%20cosmic%20visualization%2C%20sacred%20geometry%20patterns%2C%20transcendent%20atmosphere%2C%20centered%20composition%2C%20professional%20photography%2C%20dark%20space%20background%20with%20orange%20light%2C%20spiritual%20meditation%20setting&width=120&height=120&seq=98&orientation=squarish'
}
];
// Filter tracks based on duration, frequency, and search query
const filteredTracks = soundBathTracks.filter(track => {
// Duration filter
if (selectedDuration !== 'all') {
const trackDuration = parseInt(track.duration);
const durationFilter = parseInt(selectedDuration);
if (trackDuration !== durationFilter) return false;
}
// Frequency filter
if (selectedFrequency !== 'all' && !track.frequency.includes(selectedFrequency)) {
return false;
}
// Search query filter
if (searchQuery && !track.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
!track.purpose.toLowerCase().includes(searchQuery.toLowerCase()) &&
!track.frequency.toLowerCase().includes(searchQuery.toLowerCase())) {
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
<div className="flex justify-between items-center px-4 py-3">
<div className="flex items-center">
<a
href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/cd389063-1b07-45a6-9809-2420da51064e"
data-readdy="true"
className="text-white mr-3 cursor-pointer"
>
<i className="fas fa-arrow-left text-xl"></i>
</a>
<div className="text-lg font-semibold text-white">Planetary Healing</div>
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
{/* Main Content */}
<div className="pt-16 pb-20 px-4">
{/* Filter Section */}
<div className="mb-6">
<div className="flex overflow-x-auto hide-scrollbar py-2 space-x-3">
<div className="flex-shrink-0">
<h3 className="text-white/60 text-sm mb-2">Duration</h3>
<div className="flex space-x-2">
<button
onClick={() => setSelectedDuration('all')}
className={`px-3 py-2 ${selectedDuration === 'all' ? 'bg-[#00ffcc] text-[#1a2634]' : 'bg-[#2a3844] text-white'} rounded-full text-sm whitespace-nowrap !rounded-button`}
>
All
</button>
{['15', '30', '45'].map(duration => (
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
<div className="flex-shrink-0 pl-2">
<h3 className="text-white/60 text-sm mb-2">Frequency</h3>
<div className="flex space-x-2">
<button
onClick={() => setSelectedFrequency('all')}
className={`px-3 py-2 ${selectedFrequency === 'all' ? 'bg-[#00ffcc] text-[#1a2634]' : 'bg-[#2a3844] text-white'} rounded-full text-sm whitespace-nowrap !rounded-button`}
>
All
</button>
{['396 Hz', '432 Hz', '528 Hz', '639 Hz'].map(freq => (
<button
key={freq}
onClick={() => setSelectedFrequency(freq)}
className={`px-3 py-2 ${selectedFrequency === freq ? 'bg-[#00ffcc] text-[#1a2634]' : 'bg-[#2a3844] text-white'} rounded-full text-sm whitespace-nowrap !rounded-button`}
>
{freq}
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
placeholder="Search sound bath tracks..."
value={searchQuery}
onChange={(e) => setSearchQuery(e.target.value)}
className="w-full bg-[#2a3844] text-white placeholder-white/50 rounded-xl py-3 px-4 pr-10 border-none focus:ring-2 focus:ring-[#00ffcc]"
/>
<i className="fas fa-search absolute right-4 top-1/2 -translate-y-1/2 text-white/50"></i>
</div>
{/* Featured Track */}
<div className="mb-8">
<div className="relative h-48 rounded-xl overflow-hidden">
<img
src="https://readdy.ai/api/search-image?query=Cosmic%20mandala%20with%20nine%20planets%20aligned%20in%20sacred%20geometry%20pattern%2C%20mystical%20space%20background%20with%20constellation%2C%20ethereal%20cosmic%20energy%20visualization%2C%20powerful%20spiritual%20healing%20atmosphere%2C%20centered%20composition%2C%20professional%20space%20photography%2C%20dark%20universe%20background%20with%20glowing%20planetary%20orbs&width=375&height=192&seq=99&orientation=landscape"
alt="Featured Planetary Healing"
className="w-full h-full object-cover"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4">
<span className="text-xs bg-[#00ffcc]/20 text-[#00ffcc] px-2 py-1 rounded-full inline-block mb-2 w-fit">Featured</span>
<h2 className="text-white text-xl font-medium mb-1">Planetary Healing</h2>
<p className="text-white/80 text-sm">Nine Planetary Frequencies • Cosmic Energy Alignment</p>
</div>
<button
onClick={() => handlePlayTrack(soundBathTracks[0])}
className="absolute right-4 bottom-4 w-12 h-12 rounded-full bg-[#00ffcc] flex items-center justify-center text-[#1a2634] shadow-lg !rounded-button"
>
<i className="fas fa-play text-lg"></i>
</button>
</div>
</div>
{/* Tracks List */}
<div className="mb-6">
<div className="flex justify-between items-center mb-4">
<h3 className="text-white font-medium text-lg">Planetary Frequencies</h3>
<button
onClick={() => {
const planetaryInfoDialog = document.getElementById('planetaryInfoDialog');
if (planetaryInfoDialog) planetaryInfoDialog.classList.remove('hidden');
}}
className="text-white/60 hover:text-[#00ffcc] transition-colors !rounded-button"
>
<i className="fas fa-info-circle text-xl"></i>
</button>
{/* Planetary Frequencies Info Dialog */}
<div id="planetaryInfoDialog" className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[70] hidden">
<div className="absolute inset-4 bg-[#2a3844] rounded-2xl p-6 overflow-y-auto">
<div className="flex justify-between items-center mb-6">
<h3 className="text-white text-xl font-medium">Understanding Planetary Frequencies</h3>
<button
onClick={() => {
const planetaryInfoDialog = document.getElementById('planetaryInfoDialog');
if (planetaryInfoDialog) planetaryInfoDialog.classList.add('hidden');
}}
className="text-white/60 hover:text-white !rounded-button"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
<div className="space-y-8">
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-3">What are Planetary Frequencies?</h4>
<p className="text-white/80 leading-relaxed">
In Vedic tradition, planetary frequencies are sacred vibrations that influence our karma, emotions, relationships, mindset, and destiny. Each celestial body emits unique electromagnetic frequencies that deeply impact our physical, mental, and spiritual well-being. When these planetary energies become imbalanced or blocked, it can manifest as various life challenges—such as fear, confusion, aggression, or lack of focus.
</p>
</div>
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-3">⚖️ How It Balances Life and Solves Problems</h4>
<div className="grid grid-cols-1 gap-4">
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">🌟 Personal Growth & Development</h5>
<ul className="text-white/70 text-sm space-y-2">
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Enhances self-awareness and emotional intelligence</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Develops stronger willpower and decision-making abilities</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Improves focus and mental clarity</span>
</li>
</ul>
</div>
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">💫 Relationship Harmony</h5>
<ul className="text-white/70 text-sm space-y-2">
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Resolves communication blocks and misunderstandings</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Heals family dynamics and ancestral patterns</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Strengthens romantic and platonic bonds</span>
</li>
</ul>
</div>
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">🎯 Career & Life Purpose</h5>
<ul className="text-white/70 text-sm space-y-2">
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Aligns you with your true calling and life purpose</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Removes blocks to success and abundance</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Enhances leadership qualities and professional growth</span>
</li>
</ul>
</div>
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">🧘‍♀️ Health & Wellness</h5>
<ul className="text-white/70 text-sm space-y-2">
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Balances physical energy and vitality levels</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Supports better sleep and stress management</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Promotes overall mental and emotional well-being</span>
</li>
</ul>
</div>
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">🌈 Spiritual Evolution</h5>
<ul className="text-white/70 text-sm space-y-2">
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Deepens meditation and spiritual practices</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Awakens intuitive abilities and inner wisdom</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Facilitates higher states of consciousness</span>
</li>
</ul>
</div>
</div>
</div>
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-3">How Planetary Frequencies Support Growth?</h4>
<div className="grid grid-cols-1 gap-4">
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">Energy Alignment</h5>
<p className="text-white/70 text-sm">
Regular exposure to specific planetary frequencies helps realign your energy centers with cosmic vibrations, promoting harmony between your physical, emotional, and spiritual bodies.
</p>
</div>
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">Karmic Healing</h5>
<p className="text-white/70 text-sm">
Each frequency works to dissolve karmic blockages and patterns, supporting your soul's evolution and helping you navigate life's challenges with greater awareness and grace.
</p>
</div>
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">Spiritual Awakening</h5>
<p className="text-white/70 text-sm">
These sacred sounds activate dormant spiritual potential, enhance meditation practices, and facilitate deeper states of consciousness and self-realization.
</p>
</div>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<div className="bg-black/20 rounded-xl p-4">
<img
src="https://readdy.ai/api/search-image?query=Sacred%20geometry%20cosmic%20mandala%20with%20planetary%20symbols%20and%20orbits%2C%20mystical%20diagram%2C%20ethereal%20cosmic%20visualization%2C%20centered%20composition%20on%20dark%20background%20with%20subtle%20glow%2C%20professional%20illustration&width=300&height=200&seq=100&orientation=landscape"
alt="Planetary Frequencies Diagram"
className="w-full h-40 object-cover rounded-lg mb-4"
/>
<h5 className="text-[#00ffcc] font-medium mb-2">Ancient Origins</h5>
<p className="text-white/70 text-sm">
The concept of planetary frequencies dates back to ancient civilizations, including the Pythagoreans who developed the Music of the Spheres theory, connecting cosmic movement to musical harmony.
</p>
</div>
<div className="bg-black/20 rounded-xl p-4">
<img
src="https://readdy.ai/api/search-image?query=Modern%20scientific%20visualization%20of%20planetary%20electromagnetic%20fields%20and%20wave%20patterns%2C%20digital%20art%20with%20data%20visualization%20elements%2C%20cosmic%20energy%20flows%2C%20centered%20composition%20on%20dark%20background%2C%20professional%20technical%20illustration&width=300&height=200&seq=101&orientation=landscape"
alt="Modern Science Visualization"
className="w-full h-40 object-cover rounded-lg mb-4"
/>
<h5 className="text-[#00ffcc] font-medium mb-2">Modern Science</h5>
<p className="text-white/70 text-sm">
Contemporary research has revealed that planets emit electromagnetic frequencies that can be converted into sound waves, providing scientific backing to ancient wisdom.
</p>
</div>
</div>
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-3">Healing Benefits by Planet</h4>
<div className="grid grid-cols-2 gap-4 mb-4">
{[
['Sun (Surya)', '432 Hz', 'Enhances self-confidence, willpower, leadership abilities, and physical vitality. Helps overcome ego-related challenges and father-related issues.'],
['Moon (Chandra)', '210.42 Hz', 'Balances emotions, intuition, and nurturing qualities. Heals mother-related issues, emotional trauma, and promotes mental peace.'],
['Mars (Mangala)', '144.72 Hz', 'Strengthens courage, determination, and healthy assertiveness. Helps manage anger, impulsiveness, and physical energy.'],
['Mercury (Budha)', '141.27 Hz', 'Improves communication, intellectual clarity, and decision-making. Helps with learning difficulties and nervous system issues.'],
['Jupiter (Guru)', '183.58 Hz', 'Expands wisdom, abundance consciousness, and spiritual growth. Helps overcome limiting beliefs and financial blocks.'],
['Venus (Shukra)', '221.23 Hz', 'Enhances love, creativity, and relationships. Helps heal heart-related issues and artistic expression blocks.'],
['Saturn (Shani)', '147.85 Hz', 'Develops discipline, responsibility, and patience. Helps overcome fear, depression, and karmic lessons.'],
['Rahu', '187.61 Hz', 'Supports spiritual evolution, breaking free from illusions. Helps manage obsessive thoughts and desires.'],
['Ketu', '192.83 Hz', 'Facilitates moksha (liberation), spiritual insights, and letting go. Helps heal past-life trauma and attachments.']
].map(([planet, freq, benefit]) => (
<div key={planet} className="bg-black/20 p-4 rounded-lg">
<h6 className="text-[#00ffcc] text-sm font-medium">{planet}</h6>
<p className="text-white/60 text-xs mb-2">{freq}</p>
<p className="text-white/80 text-xs leading-relaxed">{benefit}</p>
</div>
))}
</div>
</div>
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-3">How to Use Planetary Frequencies</h4>
<div className="space-y-3">
<div className="flex items-start space-x-3">
<i className="fas fa-moon text-[#00ffcc] mt-1"></i>
<p className="text-white/80">Choose frequencies based on your current needs or the planetary day</p>
</div>
<div className="flex items-start space-x-3">
<i className="fas fa-clock text-[#00ffcc] mt-1"></i>
<p className="text-white/80">Listen for 15-45 minutes during meditation or relaxation</p>
</div>
<div className="flex items-start space-x-3">
<i className="fas fa-heart text-[#00ffcc] mt-1"></i>
<p className="text-white/80">Set clear intentions before each session</p>
</div>
<div className="flex items-start space-x-3">
<i className="fas fa-sync text-[#00ffcc] mt-1"></i>
<p className="text-white/80">Practice regularly for optimal benefits</p>
</div>
</div>
</div>
<div className="mt-6 pt-6 border-t border-white/10">
<p className="text-white/60 text-sm italic">
Note: Planetary frequencies are intended for meditation and relaxation purposes. They are not a substitute for professional medical treatment. Planetary Healing is not a quick fix—but a powerful tool for realigning your inner world with the vast intelligence of the cosmos. By regularly attuning yourself to these frequencies, you begin to live in harmony with universal energies, creating space for healing, transformation, and soul-aligned growth.
</p>
</div>
</div>
</div>
</div>
</div>
{filteredTracks.length > 0 ? (
<div className="space-y-4">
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
<p className="text-white/60 text-xs">{track.frequency} • {formatDuration(track.duration)}</p>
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
</div>
) : (
<div className="bg-[#2a3844] p-6 rounded-xl text-center">
<i className="fas fa-search text-4xl text-white/30 mb-3"></i>
<p className="text-white/60">No sound bath tracks found matching your filters.</p>
<button
onClick={() => {
setSelectedDuration('all');
setSelectedFrequency('all');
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
{/* Tab Bar */}
<div className="fixed bottom-0 w-full bg-[#1a2634]/80 backdrop-blur-sm border-t border-[#2a3844] px-2 py-2 grid grid-cols-5 z-40">
<a
href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/cd389063-1b07-45a6-9809-2420da51064e"
data-readdy="true"
className="flex flex-col items-center text-white hover:text-[#00ffcc] cursor-pointer"
>
<i className="fas fa-home text-xl"></i>
<span className="text-xs mt-1">Home</span>
</a>
<button className="flex flex-col items-center text-white hover:text-[#00ffcc] cursor-pointer">
<i className="fas fa-calendar-alt text-xl"></i>
<span className="text-xs mt-1">Journey</span>
</button>
<button className="flex flex-col items-center cursor-pointer">
<div className="w-12 h-12 rounded-full bg-[#00ffcc] flex items-center justify-center text-[#1a2634] -mt-5 shadow-lg hover:bg-[#00ffcc]/80 !rounded-button">
<i className="fas fa-plus text-xl"></i>
</div>
</button>
<button className="flex flex-col items-center text-white hover:text-[#00ffcc] cursor-pointer">
<i className="fas fa-users text-xl"></i>
<span className="text-xs mt-1">Community</span>
</button>
<button className="flex flex-col items-center text-[#00ffcc] cursor-pointer">
<i className="fas fa-music text-xl"></i>
<span className="text-xs mt-1">Sounds</span>
</button>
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
<p className="text-white/60 text-sm">{currentTrack.frequency} • {currentTrack.purpose}</p>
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
{[15, 30, 45, 60].map((minutes) => (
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
Experience a transformative journey with this carefully crafted sound bath session. This track combines multiple healing frequencies to create a deeply immersive and therapeutic sonic experience, designed to restore balance and harmony to your mind, body, and spirit.
</p>
</div>
<div>
<h4 className="text-[#00ffcc] text-sm font-medium mb-2">Healing Benefits</h4>
<ul className="text-white/80 text-sm space-y-2">
<li className="flex items-start">
<i className="fas fa-check-circle text-[#00ffcc] mt-1 mr-2"></i>
<span>Reduces stress and anxiety</span>
</li>
<li className="flex items-start">
<i className="fas fa-check-circle text-[#00ffcc] mt-1 mr-2"></i>
<span>Promotes deep relaxation and better sleep</span>
</li>
<li className="flex items-start">
<i className="fas fa-check-circle text-[#00ffcc] mt-1 mr-2"></i>
<span>Balances chakras and energy centers</span>
</li>
<li className="flex items-start">
<i className="fas fa-check-circle text-[#00ffcc] mt-1 mr-2"></i>
<span>Enhances meditation and mindfulness practice</span>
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
<i className="fas fa-water text-[#00ffcc] mb-2"></i>
<p className="text-white/80 text-sm">Ocean Drum</p>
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
<span>Dim the lights and create a peaceful environment</span>
</p>
<p className="flex items-start">
<i className="fas fa-bed text-[#00ffcc] mt-1 mr-2"></i>
<span>Lie down or sit comfortably with your spine straight</span>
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
<p className="text-white/80 text-sm">Absolutely transformative experience. I use this track regularly for my meditation practice.</p>
<p className="text-white/40 text-xs mt-1">Sarah M. • 2 days ago</p>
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
<p className="text-white/80 text-sm">The perfect balance of frequencies. Helps me unwind after a long day.</p>
<p className="text-white/40 text-xs mt-1">Michael R. • 1 week ago</p>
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
<h3 className="text-white text-lg font-medium">Share Sound Bath</h3>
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
