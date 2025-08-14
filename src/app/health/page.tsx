"use client";
// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useEffect } from 'react';
import * as echarts from 'echarts';
import Link from 'next/link';

const App: React.FC = () => {
const [selectedTheme, setSelectedTheme] = useState<string>('Physical Health');
const [timeRange, setTimeRange] = useState<'week' | 'month'>('week');
interface TransformationState {
isOpen: boolean;
selectedOption: string;
processing: boolean;
progress: number;
result: string;
}
interface FavoriteAffirmation {
id: string;
text: string;
timestamp: string;
}
const [uploadedFiles, setUploadedFiles] = useState<Array<{name: string, type: string, date: string}>>([
{ name: 'Blood Test Results.pdf', type: 'pdf', date: '2025-05-28' },
{ name: 'Medical Scan Report.png', type: 'png', date: '2025-05-30' }
]);
const [favoriteAffirmations, setFavoriteAffirmations] = useState<FavoriteAffirmation[]>([]);
const [showFavorites, setShowFavorites] = useState<boolean>(false);
const [showToast, setShowToast] = useState<boolean>(false);
const [toastMessage, setToastMessage] = useState<string>('');
const [showNotifications, setShowNotifications] = useState<boolean>(false);
useEffect(() => {
const handleNotificationClick = () => {
setShowNotifications(!showNotifications);
};
const handleClickOutside = (event: MouseEvent) => {
const panel = document.getElementById('notification-panel');
const bell = document.getElementById('notification-bell');
if (panel && bell && !panel.contains(event.target as Node) && !bell.contains(event.target as Node)) {
setShowNotifications(false);
}
};
const bell = document.getElementById('notification-bell');
const markAllRead = document.getElementById('mark-all-read');
bell?.addEventListener('click', handleNotificationClick);
document.addEventListener('mousedown', handleClickOutside);
markAllRead?.addEventListener('click', () => {
const notificationDots = document.querySelectorAll('#notification-panel .fa-circle');
notificationDots.forEach(dot => {
(dot as HTMLElement).className = 'fas fa-check-circle text-xs';
});
});
return () => {
bell?.removeEventListener('click', handleNotificationClick);
document.removeEventListener('mousedown', handleClickOutside);
markAllRead?.removeEventListener('click', () => {});
};
}, [showNotifications]);
useEffect(() => {
const panel = document.getElementById('notification-panel');
if (panel) {
panel.style.display = showNotifications ? 'block' : 'none';
}
}, [showNotifications]);
const [activeAffirmation, setActiveAffirmation] = useState<string>('');
const handleSaveAsFavorite = () => {
const newFavorite: FavoriteAffirmation = {
id: Date.now().toString(),
text: customAffirmation,
timestamp: new Date().toISOString()
};
setFavoriteAffirmations(prev => [...prev, newFavorite]);
setToastMessage('Affirmation saved to favorites!');
setShowToast(true);
setTimeout(() => setShowToast(false), 3000);
};
const handleApplyAffirmation = () => {
setActiveAffirmation(customAffirmation);
setToastMessage('Affirmation applied successfully!');
setShowToast(true);
setTimeout(() => setShowToast(false), 3000);
};
const removeFavorite = (id: string) => {
setFavoriteAffirmations(prev => prev.filter(item => item.id !== id));
setToastMessage('Affirmation removed from favorites');
setShowToast(true);
setTimeout(() => setShowToast(false), 3000);
};
const [dragActive, setDragActive] = useState<boolean>(false);
const [transformation, setTransformation] = useState<TransformationState>({
isOpen: false,
selectedOption: 'extract',
processing: false,
progress: 0,
result: ''
});
const [reminderTime, setReminderTime] = useState<string>('08:00');
const [reminderFrequency, setReminderFrequency] = useState<string>('daily');
const [customAffirmation, setCustomAffirmation] = useState<string>('I am healthy, strong, and healing every day. My body is restoring itself to perfect balance.');
const [reportsEnabled, setReportsEnabled] = useState<boolean>(true);
const [affirmationsEnabled, setAffirmationsEnabled] = useState<boolean>(true);
// Handle file drop
const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
e.preventDefault();
e.stopPropagation();
if (e.type === 'dragenter' || e.type === 'dragover') {
setDragActive(true);
} else if (e.type === 'dragleave') {
setDragActive(false);
}
};
const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
e.preventDefault();
e.stopPropagation();
setDragActive(false);
if (e.dataTransfer.files && e.dataTransfer.files[0]) {
// Handle the file upload
const newFile = {
name: e.dataTransfer.files[0].name,
type: e.dataTransfer.files[0].name.split('.').pop() || '',
date: new Date().toISOString().split('T')[0]
};
setUploadedFiles([...uploadedFiles, newFile]);
}
};
const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
if (e.target.files && e.target.files[0]) {
const newFile = {
name: e.target.files[0].name,
type: e.target.files[0].name.split('.').pop() || '',
date: new Date().toISOString().split('T')[0]
};
setUploadedFiles([...uploadedFiles, newFile]);
}
};
// Initialize mood chart
useEffect(() => {
const chartDom = document.getElementById('mood-chart');
if (chartDom) {
const myChart = echarts.init(chartDom);
const getChartData = () => {
if (timeRange === 'week') {
return {
xAxisData: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
seriesData: [6.5, 7.2, 6.8, 8.1, 7.9, 8.5, 9.2]
};
} else {
const dates = Array.from({length: 30}, (_, i) => {
const date = new Date();
date.setDate(date.getDate() - (29 - i));
return `${date.getMonth() + 1}/${date.getDate()}`;
});
return {
xAxisData: dates,
seriesData: Array.from({length: 30}, () => (Math.random() * 3 + 6).toFixed(1))
};
}
};
const { xAxisData, seriesData } = getChartData();
const option = {
color: ['#2dd4bf'],
tooltip: {
trigger: 'axis',
formatter: '{b}: {c}',
backgroundColor: 'rgba(17, 24, 39, 0.9)',
borderColor: '#374151',
textStyle: {
color: '#e5e7eb'
}
},
grid: {
left: '3%',
right: '4%',
bottom: '3%',
top: '10%',
containLabel: true
},
xAxis: {
type: 'category',
boundaryGap: false,
data: xAxisData,
axisLine: {
lineStyle: {
color: '#4b5563'
}
},
axisLabel: {
color: '#9ca3af',
interval: timeRange === 'month' ? 4 : 0
}
},
yAxis: {
type: 'value',
min: 0,
max: 10,
name: 'Mood Score',
axisLine: {
lineStyle: {
color: '#4b5563'
}
},
axisLabel: {
color: '#9ca3af'
},
splitLine: {
lineStyle: {
color: '#374151'
}
}
},
series: [
{
name: 'Mood',
type: 'line',
smooth: true,
lineStyle: {
width: 3,
shadowColor: 'rgba(0,0,0,0.2)',
shadowBlur: 10
},
data: seriesData,
areaStyle: {
opacity: 0.3,
color: {
type: 'linear',
x: 0,
y: 0,
x2: 0,
y2: 1,
colorStops: [
{ offset: 0, color: '#91cc75' },
{ offset: 1, color: 'rgba(145, 204, 117, 0.1)' }
]
}
}
}
]
};
myChart.setOption(option);
const handleResize = () => {
myChart.resize();
};
window.addEventListener('resize', handleResize);
return () => {
window.removeEventListener('resize', handleResize);
myChart.dispose();
};
}
}, [timeRange]);
// File type icon mapping
const getFileIcon = (type: string) => {
switch(type.toLowerCase()) {
case 'pdf':
return <i className="fas fa-file-pdf text-red-500"></i>;
case 'png':
case 'jpg':
case 'jpeg':
return <i className="fas fa-file-image text-blue-500"></i>;
case 'doc':
case 'docx':
return <i className="fas fa-file-word text-indigo-500"></i>;
default:
return <i className="fas fa-file text-gray-500"></i>;
}
};
return (
<div className="bg-gray-900 min-h-screen text-gray-100 relative pb-16">
{/* Nav Bar */}
<div className="bg-gray-800 border-b border-gray-700 fixed top-0 w-full z-10 px-4 py-3 flex justify-between items-center">
<div className="flex items-center">
<Link href="/dashboard?tab=deep" className="text-white hover:text-teal-400 mr-4 no-underline">
    <i className="fas fa-arrow-left text-xl"></i>
</Link>
<i className="fas fa-heartbeat text-teal-400 text-xl mr-2"></i>
<h1 className="font-semibold text-lg text-teal-400">Health Affirmation Hub</h1>
</div>
<div className="flex items-center">
<div className="relative">
<button id="notification-bell" className="p-2 relative cursor-pointer">
<i className="fas fa-bell text-gray-300"></i>
<span className="absolute top-1 right-1 bg-red-500 rounded-full w-2 h-2"></span>
</button>
<div id="notification-panel" className="absolute right-0 mt-2 w-80 bg-gray-800 rounded-xl shadow-lg border border-gray-700 overflow-hidden hidden">
<div className="p-3 border-b border-gray-700">
<div className="flex justify-between items-center">
<h3 className="text-sm font-medium text-gray-200">Notifications</h3>
<button id="mark-all-read" className="text-xs text-teal-400 hover:text-teal-300">Mark all as read</button>
</div>
</div>
<div className="max-h-96 overflow-y-auto">
<div className="p-3 border-b border-gray-700 hover:bg-gray-700 transition-colors">
<div className="flex items-start">
<div className="w-8 h-8 bg-teal-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
<i className="fas fa-file-medical text-teal-400"></i>
</div>
<div className="ml-3 flex-1">
<p className="text-sm text-gray-200">Your latest blood test results have been processed</p>
<p className="text-xs text-gray-400 mt-1">2 hours ago</p>
</div>
<button className="text-gray-400 hover:text-gray-300">
<i className="fas fa-circle text-xs"></i>
</button>
</div>
</div>
<div className="p-3 border-b border-gray-700 hover:bg-gray-700 transition-colors">
<div className="flex items-start">
<div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
<i className="fas fa-bell text-blue-400"></i>
</div>
<div className="ml-3 flex-1">
<p className="text-sm text-gray-200">Time for your daily affirmation practice</p>
<p className="text-xs text-gray-400 mt-1">5 hours ago</p>
</div>
<button className="text-gray-400 hover:text-gray-300">
<i className="fas fa-circle text-xs"></i>
</button>
</div>
</div>
<div className="p-3 border-b border-gray-700 hover:bg-gray-700 transition-colors">
<div className="flex items-start">
<div className="w-8 h-8 bg-purple-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
<i className="fas fa-star text-purple-400"></i>
</div>
<div className="ml-3 flex-1">
<p className="text-sm text-gray-200">You've achieved a 7-day streak!</p>
<p className="text-xs text-gray-400 mt-1">1 day ago</p>
</div>
<button className="text-gray-400 hover:text-gray-300">
<i className="fas fa-check-circle text-xs"></i>
</button>
</div>
</div>
</div>
<div className="p-3 bg-gray-800">
<a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/042995e1-a035-4038-91c8-98accb824799" data-readdy="true">
<button className="w-full text-center text-sm text-teal-400 hover:text-teal-300">View All Notifications</button>
</a>
</div>
</div>
</div>
<div className="w-8 h-8 rounded-full bg-gray-700 ml-3 overflow-hidden flex items-center justify-center">
<i className="fas fa-user text-teal-400"></i>
</div>
</div>
</div>
{/* Main Content */}
<div className="pt-16 px-4">
{/* Welcome Banner */}
<div className="mt-4 mb-6 bg-gray-800 rounded-xl shadow-md border border-gray-700 p-4 relative overflow-hidden">
<div className="relative z-10">
<h2 className="font-semibold text-xl mb-1 text-gray-100">Welcome back, Emily</h2>
<p className="text-sm text-gray-400">Today is a perfect day for positive affirmations</p>
<a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/45dc32b9-37ac-4447-ab8a-1c14edfb83c0" data-readdy="true" className="inline-block">
<button className="mt-3 bg-teal-500 text-white py-2 px-4 rounded-lg text-sm font-medium shadow-lg hover:bg-teal-600 transition-colors !rounded-button cursor-pointer">
<i className="fas fa-play mr-2"></i>Start Today's Practice
</button>
</a>
</div>
<div className="absolute right-0 top-0 h-full w-1/3 opacity-20">
<img
src="https://readdy.ai/api/search-image?query=Abstract%20peaceful%20blue%20and%20green%20watercolor%20pattern%2C%20gentle%20flowing%20shapes%2C%20calming%20wellness%20concept%2C%20soft%20gradient%2C%20minimalist%20design%2C%20healing%20energy%20visualization%2C%20tranquil%20composition%2C%20soothing%20color%20palette%2C%20mindfulness%20illustration%2C%20serene%20background&width=200&height=200&seq=1&orientation=squarish"
alt="Decorative pattern"
className="h-full w-full object-cover object-top"
/>
</div>
</div>
{/* Upload Section */}
<div className="mb-6">
<h2 className="font-semibold text-lg mb-3 text-gray-100">Upload Health Reports</h2>
<div
className={`border-2 border-dashed rounded-xl p-6 text-center ${dragActive ? 'border-teal-400 bg-gray-800' : 'border-gray-600'}`}
onDragEnter={handleDrag}
onDragLeave={handleDrag}
onDragOver={handleDrag}
onDrop={handleDrop}
>
<i className="fas fa-cloud-upload-alt text-4xl text-teal-400 mb-3"></i>
<p className="mb-2 font-medium text-gray-200">Drag and drop your health reports here</p>
<p className="text-sm text-gray-400 mb-4">Supported formats: PDF, JPEG, PNG, DOC</p>
<label className="bg-gray-700 border border-teal-400 text-teal-400 py-2 px-4 rounded-lg text-sm font-medium shadow-sm hover:bg-gray-600 transition-colors cursor-pointer !rounded-button">
<input type="file" className="hidden" onChange={handleFileInput} />
<i className="fas fa-plus mr-2"></i>Select Files
</label>
<p className="mt-3 text-xs text-gray-400">Maximum file size: 10MB</p>
</div>
</div>
{/* Uploaded Reports */}
{uploadedFiles.length > 0 && (
<div className="mb-6 bg-gray-800 rounded-xl shadow-md border border-gray-700 p-4">
<div className="flex justify-between items-center mb-3">
<h2 className="font-semibold text-lg text-gray-100">Your Reports</h2>
<span className="text-xs bg-red-900 text-red-300 px-2 py-1 rounded-full flex items-center">
<i className="fas fa-shield-alt mr-1"></i>Screenshot Protected
</span>
</div>
<div className="space-y-3">
{uploadedFiles.map((file, index) => (
<div key={index} className="flex items-center justify-between border-b border-gray-700 pb-3">
<div className="flex items-center">
<div className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center mr-3">
{getFileIcon(file.type)}
</div>
<div>
<p className="font-medium text-sm">{file.name}</p>
<p className="text-xs text-gray-500">Uploaded on {file.date}</p>
</div>
</div>
<button
onClick={() => setTransformation(prev => ({ ...prev, isOpen: true }))}
className="bg-teal-500 text-white py-1.5 px-3 rounded-lg text-xs font-medium shadow-sm hover:bg-teal-600 transition-colors !rounded-button cursor-pointer"
>
<i className="fas fa-magic mr-1"></i>Transform
</button>
</div>
))}
</div>
{/* Transformed Reports Section */}
<div className="mt-6 pt-4 border-t border-gray-700">
<div className="flex justify-between items-center mb-4">
<h3 className="font-medium text-gray-100">Transformed Reports</h3>
<span className="text-xs text-teal-400">Last updated: Today</span>
</div>
{/* Preview Cards */}
<div className="space-y-4">
<div className="bg-gray-700 rounded-xl p-4">
<div className="flex items-center justify-between mb-3">
<div className="flex items-center">
<div className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center mr-3">
<i className="fas fa-file-alt text-teal-400"></i>
</div>
<div>
<h4 className="text-sm font-medium text-gray-200">Blood Test Results - Summary</h4>
<p className="text-xs text-gray-400">Transformed on June 1, 2025</p>
</div>
</div>
<button className="text-gray-400 hover:text-gray-200 cursor-pointer">
<i className="fas fa-expand-alt"></i>
</button>
</div>
<div className="bg-gray-800 rounded-lg p-3 text-sm text-gray-300">
Your blood test results show excellent health markers. All key metrics including cholesterol, blood sugar, and vitamin levels are within optimal ranges. Your immune system indicators are particularly strong, suggesting robust health.
</div>
</div>
<div className="bg-gray-700 rounded-xl p-4">
<div className="flex items-center justify-between mb-3">
<div className="flex items-center">
<div className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center mr-3">
<i className="fas fa-comment-dots text-teal-400"></i>
</div>
<div>
<h4 className="text-sm font-medium text-gray-200">Medical Scan - Affirmations</h4>
<p className="text-xs text-gray-400">Transformed on June 1, 2025</p>
</div>
</div>
<button className="text-gray-400 hover:text-gray-200 cursor-pointer">
<i className="fas fa-expand-alt"></i>
</button>
</div>
<div className="space-y-2">
<div className="bg-gray-800 rounded-lg p-3 text-sm text-gray-300">
My body is functioning perfectly and maintaining optimal health.
</div>
<div className="bg-gray-800 rounded-lg p-3 text-sm text-gray-300">
I am grateful for my strong and resilient body that maintains perfect balance.
</div>
<div className="bg-gray-800 rounded-lg p-3 text-sm text-gray-300">
Every cell in my body radiates with vibrant health and vitality.
</div>
</div>
</div>
</div>
{/* Health Score Card */}
<div className="bg-gray-700 rounded-xl p-4 mt-4 mb-4">
<div className="flex justify-between items-center mb-3">
<span className="text-sm text-gray-300">Overall Health Score</span>
<span className="text-teal-400 font-semibold">92/100</span>
</div>
<div className="h-2 bg-gray-600 rounded-full overflow-hidden">
<div className="h-full bg-teal-500 rounded-full" style={{ width: '92%' }}></div>
</div>
</div>
{/* Key Metrics */}
<div className="grid grid-cols-2 gap-3 mb-4">
<div className="bg-gray-700 rounded-xl p-3">
<div className="flex items-center mb-2">
<i className="fas fa-heartbeat text-red-400 mr-2"></i>
<span className="text-sm text-gray-300">Heart Rate</span>
</div>
<p className="text-lg font-semibold text-white">72 <span className="text-sm text-gray-400">bpm</span></p>
<p className="text-xs text-teal-400">Perfect range</p>
</div>
<div className="bg-gray-700 rounded-xl p-3">
<div className="flex items-center mb-2">
<i className="fas fa-tint text-blue-400 mr-2"></i>
<span className="text-sm text-gray-300">Blood Pressure</span>
</div>
<p className="text-lg font-semibold text-white">120/80</p>
<p className="text-xs text-teal-400">Optimal</p>
</div>
</div>
{/* Health Summary */}
<div className="bg-gray-700 rounded-xl p-4">
<h4 className="text-sm font-medium text-gray-300 mb-3">Your Health Summary</h4>
<div className="space-y-2">
<div className="flex items-center text-sm">
<i className="fas fa-check-circle text-teal-400 mr-2"></i>
<p className="text-gray-200">All vital signs are within healthy range</p>
</div>
<div className="flex items-center text-sm">
<i className="fas fa-check-circle text-teal-400 mr-2"></i>
<p className="text-gray-200">Blood work shows excellent cholesterol levels</p>
</div>
<div className="flex items-center text-sm">
<i className="fas fa-check-circle text-teal-400 mr-2"></i>
<p className="text-gray-200">Immune system functioning optimally</p>
</div>
</div>
<div className="mt-4 pt-3 border-t border-gray-600">
<p className="text-sm text-gray-300">
<i className="fas fa-star text-yellow-400 mr-2"></i>
Your health is in great condition! Keep maintaining your healthy lifestyle.
</p>
</div>
</div>
</div>
</div>
)}
{/* Affirmation Customization */}
<div className="mb-6 bg-gray-800 rounded-xl shadow-md border border-gray-700 p-4">
<h2 className="font-semibold text-lg mb-3 text-gray-100">Customize Your Affirmations</h2>
<div className="mb-4">
<label className="block text-sm font-medium text-gray-300 mb-1">Theme</label>
<div className="flex overflow-x-auto space-x-2 pb-2">
{['Physical Health', 'Mental Wellness', 'Recovery', 'Self-Love', 'Confidence'].map((theme) => (
<button
key={theme}
onClick={() => setSelectedTheme(theme)}
className={`py-1.5 px-3 rounded-full text-sm whitespace-nowrap cursor-pointer ${
selectedTheme === theme
? 'bg-teal-500 text-white'
: 'bg-gray-700 text-white/80'
} !rounded-button`}
>
{theme}
</button>
))}
</div>
</div>
<div className="mb-4">
<label className="block text-sm font-medium text-gray-300 mb-1">Your Affirmation</label>
<textarea
className={`w-full border border-gray-600 rounded-lg p-3 text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none bg-gray-700 text-gray-100 ${activeAffirmation === customAffirmation ? 'ring-2 ring-teal-500' : ''}`}
rows={3}
value={customAffirmation}
onChange={(e) => setCustomAffirmation(e.target.value)}
></textarea>
{activeAffirmation === customAffirmation && (
<div className="mt-1 flex items-center">
<span className="text-xs bg-teal-500 text-white px-2 py-0.5 rounded-full">Active</span>
</div>
)}
</div>
<div className="bg-gray-700 rounded-lg p-3 mb-4">
<p className="text-sm text-teal-300 font-medium mb-2">
<i className="fas fa-lightbulb mr-2 text-teal-400"></i>AI Suggestions
</p>
<div className="space-y-2">
<div className="bg-gray-800 rounded-lg p-2 text-sm border border-gray-600 text-gray-300">
My body is perfectly healthy and functioning optimally.
</div>
<div className="bg-gray-800 rounded-lg p-2 text-sm border border-gray-600 text-gray-300">
I am grateful for my strong immune system and natural healing abilities.
</div>
</div>
</div>
<div className="space-y-4">
<div className="flex justify-between">
<button
onClick={handleSaveAsFavorite}
className="bg-gray-700 text-white/80 py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-600 transition-colors !rounded-button cursor-pointer"
>
<i className={`${favoriteAffirmations.some(fav => fav.text === customAffirmation) ? 'fas' : 'far'} fa-heart mr-2`}></i>
Save as Favorite
</button>
<button
id="apply-affirmation-button"
onClick={handleApplyAffirmation}
className="bg-teal-500 text-white py-2 px-4 rounded-lg text-sm font-medium shadow-sm hover:bg-teal-600 transition-colors !rounded-button cursor-pointer"
>
Apply Affirmation
</button>
</div>
<button
onClick={() => setShowFavorites(!showFavorites)}
className="w-full text-left text-sm text-gray-300 hover:text-gray-200 transition-colors flex items-center"
>
<i className="fas fa-chevron-right text-xs mr-2 transition-transform duration-200" style={{ transform: showFavorites ? 'rotate(90deg)' : 'none' }}></i>
My Favorite Affirmations ({favoriteAffirmations.length})
</button>
{showFavorites && favoriteAffirmations.length > 0 && (
<div className="space-y-2">
{favoriteAffirmations.map(favorite => (
<div key={favorite.id} className="bg-gray-700 rounded-lg p-3 flex justify-between items-start">
<div className="flex-1 mr-3">
<p className={`text-sm ${activeAffirmation === favorite.text ? 'text-teal-300' : 'text-gray-200'}`}>
{favorite.text}
{activeAffirmation === favorite.text && (
<span className="ml-2 text-xs bg-teal-500 text-white px-1.5 py-0.5 rounded-full">Active</span>
)}
</p>
<p className="text-xs text-gray-400 mt-1">
{new Date(favorite.timestamp).toLocaleDateString()}
</p>
</div>
<div className="flex space-x-2">
<button
onClick={() => setCustomAffirmation(favorite.text)}
className="text-teal-400 hover:text-teal-300 transition-colors"
>
<i className="fas fa-pen text-xs"></i>
</button>
<button
onClick={() => removeFavorite(favorite.id)}
className="text-red-400 hover:text-red-300 transition-colors"
>
<i className="fas fa-trash-alt text-xs"></i>
</button>
</div>
</div>
))}
</div>
)}
</div>
</div>
{/* Notification Settings */}
<div className="mb-6 bg-gray-800 rounded-xl shadow-md border border-gray-700 p-4">
<h2 className="font-semibold text-lg mb-3 text-gray-100">Reminder Settings</h2>
<div className="mb-4">
<label className="block text-sm font-medium text-gray-300 mb-1">Reminder Time</label>
<input
type="time"
className="border border-gray-600 rounded-lg p-2 w-full bg-gray-700 text-gray-100"
value={reminderTime}
onChange={(e) => setReminderTime(e.target.value)}
/>
</div>
<div className="mb-4">
<label className="block text-sm font-medium text-gray-300 mb-1">Frequency</label>
<div className="relative">
<select
className="border border-gray-600 rounded-lg p-2 w-full bg-gray-700 text-gray-100 appearance-none"
value={reminderFrequency}
onChange={(e) => setReminderFrequency(e.target.value)}
>
<option value="daily">Daily</option>
<option value="twice-daily">Twice Daily</option>
<option value="hourly">Every Hour</option>
<option value="random">Random</option>
</select>
<div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
<i className="fas fa-chevron-down text-xs"></i>
</div>
</div>
</div>
<div className="flex space-x-3 mb-4">
<div className="flex-1">
<div className="flex items-center justify-between">
<label className="block text-sm font-medium text-gray-300">Positive Reports</label>
<div className="relative inline-block w-12 align-middle select-none">
<input type="checkbox" id="toggle-reports" checked={reportsEnabled} className="sr-only" readOnly />
<div
onClick={() => setReportsEnabled(!reportsEnabled)}
className="block w-12 h-7 rounded-full bg-gray-600 cursor-pointer"
>
<div className={`absolute left-1 top-1 bg-white w-5 h-5 rounded-full transition-transform duration-300 ease-in-out transform ${reportsEnabled ? 'translate-x-5' : 'translate-x-0'}`}></div>
</div>
</div>
</div>
</div>
<div className="flex-1">
<div className="flex items-center justify-between">
<label className="block text-sm font-medium text-gray-300">Affirmations</label>
<div className="relative inline-block w-12 align-middle select-none">
<input type="checkbox" id="toggle-affirmations" checked={affirmationsEnabled} className="sr-only" readOnly />
<div
onClick={() => setAffirmationsEnabled(!affirmationsEnabled)}
className="block w-12 h-7 rounded-full bg-gray-600 cursor-pointer"
>
<div className={`absolute left-1 top-1 bg-white w-5 h-5 rounded-full transition-transform duration-300 ease-in-out transform ${affirmationsEnabled ? 'translate-x-5' : 'translate-x-0'}`}></div>
</div>
</div>
</div>
</div>
</div>
<div className="bg-gray-700 rounded-lg p-3 mb-4">
<p className="text-sm text-gray-300 font-medium mb-2">
<i className="fas fa-bell mr-2 text-teal-400"></i>Preview
</p>
<div className="bg-gray-800 rounded-lg p-3 border border-gray-600 flex items-start">
<div className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
<i className="fas fa-file-medical text-teal-400"></i>
</div>
<div>
<p className="font-medium text-sm text-gray-200">Your Blood Test Results</p>
<p className="text-xs text-gray-400 mt-1">All values are within normal range. Your health is excellent!</p>
</div>
</div>
</div>
<button
id="save-reminder-settings"
onClick={() => {
setToastMessage('Reminder settings saved successfully!');
setShowToast(true);
setTimeout(() => setShowToast(false), 3000);
}}
className="w-full bg-teal-500 text-white py-2 px-4 rounded-lg text-sm font-medium shadow-sm hover:bg-teal-600 transition-colors !rounded-button cursor-pointer">
Save Reminder Settings
</button>
</div>
{/* Progress Tracking */}
<div className="mb-6 bg-gray-800 rounded-xl shadow-md border border-gray-700 p-4">
<div className="flex justify-between items-center mb-3">
<h2 className="font-semibold text-lg text-gray-100">Mood Progress</h2>
<div className="flex space-x-2">
<button
onClick={() => setTimeRange('week')}
className={`py-1 px-2 rounded-lg text-xs font-medium !rounded-button cursor-pointer ${
timeRange === 'week' ? 'bg-teal-500 text-white' : 'bg-gray-900 text-white/70'
}`}
>
Week
</button>
<button
onClick={() => setTimeRange('month')}
className={`py-1 px-2 rounded-lg text-xs font-medium !rounded-button cursor-pointer ${
timeRange === 'month' ? 'bg-teal-500 text-white' : 'bg-gray-900 text-white/70'
}`}
>
Month
</button>
</div>
</div>
<div id="mood-chart" className="w-full h-48 mb-4"></div>
<div className="flex justify-between">
<div className="text-center">
<div className="w-8 h-8 rounded-full bg-teal-500 mx-auto flex items-center justify-center">
<i className="fas fa-arrow-up text-white text-xs"></i>
</div>
<p className="text-xs mt-1 text-gray-400">Improved</p>
</div>
<div className="text-center">
<div className="w-8 h-8 rounded-full bg-gray-700 text-teal-400 mx-auto flex items-center justify-center font-bold text-sm">7</div>
<p className="text-xs mt-1 text-gray-400">Day Streak</p>
</div>
<div className="text-center">
<div className="w-8 h-8 rounded-full bg-gray-700 text-yellow-400 mx-auto flex items-center justify-center">
<i className="fas fa-star text-xs"></i>
</div>
<p className="text-xs mt-1 text-gray-400">Achievements</p>
</div>
</div>
</div>
</div>
{/* Transform Modal */}
{transformation.isOpen && (
<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
<div className="bg-gray-800 rounded-xl w-full max-w-md p-4 shadow-xl border border-gray-700">
<div className="flex justify-between items-center mb-4">
<h3 className="text-lg font-semibold text-gray-100">Transform Health Report</h3>
<button
onClick={() => setTransformation(prev => ({ ...prev, isOpen: false }))}
className="text-gray-400 hover:text-gray-200 cursor-pointer"
>
<i className="fas fa-times"></i>
</button>
</div>
<div className="space-y-3 mb-4">
{[
{ id: 'summary', label: 'Generate Summary', icon: 'file-alt' },
{ id: 'affirmations', label: 'Convert to Affirmations', icon: 'comment-dots' }
].map(option => (
<button
key={option.id}
onClick={() => setTransformation(prev => ({ ...prev, selectedOption: option.id }))}
className={`w-full flex items-center p-3 rounded-lg border cursor-pointer ${
transformation.selectedOption === option.id
? 'bg-teal-500 border-teal-600 text-white'
: 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600'
} transition-colors !rounded-button`}
>
<i className={`fas fa-${option.icon} w-5`}></i>
<span className="ml-2">{option.label}</span>
{transformation.selectedOption === option.id && (
<i className="fas fa-check ml-auto"></i>
)}
</button>
))}
</div>
{transformation.processing && (
<div className="mb-4">
<div className="flex justify-between text-sm text-gray-400 mb-2">
<span>Processing...</span>
<span>{transformation.progress}%</span>
</div>
<div className="h-2 bg-gray-700 rounded-full overflow-hidden">
<div
className="h-full bg-teal-500 transition-all duration-300"
style={{ width: `${transformation.progress}%` }}
></div>
</div>
</div>
)}
{transformation.result && (
<div className="mb-4 p-3 bg-gray-700 rounded-lg border border-gray-600">
<h4 className="text-sm font-medium text-gray-300 mb-2">Preview</h4>
<p className="text-sm text-gray-400">{transformation.result}</p>
</div>
)}
<div className="flex space-x-3">
{!transformation.result ? (
<>
<button
onClick={() => setTransformation(prev => ({ ...prev, isOpen: false }))}
className="flex-1 py-2 px-4 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors !rounded-button cursor-pointer"
>
Cancel
</button>
<button
onClick={() => {
setTransformation(prev => ({ ...prev, processing: true, progress: 0 }));
const interval = setInterval(() => {
setTransformation(prev => {
if (prev.progress >= 100) {
clearInterval(interval);
return {
...prev,
processing: false,
result: 'Transformation completed successfully. Your health report has been processed according to your selected option.'
};
}
return { ...prev, progress: prev.progress + 10 };
});
}, 300);
}}
className="flex-1 py-2 px-4 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors !rounded-button cursor-pointer"
>
Apply Transformation
</button>
</>
) : (
<button
onClick={() => setTransformation(prev => ({ ...prev, isOpen: false }))}
className="w-full py-2 px-4 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors !rounded-button cursor-pointer"
>
OK
</button>
)}
</div>
</div>
</div>
)}
{/* Toast Notification */}
{showToast && (
<div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-lg shadow-lg border border-gray-700 flex items-center z-50">
<i className="fas fa-check-circle text-teal-400 mr-2"></i>
<span className="text-sm">{toastMessage}</span>
</div>
)}
{/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#1a2634] border-t border-[#2a3844] px-4 py-2 z-40">
        <div className="flex justify-around items-center">
          <Link href="/" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-home text-xl mb-1"></i>
            <span className="text-xs font-bold">Home</span>
          </Link>
          <Link href="/dashboard" className="flex flex-col items-center py-2 text-[#00ffcc] hover:text-[#00ffcc]/60 transition-colors duration-200 no-underline">
            <i className="fas fa-chart-bar text-xl mb-1"></i>
            <span className="text-xs font-bold">Dashboard</span>
          </Link>
          <a href="#" className="flex flex-col items-center py-2 text-amber-300 hover:text-amber-300/60 transition-colors duration-200 no-underline">
            <i className="fas fa-crown text-xl mb-1 drop-shadow-[0_0_3px_rgba(251,191,36,0.7)]"></i>
            <span className="text-xs drop-shadow-[0_0_3px_rgba(251,191,36,0.7)]">Premium</span>
          </a>
          <a href="#" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-route text-xl mb-1"></i>
            <span className="text-xs font-bold">Journey</span>
          </a>
          <a href="#" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-users text-xl mb-1"></i>
            <span className="text-xs font-bold">Community</span>
          </a>
        </div>
      </div>
</div>
);
};
export default App;
