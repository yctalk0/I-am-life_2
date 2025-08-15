
"use client";
// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import * as echarts from 'echarts';
const App: React.FC = () => {
const [selectedDuration, setSelectedDuration] = useState<string>('all');
const [selectedCategory, setSelectedCategory] = useState<string>('all');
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
const [statsTimeframe, setStatsTimeframe] = useState<string>('daily');
const [showTimerDialog, setShowTimerDialog] = useState<boolean>(false);
const audioRef = useRef<HTMLAudioElement | null>(null);
useEffect(() => {
const saved = localStorage.getItem('savedTracks');
if (saved) {
setSavedTracks(JSON.parse(saved));
}
// Initialize charts when sleep stats dialog is shown
const observer = new MutationObserver((mutations) => {
mutations.forEach((mutation) => {
if (mutation.target.id === 'sleepStatsDialog' &&
mutation.target.classList.contains('hidden') === false) {
initializeCharts();
}
});
});
const statsDialog = document.getElementById('sleepStatsDialog');
if (statsDialog) {
observer.observe(statsDialog, { attributes: true, attributeFilter: ['class'] });
}
return () => observer.disconnect();
}, []);
const initializeCharts = () => {
// Sleep Duration Chart
const sleepDurationChart = echarts.init(document.getElementById('sleepDurationChart'));
// Different data based on timeframe
const sleepData = statsTimeframe === 'daily'
? [7.2, 7.8, 6.9, 7.5, 7.3, 8.1, 7.6]
: statsTimeframe === 'weekly'
? [7.4, 7.6, 7.2, 7.9]
: [7.3, 7.5, 7.8, 7.1, 7.6, 7.4];
const xAxisData = statsTimeframe === 'daily'
? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
: statsTimeframe === 'weekly'
? ['Week 1', 'Week 2', 'Week 3', 'Week 4']
: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
sleepDurationChart.setOption({
backgroundColor: 'transparent',
grid: {
left: '3%',
right: '4%',
bottom: '3%',
containLabel: true
},
xAxis: {
type: 'category',
data: xAxisData,
axisLine: { lineStyle: { color: '#ffffff40' } },
axisLabel: { color: '#ffffff80' }
},
yAxis: {
type: 'value',
axisLine: { lineStyle: { color: '#ffffff40' } },
axisLabel: { color: '#ffffff80' },
splitLine: { lineStyle: { color: '#ffffff20' } }
},
series: [{
data: sleepData,
type: 'line',
smooth: true,
symbolSize: 8,
lineStyle: { width: 4 },
itemStyle: { color: '#00ffcc' },
areaStyle: {
color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
{ offset: 0, color: '#00ffcc40' },
{ offset: 1, color: '#00ffcc00' }
])
}
}]
});
// Sound Usage Chart
const soundUsageChart = echarts.init(document.getElementById('soundUsageChart'));
// Different data based on timeframe
const soundLabels = statsTimeframe === 'daily'
? ['Ocean Waves', 'Rain Forest', 'White Noise', 'Thunder', 'Wind Chimes']
: statsTimeframe === 'weekly'
? ['Ocean Waves', 'Rain Forest', 'White Noise', 'Thunder', 'Wind Chimes', 'Night Train']
: ['Ocean Waves', 'Rain Forest', 'White Noise', 'Thunder'];
const soundData = statsTimeframe === 'daily'
? [4.2, 3.8, 3.2, 2.9, 2.5]
: statsTimeframe === 'weekly'
? [5.1, 4.5, 3.8, 3.2, 2.7, 2.3]
: [6.2, 5.8, 4.9, 4.1];
soundUsageChart.setOption({
backgroundColor: 'transparent',
grid: {
left: '3%',
right: '4%',
bottom: '3%',
containLabel: true
},
xAxis: {
type: 'value',
axisLine: { lineStyle: { color: '#ffffff40' } },
axisLabel: { color: '#ffffff80' }
},
yAxis: {
type: 'category',
data: soundLabels,
axisLine: { lineStyle: { color: '#ffffff40' } },
axisLabel: { color: '#ffffff80' }
},
series: [{
data: soundData,
type: 'bar',
itemStyle: {
color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
{ offset: 0, color: '#00ffcc' },
{ offset: 1, color: '#00ffcc80' }
])
}
}]
});
// Correlation Chart
const correlationChart = echarts.init(document.getElementById('correlationChart'));
// Different data based on timeframe
const corrLabels = statsTimeframe === 'daily'
? ['Ocean', 'Rain', 'Thunder', 'Wind', 'White Noise']
: statsTimeframe === 'weekly'
? ['Ocean', 'Rain', 'Thunder', 'Wind', 'White Noise', 'Train']
: ['Ocean', 'Rain', 'Thunder', 'White Noise'];
const corrData = statsTimeframe === 'daily'
? [4.8, 4.6, 4.3, 4.5, 4.7]
: statsTimeframe === 'weekly'
? [4.9, 4.7, 4.4, 4.6, 4.8, 4.2]
: [4.7, 4.5, 4.2, 4.6];
correlationChart.setOption({
backgroundColor: 'transparent',
grid: {
left: '3%',
right: '4%',
bottom: '3%',
containLabel: true
},
xAxis: {
type: 'category',
data: corrLabels,
axisLine: { lineStyle: { color: '#ffffff40' } },
axisLabel: { color: '#ffffff80' }
},
yAxis: {
type: 'value',
min: 3,
max: 5,
axisLine: { lineStyle: { color: '#ffffff40' } },
axisLabel: { color: '#ffffff80' },
splitLine: { lineStyle: { color: '#ffffff20' } }
},
series: [{
data: corrData,
type: 'line',
smooth: true,
symbolSize: 10,
lineStyle: { width: 4 },
itemStyle: { color: '#00ffcc' },
areaStyle: {
color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
{ offset: 0, color: '#00ffcc40' },
{ offset: 1, color: '#00ffcc00' }
])
}
}]
});
// Handle resize
window.addEventListener('resize', () => {
sleepDurationChart.resize();
soundUsageChart.resize();
correlationChart.resize();
});
};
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
useEffect(() => {
if ('mediaSession' in navigator && currentTrack) {
navigator.mediaSession.metadata = new MediaMetadata({
title: currentTrack.name,
artist: 'Night Sounds',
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
// Night Sound tracks data
const nightSoundTracks = [
{
id: 'ocean-waves',
name: 'Ocean Waves & Moonlight',
duration: '45 min',
purpose: 'Deep sleep & relaxation with gentle ocean waves',
image: 'https://readdy.ai/api/search-image?query=Serene%20moonlit%20ocean%20waves%20at%20night%2C%20gentle%20ripples%20reflecting%20moonlight%2C%20peaceful%20nighttime%20seascape%2C%20minimalist%20composition%2C%20dark%20moody%20atmosphere%2C%20professional%20nature%20photography%20style&width=120&height=120&seq=110&orientation=squarish'
},
{
id: 'rain-forest',
name: 'Night Rain Forest',
duration: '30 min',
purpose: 'Peaceful sleep with rainforest ambiance',
image: 'https://readdy.ai/api/search-image?query=Mystical%20nighttime%20rainforest%20scene%2C%20soft%20rainfall%2C%20fireflies%2C%20moonlight%20filtering%20through%20leaves%2C%20dark%20atmospheric%20jungle%20setting%2C%20professional%20nature%20photography&width=120&height=120&seq=111&orientation=squarish'
},
{
id: 'crickets-stream',
name: 'Crickets & Stream',
duration: '60 min',
purpose: 'Natural night sounds for restful sleep',
image: 'https://readdy.ai/api/search-image?query=Peaceful%20night%20stream%20with%20glowing%20fireflies%2C%20cricket%20silhouettes%2C%20moonlit%20water%20reflections%2C%20dark%20serene%20nature%20scene%2C%20professional%20nature%20photography&width=120&height=120&seq=112&orientation=squarish'
},
{
id: 'wind-chimes',
name: 'Night Wind & Chimes',
duration: '45 min',
purpose: 'Gentle wind chimes in night breeze',
image: 'https://readdy.ai/api/search-image?query=Ethereal%20wind%20chimes%20in%20moonlight%2C%20gentle%20night%20breeze%2C%20mystical%20garden%20atmosphere%2C%20dark%20peaceful%20setting%2C%20professional%20artistic%20photography&width=120&height=120&seq=113&orientation=squarish'
},
{
id: 'thunder-rain',
name: 'Distant Thunder & Rain',
duration: '60 min',
purpose: 'Calming storm sounds for deep sleep',
image: 'https://readdy.ai/api/search-image?query=Dramatic%20night%20storm%20clouds%20with%20distant%20lightning%2C%20rain%20drops%2C%20moody%20atmosphere%2C%20dark%20peaceful%20setting%2C%20professional%20weather%20photography&width=120&height=120&seq=114&orientation=squarish'
},
{
id: 'white-noise',
name: 'White Noise Night',
duration: '480 min',
purpose: 'Consistent sound for uninterrupted sleep',
image: 'https://readdy.ai/api/search-image?query=Abstract%20peaceful%20night%20waves%20pattern%2C%20smooth%20flowing%20lines%2C%20dark%20calming%20design%2C%20minimalist%20composition%2C%20professional%20abstract%20art&width=120&height=120&seq=115&orientation=squarish'
},
{
id: 'night-train',
name: 'Night Train Journey',
duration: '120 min',
purpose: 'Rhythmic train sounds for peaceful sleep',
image: 'https://readdy.ai/api/search-image?query=Mystical%20night%20train%20scene%2C%20moonlit%20railway%20tracks%2C%20peaceful%20journey%20atmosphere%2C%20dark%20moody%20setting%2C%20professional%20transportation%20photography&width=120&height=120&seq=116&orientation=squarish'
}
];
// Filter tracks based on duration, category, and search query
const filteredTracks = nightSoundTracks.filter(track => {
// Duration filter
if (selectedDuration !== 'all') {
const trackDurationMatch = track.duration.match(/(\d+)/);
const trackDuration = trackDurationMatch ? parseInt(trackDurationMatch[0]) : 0;
const durationFilter = parseInt(selectedDuration);
if (trackDuration !== durationFilter) return false;
}
// Category filter
if (selectedCategory !== 'all' && !track.name.toLowerCase().includes(selectedCategory.toLowerCase())) {
return false;
}
// Search query filter
if (searchQuery && !track.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
!track.purpose.toLowerCase().includes(searchQuery.toLowerCase())) {
return false;
}
return true;
});
// Handle play track
const handlePlayTrack = (track: any) => {
setCurrentTrack(track);
setShowPlayer(true);
setIsPlaying(true);
// Extract minutes from duration string and convert to seconds
const durationMatch = track.duration.match(/(\d+)/);
const durationMinutes = durationMatch ? parseInt(durationMatch[0]) : 0;
setDuration(durationMinutes * 60);
setCurrentTime(0);
setIsFavorite(savedTracks.includes(track.id));
};
// Handle stats timeframe change
const handleStatsTimeframeChange = (timeframe: string) => {
setStatsTimeframe(timeframe);
// Re-initialize charts with new timeframe data
setTimeout(() => {
initializeCharts();
}, 100);
};
// Handle timer setting
const handleSetTimer = (minutes: number) => {
if (audioRef.current) {
setTimer(minutes);
const fadeOutTime = 10000; // 10 seconds fade out
const timerMs = minutes * 60 * 1000;
setTimeout(() => {
const fadeInterval = setInterval(() => {
if (audioRef.current) {
audioRef.current.volume = Math.max(0, audioRef.current.volume - 0.1);
if (audioRef.current.volume <= 0) {
clearInterval(fadeInterval);
setIsPlaying(false);
audioRef.current.pause();
audioRef.current.volume = 1;
setTimer(null);
}
}
}, fadeOutTime / 10);
}, timerMs - fadeOutTime);
setShowTimerDialog(false);
setToastMessage(`Sleep timer set for ${minutes} minutes`);
setShowToast(true);
setTimeout(() => setShowToast(false), 2000);
}
};
return (
<div className="bg-[#1a2634] min-h-screen text-white">
{/* Navigation Bar */}
<div className="fixed w-full top-0 z-50 bg-[#1a2634]/80 backdrop-blur-sm border-b border-[#2a3844]">
<div className="flex justify-between items-center px-4 py-3">
<div className="flex items-center">
<a
href="#"
id="backButton"
className="text-white mr-3 cursor-pointer"
onClick={(e) => {
e.preventDefault();
if (window.history.length > 1) {
window.history.back();
} else {
// Fallback if no history exists
window.location.href = '/';
}
}}
>
<i className="fas fa-arrow-left text-xl"></i>
</a>
<div className="text-lg font-semibold text-white">Night Sounds</div>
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
{['30', '45', '60', '120'].map(duration => (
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
<h3 className="text-white/60 text-sm mb-2">Category</h3>
<div className="flex space-x-2">
<button
onClick={() => setSelectedCategory('all')}
className={`px-3 py-2 ${selectedCategory === 'all' ? 'bg-[#00ffcc] text-[#1a2634]' : 'bg-[#2a3844] text-white'} rounded-full text-sm whitespace-nowrap !rounded-button`}
>
All
</button>
{['Ocean', 'Rain', 'Wind', 'Thunder', 'White Noise', 'Train'].map(category => (
<button
key={category}
onClick={() => setSelectedCategory(category)}
className={`px-3 py-2 ${selectedCategory === category ? 'bg-[#00ffcc] text-[#1a2634]' : 'bg-[#2a3844] text-white'} rounded-full text-sm whitespace-nowrap !rounded-button`}
>
{category}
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
placeholder="Search night sound tracks..."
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
src="https://readdy.ai/api/search-image?query=Serene%20night%20landscape%20with%20full%20moon%20reflecting%20on%20calm%20water%2C%20silhouettes%20of%20mountains%2C%20stars%20in%20dark%20sky%2C%20peaceful%20nighttime%20scene%2C%20professional%20nature%20photography%20with%20deep%20blues%20and%20blacks&width=375&height=192&seq=99&orientation=landscape"
alt="Featured Night Sound"
className="w-full h-full object-cover"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4">
<span className="text-xs bg-[#00ffcc]/20 text-[#00ffcc] px-2 py-1 rounded-full inline-block mb-2 w-fit">Featured</span>
<h2 className="text-white text-xl font-medium mb-1">Night Sounds Collection</h2>
<p className="text-white/80 text-sm">Natural Soundscapes • Deep Sleep Aid</p>
</div>
<button
onClick={() => handlePlayTrack(nightSoundTracks[0])}
className="absolute right-4 bottom-4 w-12 h-12 rounded-full bg-[#00ffcc] flex items-center justify-center text-[#1a2634] shadow-lg !rounded-button"
>
<i className="fas fa-play text-lg"></i>
</button>
</div>
</div>
{/* Tracks List */}
<div className="mb-6">
<div className="flex justify-between items-center mb-4">
<h3 className="text-white font-medium text-lg">Night Sound Tracks</h3>
<button
onClick={() => {
const soundInfoDialog = document.getElementById('soundInfoDialog');
if (soundInfoDialog) soundInfoDialog.classList.remove('hidden');
}}
className="text-white/60 hover:text-[#00ffcc] transition-colors !rounded-button"
>
<i className="fas fa-info-circle text-xl"></i>
</button>
{/* Sound Info Dialog */}
<div id="soundInfoDialog" className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[70] hidden">
<div className="absolute inset-4 bg-[#2a3844] rounded-2xl p-6 overflow-y-auto">
<div className="flex justify-between items-center mb-6">
<h3 className="text-white text-xl font-medium">Understanding Night Sounds</h3>
<button
onClick={() => {
const soundInfoDialog = document.getElementById('soundInfoDialog');
if (soundInfoDialog) soundInfoDialog.classList.add('hidden');
}}
className="text-white/60 hover:text-white !rounded-button"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
<div className="space-y-8">
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-3">What are Night Sounds?</h4>
<p className="text-white/80 leading-relaxed">
Night sounds are natural or ambient audio recordings that create a peaceful soundscape to promote relaxation and sleep. These sounds can include gentle rainfall, ocean waves, forest ambiance, white noise, and other calming audio environments that mask disruptive noises and create ideal conditions for rest and sleep.
</p>
</div>
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-3">⚖️ How Night Sounds Improve Sleep</h4>
<div className="grid grid-cols-1 gap-4">
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">🌙 Sleep Quality Enhancement</h5>
<ul className="text-white/70 text-sm space-y-2">
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Creates a consistent sound environment that masks disruptive noises</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Helps the brain transition into deeper sleep stages more easily</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Reduces the time it takes to fall asleep (sleep latency)</span>
</li>
</ul>
</div>
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">🧠 Mental Relaxation</h5>
<ul className="text-white/70 text-sm space-y-2">
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Calms an overactive mind by providing gentle audio focus</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Reduces anxiety and stress before bedtime</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Creates positive sleep associations over time</span>
</li>
</ul>
</div>
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">🔊 Environmental Control</h5>
<ul className="text-white/70 text-sm space-y-2">
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Blocks out unpredictable environmental noises</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Creates a consistent sleep environment regardless of location</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-[#00ffcc] mt-1 mr-2"></i>
<span>Particularly helpful for light sleepers and those in noisy environments</span>
</li>
</ul>
</div>
</div>
</div>
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-3">Types of Night Sounds</h4>
<div className="space-y-4">
<div className="bg-black/20 rounded-xl p-4 border-l-4 border-[#2196f3]">
<h5 className="text-[#2196f3] font-medium mb-2">Ocean & Water Sounds</h5>
<p className="text-white/70 text-sm">
<span className="block mb-1"><strong>Examples:</strong> Ocean waves, gentle streams, rainfall, waterfalls</span>
<span className="block mb-1"><strong>Benefits:</strong> The rhythmic patterns of water sounds are naturally soothing and reminiscent of the womb environment</span>
<span className="block"><strong>Best for:</strong> Deep relaxation and those who find water sounds particularly calming</span>
</p>
</div>
<div className="bg-black/20 rounded-xl p-4 border-l-4 border-[#4caf50]">
<h5 className="text-[#4caf50] font-medium mb-2">Nature & Wildlife Sounds</h5>
<p className="text-white/70 text-sm">
<span className="block mb-1"><strong>Examples:</strong> Forest ambiance, crickets, gentle bird calls, rustling leaves</span>
<span className="block mb-1"><strong>Benefits:</strong> Creates a connection to nature that can reduce stress and promote feelings of safety</span>
<span className="block"><strong>Best for:</strong> Nature lovers and those who find wilderness sounds comforting</span>
</p>
</div>
<div className="bg-black/20 rounded-xl p-4 border-l-4 border-[#9c27b0]">
<h5 className="text-[#9c27b0] font-medium mb-2">White Noise & Ambient Sounds</h5>
<p className="text-white/70 text-sm">
<span className="block mb-1"><strong>Examples:</strong> White, pink, or brown noise; fan sounds; air purifier hum</span>
<span className="block mb-1"><strong>Benefits:</strong> Provides consistent background noise that effectively masks other sounds</span>
<span className="block"><strong>Best for:</strong> Light sleepers and those in unpredictably noisy environments</span>
</p>
</div>
<div className="bg-black/20 rounded-xl p-4 border-l-4 border-[#ff9800]">
<h5 className="text-[#ff9800] font-medium mb-2">Weather Sounds</h5>
<p className="text-white/70 text-sm">
<span className="block mb-1"><strong>Examples:</strong> Rainfall, distant thunder, gentle wind, light storms</span>
<span className="block mb-1"><strong>Benefits:</strong> Creates a cozy atmosphere and provides varied yet consistent sound patterns</span>
<span className="block"><strong>Best for:</strong> Those who find weather sounds comforting and sleep-inducing</span>
</p>
</div>
<div className="bg-black/20 rounded-xl p-4 border-l-4 border-[#f44336]">
<h5 className="text-[#f44336] font-medium mb-2">Mechanical & Rhythmic Sounds</h5>
<p className="text-white/70 text-sm">
<span className="block mb-1"><strong>Examples:</strong> Train sounds, heartbeats, clocks ticking, gentle machinery</span>
<span className="block mb-1"><strong>Benefits:</strong> Provides rhythmic, predictable patterns that can lull the brain into sleep</span>
<span className="block"><strong>Best for:</strong> Those who find mechanical rhythms soothing or nostalgic</span>
</p>
</div>
</div>
</div>
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-3">Benefits of Night Sound Therapy</h4>
<div className="grid grid-cols-1 gap-4">
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">Sleep Benefits</h5>
<p className="text-white/70 text-sm">
Regular use of night sounds can help reduce insomnia symptoms, decrease nighttime awakenings, extend total sleep time, and improve overall sleep quality. Many users report waking feeling more refreshed and experiencing more consistent sleep patterns.
</p>
</div>
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">Mental Health Benefits</h5>
<p className="text-white/70 text-sm">
Night sounds can reduce anxiety and stress levels, help manage symptoms of PTSD and hypervigilance, create a sense of security, and provide a non-pharmaceutical approach to managing sleep-related mental health challenges.
</p>
</div>
<div className="bg-black/20 rounded-xl p-4">
<h5 className="text-[#00ffcc] font-medium mb-2">Physical Benefits</h5>
<p className="text-white/70 text-sm">
Improved sleep from night sound therapy can lead to better immune function, reduced inflammation, improved cognitive performance, and better regulation of hormones related to stress and appetite.
</p>
</div>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<div className="bg-black/20 rounded-xl p-4">
<img
src="https://readdy.ai/api/search-image?query=Scientific%20brain%20scan%20showing%20sleep%20patterns%20with%20EEG%20waves%2C%20comparing%20normal%20sleep%20versus%20sleep%20with%20sound%20therapy%2C%20medical%20visualization%2C%20professional%20neurological%20illustration%20on%20dark%20background&width=300&height=200&seq=100&orientation=landscape"
alt="Sleep Science Visualization"
className="w-full h-40 object-cover rounded-lg mb-4"
/>
<h5 className="text-[#00ffcc] font-medium mb-2">The Science Behind It</h5>
<p className="text-white/70 text-sm">
Research shows that consistent background sounds can help synchronize brain waves to promote deeper sleep states. Studies using EEG monitoring have demonstrated that certain sound frequencies can enhance slow-wave sleep, the most restorative sleep phase.
</p>
</div>
<div className="bg-black/20 rounded-xl p-4">
<img
src="https://readdy.ai/api/search-image?query=Modern%20bedroom%20with%20sound%20machine%20and%20sleep%20technology%2C%20peaceful%20nighttime%20setting%20with%20subtle%20blue%20light%2C%20minimalist%20design%2C%20professional%20interior%20photography%20with%20focus%20on%20sleep%20environment&width=300&height=200&seq=101&orientation=landscape"
alt="Modern Sleep Technology"
className="w-full h-40 object-cover rounded-lg mb-4"
/>
<h5 className="text-[#00ffcc] font-medium mb-2">Modern Applications</h5>
<p className="text-white/70 text-sm">
Today's sleep technology incorporates advanced sound engineering, personalized sound profiles, adaptive noise masking, and smart features that respond to environmental changes throughout the night for optimal sleep conditions.
</p>
</div>
</div>
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-3">How to Use Night Sounds</h4>
<div className="space-y-3">
<div className="flex items-start space-x-3">
<i className="fas fa-volume-up text-[#00ffcc] mt-1"></i>
<p className="text-white/80">Choose sounds that you personally find relaxing and enjoyable</p>
</div>
<div className="flex items-start space-x-3">
<i className="fas fa-clock text-[#00ffcc] mt-1"></i>
<p className="text-white/80">Play at a comfortable volume - loud enough to mask disturbances but not so loud it becomes distracting</p>
</div>
<div className="flex items-start space-x-3">
<i className="fas fa-moon text-[#00ffcc] mt-1"></i>
<p className="text-white/80">Use consistently as part of your bedtime routine to create sleep associations</p>
</div>
<div className="flex items-start space-x-3">
<i className="fas fa-headphones text-[#00ffcc] mt-1"></i>
<p className="text-white/80">Consider using a timer or all-night playback depending on your preferences</p>
</div>
</div>
</div>
<div className="mt-6 pt-6 border-t border-white/10">
<p className="text-white/60 text-sm italic">
Note: While night sounds are beneficial for many people, individual preferences vary. Experiment with different types of sounds and volumes to find what works best for your unique sleep needs. If you have severe or persistent sleep problems, consult with a healthcare professional.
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
</div>
) : (
<div className="bg-[#2a3844] p-6 rounded-xl text-center">
<i className="fas fa-search text-4xl text-white/30 mb-3"></i>
<p className="text-white/60">No night sound tracks found matching your filters.</p>
<button
onClick={() => {
setSelectedDuration('all');
setSelectedCategory('all');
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
{/* Floating Action Button with Features Menu */}
<div className="fixed z-40">
<button
id="draggableButton"
onClick={(e) => {
const menu = document.getElementById('featureMenu');
const overlay = document.getElementById('menuOverlay');
if (menu) {
menu.classList.toggle('hidden');
if (!menu.classList.contains('hidden')) {
if (overlay) overlay.classList.remove('hidden');
} else {
if (overlay) overlay.classList.add('hidden');
}
}
e.stopPropagation();
}}
className="fixed bottom-20 right-4 w-14 h-14 bg-[#00ffcc] rounded-full flex items-center justify-center shadow-lg hover:bg-[#00ffcc]/80 !rounded-button cursor-move touch-none"
onMouseDown={(e) => {
if (e.target !== e.currentTarget) return;
const button = e.currentTarget;
let isDragging = true;
const buttonRect = button.getBoundingClientRect();
const offsetX = e.clientX - buttonRect.left;
const offsetY = e.clientY - buttonRect.top;
const onMouseMove = (e: MouseEvent) => {
if (!isDragging) return;
const x = e.clientX - offsetX;
const y = e.clientY - offsetY;
// Keep button within viewport bounds
const maxX = window.innerWidth - buttonRect.width;
const maxY = window.innerHeight - buttonRect.height;
const boundedX = Math.min(Math.max(0, x), maxX);
const boundedY = Math.min(Math.max(0, y), maxY);
button.style.left = `${boundedX}px`;
button.style.top = `${boundedY}px`;
button.style.right = 'auto';
button.style.bottom = 'auto';
};
const onMouseUp = () => {
isDragging = false;
document.removeEventListener('mousemove', onMouseMove);
document.removeEventListener('mouseup', onMouseUp);
};
document.addEventListener('mousemove', onMouseMove);
document.addEventListener('mouseup', onMouseUp);
}}
onTouchStart={(e) => {
const button = e.currentTarget;
let isDragging = true;
const touch = e.touches[0];
const buttonRect = button.getBoundingClientRect();
const offsetX = touch.clientX - buttonRect.left;
const offsetY = touch.clientY - buttonRect.top;
const onTouchMove = (e: TouchEvent) => {
if (!isDragging) return;
const touch = e.touches[0];
const x = touch.clientX - offsetX;
const y = touch.clientY - offsetY;
// Keep button within viewport bounds
const maxX = window.innerWidth - buttonRect.width;
const maxY = window.innerHeight - buttonRect.height;
const boundedX = Math.min(Math.max(0, x), maxX);
const boundedY = Math.min(Math.max(0, y), maxY);
button.style.left = `${boundedX}px`;
button.style.top = `${boundedY}px`;
button.style.right = 'auto';
button.style.bottom = 'auto';
};
const onTouchEnd = () => {
isDragging = false;
document.removeEventListener('touchmove', onTouchMove);
document.removeEventListener('touchend', onTouchEnd);
};
document.addEventListener('touchmove', onTouchMove);
document.addEventListener('touchend', onTouchEnd);
}}
>
<i className="fas fa-moon text-[#1a2634] text-2xl"></i>
</button>
{/* Features Menu */}
<div
id="featureMenu"
className="hidden fixed bottom-36 right-4 bg-[#2a3844] rounded-lg shadow-xl p-2 w-48"
>
<div className="space-y-2">
<button
onClick={() => {
const timerDialog = document.getElementById('sleepTimerDialog');
if (timerDialog) timerDialog.classList.remove('hidden');
}}
className="w-full flex items-center space-x-3 px-3 py-2 text-white hover:bg-[#00ffcc]/10 rounded-lg transition-colors !rounded-button">
<i className="fas fa-bed text-[#00ffcc]"></i>
<span>Sleep Timer</span>
</button>
{/* Sleep Timer Dialog */}
<div id="sleepTimerDialog" className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] hidden">
<div className="absolute bottom-[40%] w-full bg-[#2a3844] rounded-2xl p-6 mx-auto max-w-md left-1/2 transform -translate-x-1/2">
<div className="flex justify-between items-center mb-6">
<h3 className="text-white text-lg font-medium">Set Sleep Timer</h3>
<button
onClick={() => {
const timerDialog = document.getElementById('sleepTimerDialog');
if (timerDialog) timerDialog.classList.add('hidden');
}}
className="text-white/60 hover:text-white !rounded-button"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
<div className="space-y-6">
{/* Timer Presets */}
<div className="grid grid-cols-3 gap-3">
{[15, 30, 45, 60, 90].map((minutes) => (
<button
key={minutes}
onClick={() => {
if (audioRef.current) {
setTimer(minutes);
const fadeOutTime = 10000; // 10 seconds fade out
const timerMs = minutes * 60 * 1000;
setTimeout(() => {
const fadeInterval = setInterval(() => {
if (audioRef.current) {
audioRef.current.volume = Math.max(0, audioRef.current.volume - 0.1);
if (audioRef.current.volume <= 0) {
clearInterval(fadeInterval);
setIsPlaying(false);
audioRef.current.pause();
audioRef.current.volume = 1;
}
}
}, fadeOutTime / 10);
}, timerMs - fadeOutTime);
const timerDialog = document.getElementById('sleepTimerDialog');
if (timerDialog) timerDialog.classList.add('hidden');
setToastMessage(`Sleep timer set for ${minutes} minutes`);
setShowToast(true);
setTimeout(() => setShowToast(false), 2000);
}
}}
className="bg-white/10 text-white py-3 px-4 rounded-lg hover:bg-[#00ffcc] hover:text-[#1a2634] transition-colors !rounded-button"
>
{minutes} min
</button>
))}
<button
onClick={() => {
const customInput = document.getElementById('customTimerInput') as HTMLInputElement;
if (customInput) customInput.classList.remove('hidden');
}}
className="bg-white/10 text-white py-3 px-4 rounded-lg hover:bg-[#00ffcc] hover:text-[#1a2634] transition-colors !rounded-button"
>
Custom
</button>
</div>
{/* Custom Timer Input */}
<div id="customTimerInput" className="hidden">
<div className="flex items-center space-x-3">
<input
type="number"
min="1"
max="480"
placeholder="Enter minutes"
className="flex-1 bg-black/20 text-white px-4 py-3 rounded-lg border-none focus:ring-2 focus:ring-[#00ffcc]"
/>
<button
onClick={() => {
const input = document.querySelector('#customTimerInput input') as HTMLInputElement;
const minutes = parseInt(input.value);
if (minutes && minutes > 0 && minutes <= 480) {
if (audioRef.current) {
setTimer(minutes);
const fadeOutTime = 10000; // 10 seconds fade out
const timerMs = minutes * 60 * 1000;
setTimeout(() => {
const fadeInterval = setInterval(() => {
if (audioRef.current) {
audioRef.current.volume = Math.max(0, audioRef.current.volume - 0.1);
if (audioRef.current.volume <= 0) {
clearInterval(fadeInterval);
setIsPlaying(false);
audioRef.current.pause();
audioRef.current.volume = 1;
}
}
}, fadeOutTime / 10);
}, timerMs - fadeOutTime);
const timerDialog = document.getElementById('sleepTimerDialog');
if (timerDialog) timerDialog.classList.add('hidden');
setToastMessage(`Sleep timer set for ${minutes} minutes`);
setShowToast(true);
setTimeout(() => setShowToast(false), 2000);
}
}
}}
className="bg-[#00ffcc] text-[#1a2634] px-6 py-3 rounded-lg font-medium !rounded-button"
>
Set
</button>
</div>
</div>
{/* Timer Indicator */}
{timer && (
<div className="mt-4 text-center">
<p className="text-[#00ffcc] text-sm">Timer active: {timer} minutes remaining</p>
</div>
)}
{/* Cancel Timer Button */}
{timer && (
<button
onClick={() => {
setTimer(null);
if (audioRef.current) {
audioRef.current.volume = 1;
}
const timerDialog = document.getElementById('sleepTimerDialog');
if (timerDialog) timerDialog.classList.add('hidden');
setToastMessage('Sleep timer cancelled');
setShowToast(true);
setTimeout(() => setShowToast(false), 2000);
}}
className="w-full bg-white/10 text-white py-3 rounded-lg font-medium hover:bg-white/20 !rounded-button"
>
Cancel Timer
</button>
)}
</div>
</div>
</div>

<button
onClick={() => {
const statsDialog = document.getElementById('sleepStatsDialog');
if (statsDialog) statsDialog.classList.remove('hidden');
}}
className="w-full flex items-center space-x-3 px-3 py-2 text-white hover:bg-[#00ffcc]/10 rounded-lg transition-colors !rounded-button">
<i className="fas fa-chart-line text-[#00ffcc]"></i>
<span>Sleep Stats</span>
</button>
{/* Sleep Stats Dialog */}
<div id="sleepStatsDialog" className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] hidden">
<div className="absolute inset-4 bg-[#2a3844] rounded-2xl p-6 overflow-y-auto">
<div className="flex justify-between items-center mb-6">
<h3 className="text-white text-xl font-medium">Sleep Statistics</h3>
<button
onClick={() => {
const statsDialog = document.getElementById('sleepStatsDialog');
if (statsDialog) statsDialog.classList.add('hidden');
}}
className="text-white/60 hover:text-white !rounded-button"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
{/* Time Period Selector */}
<div className="flex space-x-2 mb-6">
<button
onClick={() => handleStatsTimeframeChange('daily')}
className={`${statsTimeframe === 'daily' ? 'bg-[#00ffcc] text-[#1a2634]' : 'bg-white/10 text-white hover:bg-white/20'} px-4 py-2 rounded-lg text-sm font-medium !rounded-button`}
>
Daily
</button>
<button
onClick={() => handleStatsTimeframeChange('weekly')}
className={`${statsTimeframe === 'weekly' ? 'bg-[#00ffcc] text-[#1a2634]' : 'bg-white/10 text-white hover:bg-white/20'} px-4 py-2 rounded-lg text-sm font-medium !rounded-button`}
>
Weekly
</button>
<button
onClick={() => handleStatsTimeframeChange('monthly')}
className={`${statsTimeframe === 'monthly' ? 'bg-[#00ffcc] text-[#1a2634]' : 'bg-white/10 text-white hover:bg-white/20'} px-4 py-2 rounded-lg text-sm font-medium !rounded-button`}
>
Monthly
</button>
</div>
{/* Stats Overview */}
<div className="grid grid-cols-3 gap-4 mb-6">
<div className="bg-black/20 p-4 rounded-xl">
<div className="text-[#00ffcc] mb-2">
<i className="fas fa-moon text-xl"></i>
</div>
<p className="text-white/60 text-sm">Avg. Sleep Time</p>
<p className="text-white text-xl font-medium">
{statsTimeframe === 'daily' ? '7.5h' : statsTimeframe === 'weekly' ? '7.6h' : '7.4h'}
</p>
</div>
<div className="bg-black/20 p-4 rounded-xl">
<div className="text-[#00ffcc] mb-2">
<i className="fas fa-star text-xl"></i>
</div>
<p className="text-white/60 text-sm">Sleep Quality</p>
<p className="text-white text-xl font-medium">
{statsTimeframe === 'daily' ? '4.8/5' : statsTimeframe === 'weekly' ? '4.7/5' : '4.6/5'}
</p>
</div>
<div className="bg-black/20 p-4 rounded-xl">
<div className="text-[#00ffcc] mb-2">
<i className="fas fa-music text-xl"></i>
</div>
<p className="text-white/60 text-sm">Sound Usage</p>
<p className="text-white text-xl font-medium">
{statsTimeframe === 'daily' ? '6.2h' : statsTimeframe === 'weekly' ? '5.8h' : '5.5h'}
</p>
</div>
</div>
{/* Sleep Duration Chart */}
<div className="bg-black/20 p-4 rounded-xl mb-6">
<h4 className="text-white font-medium mb-4">Sleep Duration Trend</h4>
<div id="sleepDurationChart" className="w-full h-64"></div>
</div>
{/* Sound Usage Chart */}
<div className="bg-black/20 p-4 rounded-xl mb-6">
<h4 className="text-white font-medium mb-4">Most Used Sounds</h4>
<div id="soundUsageChart" className="w-full h-64"></div>
</div>
{/* Sleep Quality Correlation */}
<div className="bg-black/20 p-4 rounded-xl">
<h4 className="text-white font-medium mb-4">Sound & Sleep Quality Correlation</h4>
<div id="correlationChart" className="w-full h-64"></div>
</div>
</div>
</div>
<button
onClick={() => {
const settingsDialog = document.getElementById('settingsDialog');
if (settingsDialog) settingsDialog.classList.remove('hidden');
}}
className="w-full flex items-center space-x-3 px-3 py-2 text-white hover:bg-[#00ffcc]/10 rounded-lg transition-colors !rounded-button">
<i className="fas fa-cog text-[#00ffcc]"></i>
<span>Settings</span>
</button>
{/* Settings Dialog */}
<div id="settingsDialog" className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] hidden">
<div className="absolute inset-4 bg-[#2a3844] rounded-2xl p-6 overflow-y-auto">
<div className="flex justify-between items-center mb-6">
<h3 className="text-white text-xl font-medium">Settings</h3>
<button
onClick={() => {
const settingsDialog = document.getElementById('settingsDialog');
if (settingsDialog) settingsDialog.classList.add('hidden');
}}
className="text-white/60 hover:text-white !rounded-button"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
<div className="space-y-8">
{/* Theme Settings */}
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-4">Display & Theme</h4>
<div className="space-y-4">
<div className="flex items-center justify-between bg-black/20 p-4 rounded-lg">
<div className="flex items-center space-x-3">
<i className="fas fa-moon text-[#00ffcc]"></i>
<span className="text-white">Dark Mode</span>
</div>
<div className="w-12 h-6 bg-[#00ffcc] rounded-full relative cursor-pointer">
<div className="absolute left-1 top-1 w-4 h-4 bg-[#1a2634] rounded-full"></div>
</div>
</div>
<div className="bg-black/20 p-4 rounded-lg">
<div className="flex items-center justify-between mb-2">
<div className="flex items-center space-x-3">
<i className="fas fa-sun text-[#00ffcc]"></i>
<span className="text-white">Brightness</span>
</div>
<span className="text-white/60 text-sm">75%</span>
</div>
<input type="range" defaultValue="75" className="w-full h-1 bg-white/20 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#00ffcc]" />
</div>
</div>
</div>
{/* Notification Settings */}
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-4">Notifications</h4>
<div className="space-y-4">
<div className="flex items-center justify-between bg-black/20 p-4 rounded-lg">
<div className="flex items-center space-x-3">
<i className="fas fa-bell text-[#00ffcc]"></i>
<div>
<span className="text-white block">Sleep Reminders</span>
<span className="text-white/60 text-sm">Daily bedtime notifications</span>
</div>
</div>
<div className="w-12 h-6 bg-[#00ffcc] rounded-full relative cursor-pointer">
<div className="absolute right-1 top-1 w-4 h-4 bg-[#1a2634] rounded-full"></div>
</div>
</div>
<div className="flex items-center justify-between bg-black/20 p-4 rounded-lg">
<div className="flex items-center space-x-3">
<i className="fas fa-chart-line text-[#00ffcc]"></i>
<div>
<span className="text-white block">Sleep Stats</span>
<span className="text-white/60 text-sm">Weekly sleep report</span>
</div>
</div>
<div className="w-12 h-6 bg-white/20 rounded-full relative cursor-pointer">
<div className="absolute left-1 top-1 w-4 h-4 bg-white/60 rounded-full"></div>
</div>
</div>
</div>
</div>
{/* Audio Settings */}
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-4">Audio</h4>
<div className="space-y-4">
<div className="bg-black/20 p-4 rounded-lg">
<div className="flex items-center justify-between mb-4">
<div className="flex items-center space-x-3">
<i className="fas fa-music text-[#00ffcc]"></i>
<span className="text-white">Audio Quality</span>
</div>
<select className="bg-[#1a2634] text-white border-none rounded-lg px-3 py-2 text-sm">
<option>High (320kbps)</option>
<option>Medium (192kbps)</option>
<option>Low (128kbps)</option>
</select>
</div>
<div className="flex items-center justify-between">
<div className="flex items-center space-x-3">
<i className="fas fa-download text-[#00ffcc]"></i>
<span className="text-white">Download Quality</span>
</div>
<select className="bg-[#1a2634] text-white border-none rounded-lg px-3 py-2 text-sm">
<option>High (320kbps)</option>
<option>Medium (192kbps)</option>
<option>Low (128kbps)</option>
</select>
</div>
</div>
<div className="flex items-center justify-between bg-black/20 p-4 rounded-lg">
<div className="flex items-center space-x-3">
<i className="fas fa-volume-up text-[#00ffcc]"></i>
<span className="text-white">Crossfade</span>
</div>
<div className="w-12 h-6 bg-[#00ffcc] rounded-full relative cursor-pointer">
<div className="absolute right-1 top-1 w-4 h-4 bg-[#1a2634] rounded-full"></div>
</div>
</div>
</div>
</div>
{/* Sleep Tracking */}
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-4">Sleep Tracking</h4>
<div className="space-y-4">
<div className="flex items-center justify-between bg-black/20 p-4 rounded-lg">
<div className="flex items-center space-x-3">
<i className="fas fa-bed text-[#00ffcc]"></i>
<div>
<span className="text-white block">Auto Sleep Detection</span>
<span className="text-white/60 text-sm">Track sleep automatically</span>
</div>
</div>
<div className="w-12 h-6 bg-[#00ffcc] rounded-full relative cursor-pointer">
<div className="absolute right-1 top-1 w-4 h-4 bg-[#1a2634] rounded-full"></div>
</div>
</div>
<div className="bg-black/20 p-4 rounded-lg">
<div className="flex items-center justify-between mb-2">
<div className="flex items-center space-x-3">
<i className="fas fa-clock text-[#00ffcc]"></i>
<span className="text-white">Sleep Goal</span>
</div>
<span className="text-white/60 text-sm">8 hours</span>
</div>
<input type="range" defaultValue="80" className="w-full h-1 bg-white/20 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#00ffcc]" />
</div>
</div>
</div>
{/* Account Settings */}
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-4">Account</h4>
<div className="space-y-4">
<div className="bg-black/20 p-4 rounded-lg">
<div className="flex items-center space-x-4">
<div className="w-12 h-12 rounded-full bg-[#00ffcc] flex items-center justify-center">
<i className="fas fa-user text-[#1a2634] text-xl"></i>
</div>
<div>
<h5 className="text-white font-medium">Sarah Johnson</h5>
<p className="text-white/60 text-sm">Premium Member</p>
</div>
</div>
</div>
<button className="w-full bg-white/10 text-white py-3 rounded-lg font-medium hover:bg-white/20 !rounded-button">
<i className="fas fa-sign-out-alt mr-2"></i>
Sign Out
</button>
</div>
</div>
{/* Storage Settings */}
<div>
<h4 className="text-[#00ffcc] text-lg font-medium mb-4">Storage</h4>
<div className="bg-black/20 p-4 rounded-lg">
<div className="flex justify-between items-center mb-2">
<span className="text-white">Used Storage</span>
<span className="text-white/60">1.2 GB / 5 GB</span>
</div>
<div className="h-2 bg-white/20 rounded-full overflow-hidden mb-4">
<div className="h-full bg-[#00ffcc] w-[24%]"></div>
</div>
<button className="w-full bg-white/10 text-white py-2 rounded-lg text-sm hover:bg-white/20 !rounded-button">
Clear Cache
</button>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
{/* Click outside to close menu */}
<div
onClick={() => {
const menu = document.getElementById('featureMenu');
const overlay = document.getElementById('menuOverlay');
if (menu && !menu.classList.contains('hidden')) {
menu.classList.add('hidden');
}
if (overlay) {
overlay.classList.add('hidden');
}
}}
className="fixed inset-0 z-30 hidden"
id="menuOverlay"
></div>
{/* Tab Bar */}
<div className="fixed bottom-0 w-full bg-[#1a2634]/80 backdrop-blur-sm border-t border-[#2a3844] px-2 py-2 grid grid-cols-5 z-40">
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
{/* Timer Modal Dialog */}
{showTimerDialog && (
<div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] flex items-center justify-center">
<div className="bg-[#2a3844] rounded-2xl p-6 mx-4 w-full max-w-md">
<div className="flex justify-between items-center mb-6">
<h3 className="text-white text-lg font-medium">Set Sleep Timer</h3>
<button
onClick={() => setShowTimerDialog(false)}
className="text-white/60 hover:text-white !rounded-button"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
<div className="space-y-6">
{/* Timer Presets */}
<div className="grid grid-cols-3 gap-3">
{[15, 30, 45, 60, 90].map((minutes) => (
<button
key={minutes}
onClick={() => handleSetTimer(minutes)}
className="bg-white/10 text-white py-3 px-4 rounded-lg hover:bg-[#00ffcc] hover:text-[#1a2634] transition-colors !rounded-button"
>
{minutes} min
</button>
))}
<button className="bg-white/10 text-white py-3 px-4 rounded-lg hover:bg-[#00ffcc] hover:text-[#1a2634] transition-colors !rounded-button">
Custom
</button>
</div>
{/* Custom Timer Input - Initially hidden */}
<div className="hidden">
<div className="flex items-center space-x-3">
<input
type="number"
min="1"
max="480"
placeholder="Enter minutes"
className="flex-1 bg-black/20 text-white px-4 py-3 rounded-lg border-none focus:ring-2 focus:ring-[#00ffcc]"
/>
<button className="bg-[#00ffcc] text-[#1a2634] px-6 py-3 rounded-lg font-medium !rounded-button">
Set
</button>
</div>
</div>
{/* Timer Status */}
{timer && (
<div className="bg-black/20 p-4 rounded-xl text-center">
<div className="text-[#00ffcc] mb-2">
<i className="fas fa-clock text-2xl"></i>
</div>
<p className="text-white font-medium">Timer Active</p>
<p className="text-white/60 text-sm">{timer} minutes remaining</p>
<button
onClick={() => {
setTimer(null);
if (audioRef.current) {
audioRef.current.volume = 1;
}
setShowTimerDialog(false);
setToastMessage('Sleep timer cancelled');
setShowToast(true);
setTimeout(() => setShowToast(false), 2000);
}}
className="mt-3 bg-white/10 text-white px-4 py-2 rounded-lg text-sm hover:bg-white/20 !rounded-button"
>
Cancel Timer
</button>
</div>
)}
</div>
</div>
</div>
)}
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
onClick={() => {
setIsFavorite(!isFavorite);
handleSaveTrack(currentTrack.id);
}}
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
{[15, 30, 60, 120].map((minutes) => (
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
This night sound track features carefully recorded {currentTrack.name.split(' ')[0].toLowerCase()} sounds that create a peaceful ambient environment. The natural soundscape is designed to mask disruptive noises and create ideal conditions for deep, restful sleep.
</p>
</div>
<div>
<h4 className="text-[#00ffcc] text-sm font-medium mb-2">Sleep Benefits</h4>
<ul className="text-white/80 text-sm space-y-2">
<li className="flex items-start">
<i className="fas fa-check-circle text-[#00ffcc] mt-1 mr-2"></i>
<span>Creates a consistent sound environment that masks disruptive noises</span>
</li>
<li className="flex items-start">
<i className="fas fa-check-circle text-[#00ffcc] mt-1 mr-2"></i>
<span>Helps reduce the time it takes to fall asleep</span>
</li>
<li className="flex items-start">
<i className="fas fa-check-circle text-[#00ffcc] mt-1 mr-2"></i>
<span>Promotes deeper, more restful sleep cycles</span>
</li>
<li className="flex items-start">
<i className="fas fa-check-circle text-[#00ffcc] mt-1 mr-2"></i>
<span>Reduces nighttime awakenings and improves sleep continuity</span>
</li>
</ul>
</div>
<div>
<h4 className="text-[#00ffcc] text-sm font-medium mb-2">Recording Information</h4>
<div className="grid grid-cols-2 gap-4">
<div className="bg-black/20 rounded-lg p-3">
<i className="fas fa-microphone text-[#00ffcc] mb-2"></i>
<p className="text-white/80 text-sm">High-Definition Recording</p>
</div>
<div className="bg-black/20 rounded-lg p-3">
<i className="fas fa-sliders-h text-[#00ffcc] mb-2"></i>
<p className="text-white/80 text-sm">Balanced EQ Profile</p>
</div>
<div className="bg-black/20 rounded-lg p-3">
<i className="fas fa-wave-square text-[#00ffcc] mb-2"></i>
<p className="text-white/80 text-sm">Binaural Processing</p>
</div>
<div className="bg-black/20 rounded-lg p-3">
<i className="fas fa-filter text-[#00ffcc] mb-2"></i>
<p className="text-white/80 text-sm">Noise Reduction</p>
</div>
</div>
</div>
<div>
<h4 className="text-[#00ffcc] text-sm font-medium mb-2">Listening Instructions</h4>
<div className="space-y-3 text-white/80 text-sm">
<p className="flex items-start">
<i className="fas fa-headphones text-[#00ffcc] mt-1 mr-2"></i>
<span>Use headphones or a quality speaker for optimal experience</span>
</p>
<p className="flex items-start">
<i className="fas fa-volume-down text-[#00ffcc] mt-1 mr-2"></i>
<span>Play at a comfortable volume - loud enough to mask disturbances but not distracting</span>
</p>
<p className="flex items-start">
<i className="fas fa-moon text-[#00ffcc] mt-1 mr-2"></i>
<span>Use consistently as part of your bedtime routine</span>
</p>
<p className="flex items-start">
<i className="fas fa-bed text-[#00ffcc] mt-1 mr-2"></i>
<span>Create a comfortable sleep environment free from other distractions</span>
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
<p className="text-white/80 text-sm">This has completely transformed my sleep quality. I fall asleep faster and stay asleep all night.</p>
<p className="text-white/40 text-xs mt-1">Michael R. • 2 days ago</p>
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
<p className="text-white/80 text-sm">Perfect for drowning out my noisy neighbors. The sound quality is excellent and very realistic.</p>
<p className="text-white/40 text-xs mt-1">Sarah J. • 1 week ago</p>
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
<input type="radio" name="quality" className="w-5 h-5 accent-[#00ffcc]" defaultChecked />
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
setToastMessage('Download completed successfully!');
setShowToast(true);
setTimeout(() => setShowToast(false), 2000);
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
<h3 className="text-white text-lg font-medium">Share Night Sound</h3>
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
setToastMessage('Link copied to clipboard!');
setShowToast(true);
setTimeout(() => setShowToast(false), 2000);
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
