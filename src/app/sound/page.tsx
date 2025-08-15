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
id: 'sound-bath-1',
name: 'Full Spectrum Sound Bath',
frequency: 'Multiple frequencies',
duration: '45 min',
purpose: 'Complete energy cleansing',
audioUrl: 'https://your-audio-storage-url/sound-bath-1.mp3',
image: 'https://readdy.ai/api/search-image?query=Multiple%20crystal%20singing%20bowls%20arranged%20in%20circle%20with%20rainbow%20aura%2C%20spiritual%20healing%20tools%2C%20mystical%20energy%2C%20peaceful%20zen%20atmosphere%2C%20centered%20composition%2C%20professional%20product%20photography%2C%20subtle%20lighting%2C%20dark%20background%20with%20glowing%20bowls%2C%20meditation%20space%20setting&width=120&height=120&seq=80&orientation=squarish'
},
{
id: 'sound-bath-2',
name: 'Gong & Bowl Harmony',
frequency: '432 Hz + 528 Hz',
duration: '30 min',
purpose: 'Deep vibrational healing',
image: 'https://readdy.ai/api/search-image?query=Crystal%20singing%20bowl%20and%20gong%20with%20golden%20light%20aura%2C%20spiritual%20healing%20tools%2C%20mystical%20energy%2C%20peaceful%20zen%20atmosphere%2C%20centered%20composition%2C%20professional%20product%20photography%2C%20subtle%20lighting%2C%20dark%20background%20with%20glowing%20instruments%2C%20meditation%20space%20setting&width=120&height=120&seq=81&orientation=squarish'
},
{
id: 'sound-bath-3',
name: 'Tibetan Bowl Meditation',
frequency: '396 Hz + 417 Hz',
duration: '40 min',
purpose: 'Stress relief & grounding',
image: 'https://readdy.ai/api/search-image?query=Tibetan%20singing%20bowls%20with%20copper%20and%20brass%20tones%2C%20spiritual%20healing%20tools%2C%20mystical%20energy%2C%20peaceful%20zen%20atmosphere%2C%20centered%20composition%2C%20professional%20product%20photography%2C%20subtle%20lighting%2C%20dark%20background%20with%20glowing%20instruments%2C%20meditation%20space%20setting&width=120&height=120&seq=82&orientation=squarish'
},
{
id: 'sound-bath-4',
name: 'Crystal Bowl Journey',
frequency: '528 Hz + 639 Hz',
duration: '35 min',
purpose: 'Heart opening & healing',
image: 'https://readdy.ai/api/search-image?query=Pure%20crystal%20singing%20bowls%20with%20white%20light%20glow%2C%20spiritual%20healing%20tools%2C%20mystical%20energy%2C%20peaceful%20zen%20atmosphere%2C%20centered%20composition%2C%20professional%20product%20photography%2C%20subtle%20lighting%2C%20dark%20background%20with%20glowing%20instruments%2C%20meditation%20space%20setting&width=120&height=120&seq=83&orientation=squarish'
},
{
id: 'sound-bath-5',
name: 'Ocean Drum Sound Bath',
frequency: 'Natural frequencies',
duration: '25 min',
purpose: 'Relaxation & emotional release',
image: 'https://readdy.ai/api/search-image?query=Ocean%20drum%20with%20wave%20patterns%20and%20blue%20glow%2C%20spiritual%20healing%20tool%2C%20mystical%20energy%2C%20peaceful%20zen%20atmosphere%2C%20centered%20composition%2C%20professional%20product%20photography%2C%20subtle%20lighting%2C%20dark%20background%20with%20glowing%20instrument%2C%20meditation%20space%20setting&width=120&height=120&seq=84&orientation=squarish'
},
{
id: 'sound-bath-6',
name: 'Full Moon Sound Bath',
frequency: '432 Hz + 852 Hz',
duration: '50 min',
purpose: 'Intuition & spiritual connection',
image: 'https://readdy.ai/api/search-image?query=Crystal%20singing%20bowls%20with%20silver%20moonlight%20glow%2C%20spiritual%20healing%20tools%2C%20mystical%20energy%2C%20peaceful%20zen%20atmosphere%2C%20centered%20composition%2C%20professional%20product%20photography%2C%20subtle%20lighting%2C%20dark%20background%20with%20glowing%20instruments%2C%20meditation%20space%20setting&width=120&height=120&seq=85&orientation=squarish'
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
<div className="text-lg font-semibold text-white">Sound Bath Sessions</div>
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
{['15', '30', '45', '60'].map(duration => (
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
src="https://readdy.ai/api/search-image?query=Multiple%20crystal%20singing%20bowls%20arranged%20in%20sacred%20geometry%20pattern%20with%20ethereal%20glow%2C%20spiritual%20healing%20ceremony%2C%20mystical%20energy%20patterns%2C%20peaceful%20zen%20atmosphere%2C%20centered%20composition%2C%20professional%20photography%2C%20subtle%20lighting%2C%20dark%20meditation%20space%20with%20glowing%20instruments&width=375&height=192&seq=86&orientation=landscape"
alt="Featured Sound Bath"
className="w-full h-full object-cover"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4">
<span className="text-xs bg-[#00ffcc]/20 text-[#00ffcc] px-2 py-1 rounded-full inline-block mb-2 w-fit">Featured</span>
<h2 className="text-white text-xl font-medium mb-1">Full Spectrum Sound Bath</h2>
<p className="text-white/80 text-sm">Multiple frequencies • Complete energy cleansing</p>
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
<h3 className="text-white font-medium text-lg mb-4">All Sound Bath Sessions</h3>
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
src={currentTrack?.audioUrl || 'https://your-audio-storage-url/sound-bath-1.mp3'}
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
