"use client";
// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useEffect } from 'react';
import * as echarts from 'echarts';
import { EChartsOption } from 'echarts';

interface MoodAffirmations {
  [key: string]: { text: string; date: string }[];
}

const App: React.FC = () => {
// Add fade-in-out animation style
React.useEffect(() => {
const style = document.createElement('style');
style.textContent = `
@keyframes fadeInOut {
0% { opacity: 0; transform: translate(-50%, -20px); }
10% { opacity: 1; transform: translate(-50%, 0); }
90% { opacity: 1; transform: translate(-50%, 0); }
100% { opacity: 0; transform: translate(-50%, -20px); }
}
.animate-fade-in-out {
animation: fadeInOut 3s ease-in-out forwards;
}
`;
document.head.appendChild(style);
return () => {
document.head.removeChild(style);
};
}, []);
const [selectedMonth, setSelectedMonth] = useState<string>('May 2025');
const [selectedDate, setSelectedDate] = useState<number | null>(null);
const [activeTab, setActiveTab] = useState<string>('calendar');
const [activePeriod, setActivePeriod] = useState<'week' | 'month' | 'year'>('week');
const [showExportDialog, setShowExportDialog] = useState<boolean>(false);
const [showFilterDialog, setShowFilterDialog] = useState<boolean>(false);
const [filterOptions, setFilterOptions] = useState({
dateRange: 'last7days',
customDateStart: '',
customDateEnd: '',
moods: ['Happy 😊', 'Peaceful 😌', 'Anxious 😰', 'Grateful 🙏', 'Inspired ✨'],
topics: ['Confidence', 'Health', 'Love', 'Wealth', 'Career', 'Spirituality', 'Growth']
});
const handleFilterApply = () => {
// Here you would implement the actual filtering logic
setShowFilterDialog(false);
};
const [exportOptions, setExportOptions] = useState({
format: 'pdf',
includeMood: true,
includeTopic: true,
period: 'week'
});
const handleExportClick = () => {
setShowExportDialog(true);
};
const handleExport = () => {
// Here you would implement the actual export logic
setShowExportDialog(false);
};
const handlePeriodChange = (period: 'week' | 'month' | 'year') => {
    setActivePeriod(period);
    const moodChart = echarts.getInstanceByDom(document.getElementById('mood-chart') as HTMLElement);
    const topicChart = echarts.getInstanceByDom(document.getElementById('topic-chart') as HTMLElement);
    if (moodChart && topicChart) {
        const moodOption = moodChart.getOption() as EChartsOption;
        if (moodOption && moodOption.series && Array.isArray(moodOption.series)) {
            if (period === 'month') {
                (moodOption.series[0] as any).data = [
                    { value: 15, name: 'Happy 😊' },
                    { value: 12, name: 'Peaceful 😌' },
                    { value: 8, name: 'Anxious 😰' },
                    { value: 5, name: 'Grateful 🙏' },
                    { value: 4, name: 'Inspired ✨' }
                ];
            } else {
                (moodOption.series[0] as any).data = [
                    { value: 12, name: 'Happy 😊' },
                    { value: 8, name: 'Peaceful 😌' },
                    { value: 5, name: 'Anxious 😰' },
                    { value: 3, name: 'Grateful 🙏' },
                    { value: 2, name: 'Inspired ✨' }
                ];
            }
            moodChart.setOption(moodOption);
        }

        const topicOption = topicChart.getOption() as EChartsOption;
        if (topicOption && topicOption.series && Array.isArray(topicOption.series)) {
            if (period === 'month') {
                (topicOption.series[0] as any).data = [
                    { value: 22, name: 'Confidence' },
                    { value: 18, name: 'Health' },
                    { value: 15, name: 'Love' },
                    { value: 12, name: 'Wealth' },
                    { value: 8, name: 'Career' },
                    { value: 6, name: 'Spirituality' },
                    { value: 10, name: 'Growth' }
                ];
            } else {
                (topicOption.series[0] as any).data = [
                    { value: 18, name: 'Confidence' },
                    { value: 15, name: 'Health' },
                    { value: 12, name: 'Love' },
                    { value: 9, name: 'Wealth' },
                    { value: 6, name: 'Career' },
                    { value: 4, name: 'Spirituality' },
                    { value: 8, name: 'Growth' }
                ];
            }
            topicChart.setOption(topicOption);
        }
    }
};
const getMoodAffirmations = (mood: string) => {
    const moodAffirmations: MoodAffirmations = {
        'Happy 😊': [
            { text: 'I am capable of achieving anything I set my mind to.', date: 'May 30, 2025' },
            { text: 'Today is filled with endless possibilities.', date: 'May 29, 2025' }
        ],
        'Peaceful 😌': [
            { text: 'I am at peace with where I am in my journey.', date: 'May 28, 2025' },
            { text: 'Tranquility flows through me with every breath.', date: 'May 27, 2025' }
        ],
        'Anxious 😰': [
            { text: 'I am stronger than my fears and anxieties.', date: 'May 26, 2025' },
            { text: 'This feeling is temporary and I can overcome it.', date: 'May 25, 2025' }
        ]
    };
    return moodAffirmations[mood] || [];
};
// Current date
const today = new Date();
const currentDay = today.getDate();
// Mock data for calendar
const generateCalendarData = () => {
const days = [];
const daysInMonth = 31; // May has 31 days
const currentDay = new Date().getDate();
// Only include completed and missed days up to current day
const streakDays = [1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 15, 16, 17, 18, 19, 22, 23, 24, 25, 26].filter(day => day <= currentDay);
const missedDays = [6, 7, 13, 14, 20, 21].filter(day => day <= currentDay);
const moodMap: Record<number, string> = {
1: '😊', 2: '😄', 3: '🙏', 4: '😌', 5: '😊',
8: '😤', 9: '😠', 10: '😕', 11: '😌', 12: '😊',
15: '🥰', 16: '🥰', 17: '😄', 18: '😄', 19: '😊',
22: '😫', 23: '😰', 24: '😰', 25: '😌', 26: '😊'
};
for (let i = 1; i <= daysInMonth; i++) {
const isCompleted = streakDays.includes(i);
const isMissed = missedDays.includes(i);
const mood = moodMap[i] || '';
days.push({
day: i,
isCompleted,
isMissed,
mood,
isToday: i === currentDay
});
}
return days;
};
const calendarData = generateCalendarData();
// Mock data for affirmations
const affirmations = [
{
date: 'May 30, 2025',
text: 'I am capable of achieving anything I set my mind to. My potential is limitless.',
mood: '✨',
topic: 'Confidence',
time: '8:15 AM'
},
{
date: 'May 29, 2025',
text: 'I attract abundance and prosperity into my life effortlessly.',
mood: '✨',
topic: 'Wealth',
time: '8:30 AM'
},
{
date: 'May 26, 2025',
text: 'I am grateful for the love and support that surrounds me every day.',
mood: '😊',
topic: 'Love',
time: '8:10 AM'
},
{
date: 'May 25, 2025',
text: 'My body is healthy, strong, and full of energy.',
mood: '😌',
topic: 'Health',
time: '8:05 AM'
},
{
date: 'May 24, 2025',
text: 'I release all anxiety and embrace calmness and peace.',
mood: '😰',
topic: 'Confidence',
time: '8:20 AM'
}
];
// Initialize charts after component mounts
React.useEffect(() => {
// Mood distribution chart
const moodChartElement = document.getElementById('mood-chart');
if (moodChartElement) {
const moodChart = echarts.init(moodChartElement);
const moodOption: EChartsOption = {
    backgroundColor: 'transparent',
    tooltip: {
        trigger: 'item',
        formatter: '{b}: {c} days ({d}%)',
        backgroundColor: 'rgba(23, 23, 23, 0.9)',
        borderColor: '#333',
        textStyle: { color: '#fff' },
        borderWidth: 1,
        padding: [8, 12],
        borderRadius: 8,
    },
    animation: true,
    animationDuration: 1000,
    animationEasing: 'cubicInOut',
    legend: {
        orient: 'vertical',
        right: '5%',
        top: 'center',
        textStyle: { color: '#fff', fontSize: 12 },
        itemGap: 12,
        formatter: (name: string) => {
            const seriesData = (moodOption.series as any[])[0].data;
            const item = seriesData.find((d: any) => d.name === name);
            return `${name} ${item ? `(${item.value})` : ''}`;
        }
    },
color: ['#22c55e', '#0ea5e9', '#f43f5e', '#f59e0b', '#8b5cf6'],
series: [
{
name: 'Mood Distribution',
type: 'pie',
radius: ['40%', '70%'],
center: ['35%', '50%'],
avoidLabelOverlap: true,
zlevel: 1,
selectedMode: 'single',
selectedOffset: 10,
itemStyle: {
borderRadius: 12,
borderColor: '#1f2937',
borderWidth: 2
},
label: {
show: true,
position: 'inside',
formatter: '{d}%',
fontSize: 14,
fontWeight: 'bold',
color: '#fff',
distanceToLabelLine: 5,
},
labelLine: {
show: false,
length: 10,
length2: 10,
smooth: true,
lineStyle: {
width: 2,
type: 'solid'
}
},
emphasis: {
label: {
show: true,
fontSize: 16,
fontWeight: 'bold'
},
itemStyle: {
shadowBlur: 10,
shadowOffsetX: 0,
shadowColor: 'rgba(0, 0, 0, 0.5)'
}
},
data: [
{
value: 12,
name: 'Happy 😊',
itemStyle: { shadowBlur: 5, shadowColor: 'rgba(34, 197, 94, 0.2)' }
},
{
value: 8,
name: 'Peaceful 😌',
itemStyle: { shadowBlur: 5, shadowColor: 'rgba(14, 165, 233, 0.2)' }
},
{
value: 5,
name: 'Anxious 😰',
itemStyle: { shadowBlur: 5, shadowColor: 'rgba(244, 63, 94, 0.2)' }
},
{
value: 3,
name: 'Grateful 🙏',
itemStyle: { shadowBlur: 5, shadowColor: 'rgba(245, 158, 11, 0.2)' }
},
{
value: 2,
name: 'Inspired ✨',
itemStyle: { shadowBlur: 5, shadowColor: 'rgba(139, 92, 246, 0.2)' }
}
]
}
]
};
moodChart.setOption(moodOption);
// Handle resize
window.addEventListener('resize', () => {
moodChart.resize();
});
}
// Topic distribution chart
const topicChartElement = document.getElementById('topic-chart');
if (topicChartElement) {
const topicChart = echarts.init(topicChartElement);
const topicOption: EChartsOption = {
    backgroundColor: 'transparent',
    tooltip: {
        trigger: 'item',
        formatter: '{b}: {c} affirmations ({d}%)',
        backgroundColor: 'rgba(23, 23, 23, 0.9)',
        borderColor: '#333',
        textStyle: { color: '#fff' },
        borderWidth: 1
    },
legend: {
type: 'scroll',
orient: 'horizontal',
bottom: 0,
textStyle: { color: '#fff', fontSize: 12 },
pageTextStyle: { color: '#fff' },
data: ['Confidence', 'Health', 'Love', 'Wealth', 'Career', 'Spirituality', 'Growth']
},
color: ['#8b5cf6', '#ec4899', '#f97316', '#14b8a6', '#6366f1', '#84cc16', '#f43f5e'],
series: [
{
name: 'Topic Distribution',
type: 'pie',
radius: ['35%', '65%'],
center: ['50%', '40%'],
roseType: 'radius',
itemStyle: {
borderRadius: 10,
borderColor: '#1f2937',
borderWidth: 2
},
label: {
show: true,
position: 'outside',
formatter: '{b}\n{d}%',
color: '#fff',
fontSize: 12
},
emphasis: {
label: {
show: true,
fontSize: 14,
fontWeight: 'bold'
},
itemStyle: {
shadowBlur: 10,
shadowOffsetX: 0,
shadowColor: 'rgba(0, 0, 0, 0.5)'
}
},
data: [
{
value: 18,
name: 'Confidence',
itemStyle: { shadowBlur: 5, shadowColor: 'rgba(139, 92, 246, 0.2)' }
},
{
value: 15,
name: 'Health',
itemStyle: { shadowBlur: 5, shadowColor: 'rgba(236, 72, 153, 0.2)' }
},
{
value: 12,
name: 'Love',
itemStyle: { shadowBlur: 5, shadowColor: 'rgba(249, 115, 22, 0.2)' }
},
{
value: 9,
name: 'Wealth',
itemStyle: { shadowBlur: 5, shadowColor: 'rgba(20, 184, 166, 0.2)' }
},
{
value: 6,
name: 'Career',
itemStyle: { shadowBlur: 5, shadowColor: 'rgba(99, 102, 241, 0.2)' }
},
{
value: 4,
name: 'Spirituality',
itemStyle: { shadowBlur: 5, shadowColor: 'rgba(132, 204, 22, 0.2)' }
},
{
value: 8,
name: 'Growth',
itemStyle: { shadowBlur: 5, shadowColor: 'rgba(244, 63, 94, 0.2)' }
}
]
}
]
};
topicChart.setOption(topicOption);
// Handle resize
window.addEventListener('resize', () => {
topicChart.resize();
});
}
return () => {
window.removeEventListener('resize', () => {});
};
}, []);
// Handle date selection
const [showDialog, setShowDialog] = useState<boolean>(false);
const [dialogPosition, setDialogPosition] = useState<{ top: number; left: number }>({ top: 0, left: 0 });
const [showShareDialog, setShowShareDialog] = useState(false);
const [shareMessage, setShareMessage] = useState('');
const handleDateClick = (day: number) => {
setSelectedDate(day === selectedDate ? null : day);
};
const handleShareClick = () => {
setShowShareDialog(true);
};
const handleCopyLink = () => {
const affirmationText = selectedDate === 30
? "I am capable of achieving anything I set my mind to. My potential is limitless."
: selectedDate === 29
? "I attract abundance and prosperity into my life effortlessly."
: "I am filled with positive energy and radiate confidence.";
const shareUrl = `https://affirm.app/share/${selectedDate}`;
navigator.clipboard.writeText(shareUrl);
// Show feedback
const shareButton = document.querySelector('.share-copy-button');
if (shareButton) {
shareButton.textContent = 'Copied!';
setTimeout(() => {
shareButton.textContent = 'Copy Link';
}, 2000);
}
};
const handleRepeatClick = (event: React.MouseEvent<HTMLButtonElement>) => {
event.stopPropagation();
const rect = event.currentTarget.getBoundingClientRect();
setDialogPosition({
top: rect.bottom + window.scrollY + 10,
left: rect.left + window.scrollX - 100
});
setShowDialog(true);
// Update today's status in calendar data
const today = new Date().getDate();
const updatedCalendarData = calendarData.map(day => {
if (day.day === today) {
return {
...day,
isCompleted: true,
mood: calendarData.find(d => d.day === selectedDate)?.mood || '😊'
};
}
return day;
});
// Auto hide dialog after 3 seconds
setTimeout(() => {
setShowDialog(false);
}, 3000);
};
// Previous and next month handlers
const handlePrevMonth = () => {
setSelectedMonth('April 2025');
};
const handleNextMonth = () => {
setSelectedMonth('June 2025');
};
return (
<div className="bg-gray-900 min-h-screen pb-16 relative">
{/* Nav Bar */}
<div className="fixed w-full top-0 z-50 bg-gray-900 shadow-md border-b border-gray-800">
<div className="flex justify-between items-center px-4 py-3">
<div className="flex items-center">
<a
href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/cd389063-1b07-45a6-9809-2420da51064e"
data-readdy="true"
className="text-cyan-400 mr-2 cursor-pointer"
>
<i className="fas fa-arrow-left text-lg"></i>
</a>
<div className="text-lg font-semibold text-cyan-400">Affirm</div>
</div>
<div className="flex items-center space-x-3">
<button className="text-white hover:text-purple-700 cursor-pointer">
<i className="fas fa-bell text-lg"></i>
</button>
<button className="text-white hover:text-purple-700 cursor-pointer">
<i className="fas fa-user-circle text-lg"></i>
</button>
</div>
</div>
</div>
{/* Main Content */}
<div className="pt-20 pb-20 px-4">
<div className="mt-6 mb-8 relative">
<div className="absolute inset-0 -z-10">
<img
src="https://readdy.ai/api/search-image?query=Ethereal%20mountain%20landscape%20with%20floating%20islands%20and%20glowing%20paths%2C%20mystical%20journey%20concept%2C%20dreamy%20atmosphere%20with%20soft%20clouds%20and%20gentle%20light%20rays%2C%20purple%20and%20blue%20color%20scheme%2C%20centered%20composition%2C%20digital%20art%20style%2C%20subject%20fills%2080%20percent%20of%20frame&width=800&height=400&seq=journey-bg-1&orientation=landscape"
alt="Journey Background"
className="w-full h-full object-cover rounded-xl"
/>
</div>
<div className="relative p-6">
<h1 className="text-2xl font-bold text-white mb-2">Your Journey</h1>
<p className="text-white text-sm opacity-90">Track your affirmation practice and progress</p>
</div>
</div>
{/* Stats Cards */}
<div className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 p-5 mb-8">
<div className="flex justify-between items-center mb-4">
<h2 className="text-lg font-semibold text-white">Current Streak</h2>
<div className="flex items-center text-amber-500">
<i className="fas fa-fire mr-1"></i>
<span className="text-xl font-bold">22</span>
</div>
</div>
<div className="grid grid-cols-3 gap-4 mb-4">
<div className="text-center">
<p className="text-2xl font-bold text-cyan-400">22</p>
<p className="text-xs text-white/80">Current Streak</p>
</div>
<div className="text-center">
<p className="text-2xl font-bold text-cyan-400">28</p>
<p className="text-xs text-white/80">Longest Streak</p>
</div>
<div className="text-center">
<p className="text-2xl font-bold text-cyan-400">145</p>
<p className="text-xs text-white/80">Total Days</p>
</div>
</div>
{/* Progress Bar */}
<div className="mb-2">
<div className="flex justify-between text-xs text-white/70 mb-1">
<span>Monthly Goal</span>
<span>22/31 days</span>
</div>
<div className="h-2 bg-gray-700 rounded-full overflow-hidden">
<div className="h-full bg-cyan-400 rounded-full" style={{ width: '71%' }}></div>
</div>
</div>
<div className="flex justify-between text-xs text-white/70">
<span>Completion Rate: 71%</span>
<span>9 days remaining</span>
</div>
</div>
{/* Tab Switcher */}
<div className="bg-gray-800 p-1.5 rounded-lg flex mb-8 border border-gray-700 shadow-lg">
<button
onClick={() => setActiveTab('calendar')}
className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${
activeTab === 'calendar'
? 'bg-gray-700 text-cyan-400 font-medium shadow-sm'
: 'text-white hover:bg-gray-700'
}`}
>
Calendar
</button>
<button
onClick={() => setActiveTab('stats')}
className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${
activeTab === 'stats'
? 'bg-gray-700 text-cyan-400 font-medium shadow-sm'
: 'text-white hover:bg-gray-700'
}`}
>
Statistics
</button>
<button
onClick={() => setActiveTab('history')}
className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${
activeTab === 'history'
? 'bg-gray-700 text-cyan-400 font-medium shadow-sm'
: 'text-white hover:bg-gray-700'
}`}
>
History
</button>
</div>
{/* Calendar View */}
{activeTab === 'calendar' && (
<div className="bg-gray-800 rounded-xl shadow-md border border-gray-700 p-4 mb-6 w-full min-h-[calc(100vh-400px)]">
{/* Month Navigation */}
<div className="flex justify-between items-center mb-4">
<button onClick={handlePrevMonth} className="text-white hover:text-purple-700 cursor-pointer !rounded-button">
<i className="fas fa-chevron-left"></i>
</button>
<h3 className="text-lg font-semibold text-white">{selectedMonth}</h3>
<button onClick={handleNextMonth} className="text-white hover:text-purple-700 cursor-pointer !rounded-button">
<i className="fas fa-chevron-right"></i>
</button>
</div>
{/* Weekday Headers */}
<div className="grid grid-cols-7 mb-2">
{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
<div key={index} className="text-center text-white text-sm">
{day}
</div>
))}
</div>
{/* Calendar Grid */}
<div className="grid grid-cols-7 gap-1 w-full">
{/* Empty cells for days before May 1st (which is a Thursday in 2025) */}
{[...Array(3)].map((_, index) => (
<div key={`empty-${index}`} className="aspect-square"></div>
))}
{/* Actual days */}
{calendarData.map((day) => (
<div
key={day.day}
onClick={() => handleDateClick(day.day)}
className={`aspect-square rounded-lg flex flex-col items-center justify-center cursor-pointer relative ${
selectedDate === day.day
? 'bg-gray-700 border border-gray-600'
: day.isToday
? 'bg-gray-700'
: 'hover:bg-gray-700'
}`}
>
<span className={`text-sm ${day.isToday ? 'font-bold text-cyan-400' : 'text-white'}`}>
{day.day}
</span>
{day.isCompleted && (
<div className="mt-1 flex items-center">
<div className="h-1.5 w-1.5 rounded-full bg-green-500 mr-0.5"></div>
{day.mood && <span className="text-xs">{day.mood}</span>}
</div>
)}
{day.isMissed && (
<div className="h-1.5 w-1.5 rounded-full bg-red-500 mt-1"></div>
)}
</div>
))}
</div>
{/* Legend */}
<div className="flex justify-center mt-4 space-x-4 text-xs text-white">
<div className="flex items-center">
<div className="h-2 w-2 rounded-full bg-green-500 mr-1"></div>
<span>Completed</span>
</div>
<div className="flex items-center">
<div className="h-2 w-2 rounded-full bg-red-500 mr-1"></div>
<span>Missed</span>
</div>
<div className="flex items-center">
<div className="h-2 w-2 rounded-full bg-purple-500 mr-1"></div>
<span>Today</span>
</div>
</div>
{/* Selected Date Details */}
{selectedDate && (
<div className="mt-4 pt-4 border-t border-gray-100">
<h4 className="font-medium text-gray-800 mb-2">May {selectedDate}, 2025</h4>
{selectedDate <= currentDay && calendarData.find(d => d.day === selectedDate)?.isCompleted ? (
<div>
<div className="bg-gray-50 rounded-lg p-3 mb-2">
<p className="text-gray-700 italic">
{selectedDate <= currentDay ? (
selectedDate === currentDay
? "Today's affirmation: I choose to be confident and positive."
: selectedDate === currentDay - 1
? "I am grateful for all the abundance in my life."
: "I am filled with positive energy and radiate confidence."
) : ""}
</p>
<div className="flex justify-between items-center mt-2">
<div className="flex items-center text-sm text-gray-500">
<i className="fas fa-tag mr-1 text-xs"></i>
<span>{selectedDate % 3 === 0 ? "Confidence" : selectedDate % 2 === 0 ? "Wealth" : "Health"}</span>
</div>
<div className="text-sm text-gray-500">
8:{10 + (selectedDate % 20)} AM
</div>
</div>
</div>
<div className="flex space-x-2">
<>
<button
onClick={handleRepeatClick}
className="text-xs bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full cursor-pointer hover:bg-indigo-200 !rounded-button"
>
<i className="fas fa-redo-alt mr-1"></i> Repeat
</button>
{showDialog && (
<div
className="absolute bg-white rounded-lg shadow-lg p-3 z-50 border border-gray-200 w-48"
style={{ top: `${dialogPosition.top}px`, left: `${dialogPosition.left}px` }}
>
<div className="text-sm text-gray-800 mb-2">
<i className="fas fa-check text-green-500 mr-2"></i>
Added to today's practice
</div>
<button
className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full w-full hover:bg-gray-200 !rounded-button"
onClick={(e) => {
e.stopPropagation();
setShowDialog(false);
}}
>
<i className="fas fa-heart mr-1"></i> Save as favorite
</button>
</div>
)}
</>
<>
<button
onClick={handleShareClick}
className="text-xs bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full cursor-pointer hover:bg-indigo-200 !rounded-button">
<i className="fas fa-share-alt mr-1"></i> Share
</button>
{showShareDialog && (
<div
className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
onClick={() => setShowShareDialog(false)}
>
<div
className="bg-white rounded-xl w-[320px] p-4 mx-4 shadow-xl"
onClick={e => e.stopPropagation()}
>
<div className="flex justify-between items-center mb-4">
<h3 className="text-lg font-semibold text-gray-800">Share Affirmation</h3>
<button
onClick={() => setShowShareDialog(false)}
className="text-gray-400 hover:text-gray-600"
>
<i className="fas fa-times"></i>
</button>
</div>
<div className="bg-gray-50 rounded-lg p-4 mb-4">
<p className="text-gray-700 italic text-sm">
{selectedDate === 30
? "I am capable of achieving anything I set my mind to. My potential is limitless."
: selectedDate === 29
? "I attract abundance and prosperity into my life effortlessly."
: "I am filled with positive energy and radiate confidence."}
</p>
<div className="flex items-center mt-2 text-sm text-gray-500">
<span>{selectedDate && `May ${selectedDate}, 2025`}</span>
<span className="mx-2">•</span>
<span>Affirm</span>
</div>
</div>
<div className="mb-4">
<label className="text-sm text-gray-600 mb-1 block">Customize your message</label>
<textarea
className="w-full p-2 border border-gray-200 rounded-lg text-sm"
rows={2}
placeholder="Add a personal message..."
value={shareMessage}
onChange={(e) => setShareMessage(e.target.value)}
></textarea>
</div>
<div className="grid grid-cols-4 gap-4 mb-4">
<button className="flex flex-col items-center text-gray-600 hover:text-blue-600">
<div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mb-1">
<i className="fab fa-twitter"></i>
</div>
<span className="text-xs">Twitter</span>
</button>
<button className="flex flex-col items-center text-gray-600 hover:text-blue-600">
<div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mb-1">
<i className="fab fa-facebook"></i>
</div>
<span className="text-xs">Facebook</span>
</button>
<button className="flex flex-col items-center text-gray-600 hover:text-green-600">
<div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mb-1">
<i className="fab fa-whatsapp"></i>
</div>
<span className="text-xs">WhatsApp</span>
</button>
<button className="flex flex-col items-center text-gray-600 hover:text-blue-600">
<div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mb-1">
<i className="fas fa-envelope"></i>
</div>
<span className="text-xs">Email</span>
</button>
</div>
<button
onClick={handleCopyLink}
className="w-full py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 flex items-center justify-center space-x-2 !rounded-button"
>
<i className="fas fa-link"></i>
<span>Copy Link</span>
</button>
</div>
</div>
)}
</>
</div>
</div>
) : (
<div className="text-center py-4">
<p className="text-white mb-2">No affirmation recorded for this day</p>
<button className="text-sm bg-indigo-600 text-white px-4 py-1.5 rounded-lg cursor-pointer hover:bg-indigo-700 !rounded-button">
Add Affirmation
</button>
</div>
)}
</div>
)}
</div>
)}
{/* Statistics View */}
{activeTab === 'stats' && (
<div className="min-h-[calc(100vh-400px)]">
{/* Filter Controls */}
<div className="bg-gray-800 rounded-xl shadow-md border border-gray-700 p-4 mb-4">
<div className="flex justify-between items-center">
<div className="flex space-x-2">
<button
onClick={() => handlePeriodChange('week')}
className={`px-4 py-1.5 text-sm rounded-lg !rounded-button ${
activePeriod === 'week' ? 'bg-gray-700 text-cyan-400' : 'bg-gray-900 text-white/70 hover:bg-gray-700'
}`}
>
Week
</button>
<button
onClick={() => handlePeriodChange('month')}
className={`px-4 py-1.5 text-sm rounded-lg !rounded-button ${
activePeriod === 'month' ? 'bg-gray-700 text-cyan-400' : 'bg-gray-900 text-white/70 hover:bg-gray-700'
}`}
>
Month
</button>
<button
onClick={() => handlePeriodChange('year')}
className={`px-4 py-1.5 text-sm rounded-lg !rounded-button ${
activePeriod === 'year' ? 'bg-gray-700 text-cyan-400' : 'bg-gray-900 text-white/70 hover:bg-gray-700'
}`}
>
Year
</button>
</div>
<button
onClick={handleExportClick}
className="px-4 py-1.5 text-sm bg-gray-900 text-white/70 rounded-lg hover:bg-gray-700 flex items-center space-x-2 !rounded-button"
>
<i className="fas fa-download"></i>
<span>Export</span>
</button>
{showExportDialog && (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowExportDialog(false)}>
<div className="bg-gray-800 rounded-xl w-[340px] p-5 mx-4 border border-gray-700" onClick={e => e.stopPropagation()}>
<div className="flex justify-between items-center mb-6">
<h3 className="text-lg font-semibold text-white">Export Data</h3>
<button onClick={() => setShowExportDialog(false)} className="text-gray-400 hover:text-white">
<i className="fas fa-times"></i>
</button>
</div>
<div className="space-y-6">
<div>
<label className="text-sm text-white mb-2 block">Export Format</label>
<div className="grid grid-cols-3 gap-2">
{['PDF', 'CSV', 'PNG'].map(format => (
<button
key={format}
onClick={() => setExportOptions({...exportOptions, format: format.toLowerCase()})}
className={`py-2 text-sm rounded-lg border ${
exportOptions.format === format.toLowerCase()
? 'bg-cyan-400 border-cyan-400 text-gray-900'
: 'border-gray-600 text-white hover:bg-gray-700'
} !rounded-button`}
>
{format}
</button>
))}
</div>
</div>
<div>
<label className="text-sm text-white mb-2 block">Include Data</label>
<div className="space-y-2">
<label className="flex items-center bg-gray-700/50 p-3 rounded-lg cursor-pointer">
<input
type="checkbox"
checked={exportOptions.includeMood}
onChange={e => setExportOptions({...exportOptions, includeMood: e.target.checked})}
className="form-checkbox h-4 w-4 text-cyan-400 rounded border-gray-600 bg-gray-700"
/>
<span className="ml-3 text-sm text-white">Mood Distribution</span>
</label>
<label className="flex items-center bg-gray-700/50 p-3 rounded-lg cursor-pointer">
<input
type="checkbox"
checked={exportOptions.includeTopic}
onChange={e => setExportOptions({...exportOptions, includeTopic: e.target.checked})}
className="form-checkbox h-4 w-4 text-cyan-400 rounded border-gray-600 bg-gray-700"
/>
<span className="ml-3 text-sm text-white">Topic Distribution</span>
</label>
</div>
</div>
<div>
<label className="text-sm text-white mb-2 block">Time Period</label>
<div className="grid grid-cols-3 gap-2">
{['Week', 'Month', 'Year'].map(period => (
<button
key={period}
onClick={() => setExportOptions({...exportOptions, period: period.toLowerCase()})}
className={`py-2 text-sm rounded-lg border ${
exportOptions.period === period.toLowerCase()
? 'bg-cyan-400 border-cyan-400 text-gray-900'
: 'border-gray-600 text-white hover:bg-gray-700'
} !rounded-button`}
>
{period}
</button>
))}
</div>
</div>
<div className="pt-4 border-t border-gray-700">
<div className="flex space-x-3">
<button
onClick={() => setShowExportDialog(false)}
className="flex-1 py-2.5 text-sm bg-gray-700 text-white rounded-lg hover:bg-gray-600 !rounded-button"
>
Cancel
</button>
<button
onClick={handleExport}
className="flex-1 py-2.5 text-sm bg-cyan-400 text-gray-900 rounded-lg hover:bg-cyan-500 font-medium !rounded-button"
>
Export
</button>
</div>
</div>
</div>
</div>
</div>
)}
</div>
</div>
{/* Quick Stats */}
<div className="grid grid-cols-2 gap-4 mb-4">
<div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
<div className="flex items-center justify-between mb-2">
<span className="text-white/70 text-sm">Completion Rate</span>
<i className="fas fa-check-circle text-cyan-400"></i>
</div>
<div className="text-2xl font-bold text-white">92%</div>
<div className="text-xs text-white/50 mt-1">+5% from last week</div>
</div>
<div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
<div className="flex items-center justify-between mb-2">
<span className="text-white/70 text-sm">Average Mood</span>
<span className="text-xl">😊</span>
</div>
<div className="text-2xl font-bold text-white">4.5/5</div>
<div className="text-xs text-white/50 mt-1">Mostly positive</div>
</div>
</div>
{/* Weekly Progress */}
<div className="bg-gray-800 rounded-xl shadow-md border border-gray-700 p-4 mb-4">
<div className="flex justify-between items-center mb-4">
<h3 className="text-lg font-semibold text-white">
{activePeriod === 'week' ? 'Weekly' : activePeriod === 'month' ? 'Monthly' : 'Yearly'} Progress
</h3>
<div className="text-sm text-white/50">
{activePeriod === 'week' ? 'May 26 - Jun 1' : activePeriod === 'month' ? 'May 2025' : '2025'}
</div>
</div>
<div className="grid grid-cols-7 gap-2">
{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
<div key={day} className="text-center">
<div className="text-xs text-white/50 mb-2">{day}</div>
<div className={`h-24 rounded-lg relative overflow-hidden ${
index < 5 ? 'bg-cyan-400/20' : 'bg-gray-700'
}`}>
{index < 5 && (
<div
className="absolute bottom-0 left-0 right-0 bg-cyan-400"
style={{ height: `${(index + 3) * 20}%` }}
></div>
)}
</div>
<div className="mt-2 text-sm text-white">{index < 5 ? `${(index + 3) * 20}%` : '-'}</div>
</div>
))}
</div>
</div>
{/* Mood Analysis */}
<div className="bg-gray-800 rounded-xl shadow-md border border-gray-700 p-4 mb-6">
<div className="flex justify-between items-center mb-6">
<div className="flex items-center space-x-3">
<h3 className="text-lg font-semibold text-white">Mood Distribution</h3>
<div className="flex items-center px-2 py-1 bg-cyan-400/10 rounded-full">
<i className="fas fa-chart-line text-cyan-400 mr-1.5"></i>
<span className="text-sm text-cyan-400">Trending Up</span>
</div>
</div>
<div className="flex items-center space-x-3">
<button
id="stats-filter-btn"
onClick={() => setShowFilterDialog(true)}
className="text-sm text-white/70 hover:text-cyan-400 flex items-center space-x-1 px-3 py-1.5 bg-gray-700 rounded-lg !rounded-button"
>
<i className="fas fa-filter"></i>
<span>Filter</span>
</button>
<div className="flex items-center space-x-2 text-sm text-white/50">
<i className="fas fa-info-circle"></i>
<span>Last 30 days</span>
</div>
</div>
</div>
<div className="grid grid-cols-3 gap-4 mb-6">
<div className="bg-gradient-to-br from-gray-700/50 to-gray-700/30 rounded-lg p-4 text-center relative overflow-hidden group hover:bg-gray-700/70 transition-all duration-300 border border-gray-600/20">
<div className="absolute inset-0 bg-gradient-to-b from-green-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
<div className="text-3xl mb-3">😊</div>
<p className="text-sm text-white font-medium mb-1">Most Common</p>
<p className="text-xs text-white/50">35% of entries</p>
<div className="mt-3 pt-2 border-t border-gray-600/30">
<div className="text-xs text-green-400 flex items-center justify-center">
<i className="fas fa-arrow-up mr-1"></i>
<span>+8% from last month</span>
</div>
</div>
</div>
<div className="bg-gradient-to-br from-gray-700/50 to-gray-700/30 rounded-lg p-4 text-center relative overflow-hidden group hover:bg-gray-700/70 transition-all duration-300 border border-gray-600/20">
<div className="absolute inset-0 bg-gradient-to-b from-purple-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
<div className="text-3xl mb-3">✨</div>
<p className="text-sm text-white font-medium mb-1">Trending</p>
<p className="text-xs text-white/50">28% of entries</p>
<div className="mt-3 pt-2 border-t border-gray-600/30">
<div className="text-xs text-purple-400 flex items-center justify-center">
<i className="fas fa-arrow-up mr-1"></i>
<span>+20% from last month</span>
</div>
</div>
</div>
<div className="bg-gradient-to-br from-gray-700/50 to-gray-700/30 rounded-lg p-4 text-center relative overflow-hidden group hover:bg-gray-700/70 transition-all duration-300 border border-gray-600/20">
<div className="absolute inset-0 bg-gradient-to-b from-red-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
<div className="text-3xl mb-3">😰</div>
<p className="text-sm text-white font-medium mb-1">Decreasing</p>
<p className="text-xs text-white/50">15% of entries</p>
<div className="mt-3 pt-2 border-t border-gray-600/30">
<div className="text-xs text-red-400 flex items-center justify-center">
<i className="fas fa-arrow-down mr-1"></i>
<span>-15% from last month</span>
</div>
</div>
</div>
</div>
<div id="mood-chart" className="w-full h-72 mb-6 relative">
<div className="absolute inset-0 flex items-center justify-center text-white/50" id="mood-chart-loading">
<div className="flex flex-col items-center relative">
<div className="relative">
<i className="fas fa-chart-pie text-4xl mb-2 opacity-40"></i>
<div className="absolute inset-0 flex items-center justify-center">
<div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
</div>
</div>
<div className="mt-4 flex flex-col items-center">
<div className="text-sm font-medium text-cyan-400 mb-1">Analyzing your moods</div>
<div className="text-xs text-white/40">Please wait a moment...</div>
<div className="mt-3 flex space-x-1">
<div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
<div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
<div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
</div>
</div>
</div>
</div>
<div className="absolute bottom-0 left-0 right-0 flex justify-between px-4 py-2 text-xs text-white/50">
<div className="flex items-center">
<div className="w-2 h-2 rounded-full bg-cyan-400 mr-1"></div>
<span>Current Period</span>
</div>
<div className="flex items-center">
<div className="w-2 h-2 rounded-full bg-gray-400 mr-1"></div>
<span>Previous Period</span>
</div>
</div>
</div>
<div className="bg-gray-700/30 rounded-xl p-4 border border-gray-600/20">
<div className="flex justify-between items-center mb-4">
<div className="flex items-center space-x-2">
<h4 className="text-sm font-medium text-white">Mood Timeline</h4>
<span className="text-xs text-white/50">(Last 7 days)</span>
</div>
<a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/368b5e6e-f613-43c9-be43-29e8c1481e7f" data-readdy="true" className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center space-x-1 !rounded-button no-underline">
<span>View Details</span>
<i className="fas fa-chevron-right text-xs ml-1"></i>
</a>
</div>
<div className="space-y-3">
<div className="flex items-center space-x-2">
<div className="w-8 text-center text-lg">😊</div>
<div className="flex-1">
<div className="h-2.5 bg-gray-600/50 rounded-full overflow-hidden">
<div className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full" style={{ width: '35%' }}></div>
</div>
</div>
<div className="w-16 text-sm font-medium text-white">35%</div>
</div>
<div className="flex items-center space-x-2">
<div className="w-8 text-center text-lg">✨</div>
<div className="flex-1">
<div className="h-2.5 bg-gray-600/50 rounded-full overflow-hidden">
<div className="h-full bg-gradient-to-r from-purple-400 to-purple-500 rounded-full" style={{ width: '28%' }}></div>
</div>
</div>
<div className="w-16 text-sm font-medium text-white">28%</div>
</div>
<div className="flex items-center space-x-2">
<div className="w-8 text-center text-lg">😌</div>
<div className="flex-1">
<div className="h-2.5 bg-gray-600/50 rounded-full overflow-hidden">
<div className="h-full bg-gradient-to-r from-blue-400 to-blue-500 rounded-full" style={{ width: '22%' }}></div>
</div>
</div>
<div className="w-16 text-sm font-medium text-white">22%</div>
</div>
<div className="flex items-center space-x-2">
<div className="w-8 text-center text-lg">😰</div>
<div className="flex-1">
<div className="h-2.5 bg-gray-600/50 rounded-full overflow-hidden">
<div className="h-full bg-gradient-to-r from-red-400 to-red-500 rounded-full" style={{ width: '15%' }}></div>
</div>
</div>
<div className="w-16 text-sm font-medium text-white">15%</div>
</div>
</div>
<div className="mt-4 pt-4 border-t border-gray-600/20">
<div className="flex items-center justify-between">
<div className="flex items-center space-x-2">
<div className="w-2 h-2 rounded-full bg-green-400"></div>
<span className="text-xs text-white/50">Positive Trend</span>
</div>
<div className="text-xs text-green-400">+12% this week</div>
</div>
</div>
</div>
</div>
{showFilterDialog && (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowFilterDialog(false)}>
<div className="bg-gray-800 rounded-xl w-[340px] p-5 mx-4 border border-gray-700" onClick={e => e.stopPropagation()}>
<div className="flex justify-between items-center mb-6">
<h3 className="text-lg font-semibold text-white">Filter Statistics</h3>
<button onClick={() => setShowFilterDialog(false)} className="text-gray-400 hover:text-white">
<i className="fas fa-times"></i>
</button>
</div>
<div className="space-y-6">
{/* Date Range */}
<div>
<label className="text-sm text-white mb-2 block">Date Range</label>
<div className="grid grid-cols-2 gap-2">
{[
{ value: 'last7days', label: 'Last 7 Days' },
{ value: 'last30days', label: 'Last 30 Days' },
{ value: 'last3months', label: 'Last 3 Months' },
{ value: 'custom', label: 'Custom' }
].map(option => (
<button
key={option.value}
onClick={() => setFilterOptions({...filterOptions, dateRange: option.value})}
className={`py-2 text-sm rounded-lg border ${
filterOptions.dateRange === option.value
? 'bg-cyan-400 border-cyan-400 text-gray-900'
: 'border-gray-600 text-white hover:bg-gray-700'
} !rounded-button`}
>
{option.label}
</button>
))}
</div>
{filterOptions.dateRange === 'custom' && (
<div className="grid grid-cols-2 gap-2 mt-2">
<input
type="date"
value={filterOptions.customDateStart}
onChange={e => setFilterOptions({...filterOptions, customDateStart: e.target.value})}
className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white"
/>
<input
type="date"
value={filterOptions.customDateEnd}
onChange={e => setFilterOptions({...filterOptions, customDateEnd: e.target.value})}
className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white"
/>
</div>
)}
</div>
{/* Moods */}
<div>
<label className="text-sm text-white mb-2 block">Mood Types</label>
<div className="grid grid-cols-2 gap-2">
{['Happy 😊', 'Peaceful 😌', 'Anxious 😰', 'Grateful 🙏', 'Inspired ✨'].map(mood => (
<label key={mood} className="flex items-center bg-gray-700/50 p-3 rounded-lg cursor-pointer">
<input
type="checkbox"
checked={filterOptions.moods.includes(mood)}
onChange={e => {
const newMoods = e.target.checked
? [...filterOptions.moods, mood]
: filterOptions.moods.filter(m => m !== mood);
setFilterOptions({...filterOptions, moods: newMoods});
}}
className="form-checkbox h-4 w-4 text-cyan-400 rounded border-gray-600 bg-gray-700"
/>
<span className="ml-3 text-sm text-white">{mood}</span>
</label>
))}
</div>
</div>
{/* Topics */}
<div>
<label className="text-sm text-white mb-2 block">Topics</label>
<div className="grid grid-cols-2 gap-2">
{['Confidence', 'Health', 'Love', 'Wealth', 'Career', 'Spirituality', 'Growth'].map(topic => (
<label key={topic} className="flex items-center bg-gray-700/50 p-3 rounded-lg cursor-pointer">
<input
type="checkbox"
checked={filterOptions.topics.includes(topic)}
onChange={e => {
const newTopics = e.target.checked
? [...filterOptions.topics, topic]
: filterOptions.topics.filter(t => t !== topic);
setFilterOptions({...filterOptions, topics: newTopics});
}}
className="form-checkbox h-4 w-4 text-cyan-400 rounded border-gray-600 bg-gray-700"
/>
<span className="ml-3 text-sm text-white">{topic}</span>
</label>
))}
</div>
</div>
<div className="pt-4 border-t border-gray-700">
<div className="flex space-x-3">
<button
onClick={() => setShowFilterDialog(false)}
className="flex-1 py-2.5 text-sm bg-gray-700 text-white rounded-lg hover:bg-gray-600 !rounded-button"
>
Cancel
</button>
<button
onClick={handleFilterApply}
className="flex-1 py-2.5 text-sm bg-cyan-400 text-gray-900 rounded-lg hover:bg-cyan-500 font-medium !rounded-button"
>
Apply Filters
</button>
</div>
</div>
</div>
</div>
</div>
)}
{/* Topic Analysis */}
<div className="bg-gray-800 rounded-xl shadow-md border border-gray-700 p-4 mb-6">
<div className="flex justify-between items-center mb-6">
<div className="flex items-center space-x-3">
<h3 className="text-lg font-semibold text-white">Topic Distribution</h3>
<div className="flex items-center px-2 py-1 bg-cyan-400/10 rounded-full">
<i className="fas fa-chart-pie text-cyan-400 mr-1.5"></i>
<span className="text-sm text-cyan-400">Insights</span>
</div>
</div>
<a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/182a93d3-6e3c-4015-8126-783c2ce2a1ff" data-readdy="true" className="text-sm text-cyan-400 hover:text-cyan-300 flex items-center space-x-1 !rounded-button no-underline">
<span>View All</span>
<i className="fas fa-chevron-right text-xs"></i>
</a>
</div>
<div id="topic-chart" className="w-full h-60"></div>
<div className="mt-6">
<div className="flex justify-between items-center mb-4">
<div className="flex items-center space-x-2">
<h4 className="font-medium text-white">Top Topics</h4>
<span className="text-xs px-2 py-0.5 bg-cyan-400/10 text-cyan-400 rounded-full">This Month</span>
</div>
<button className="text-sm text-white/50 hover:text-white flex items-center space-x-1 !rounded-button">
<i className="fas fa-filter text-xs"></i>
<span>Filter</span>
</button>
</div>
<div className="space-y-4">
<div className="bg-gray-700/30 rounded-lg p-3 hover:bg-gray-700/50 transition-all duration-300">
<div className="flex justify-between items-center mb-2">
<div className="flex items-center">
<div className="w-8 h-8 rounded-full bg-purple-600/20 flex items-center justify-center mr-3">
<i className="fas fa-crown text-purple-600"></i>
</div>
<div>
<span className="text-sm text-white block">Confidence</span>
<span className="text-xs text-white/50">Most frequent topic</span>
</div>
</div>
<div className="flex flex-col items-end">
<span className="text-sm font-medium text-white">30%</span>
<span className="text-xs text-green-400 flex items-center">
<i className="fas fa-arrow-up text-xs mr-1"></i>5%
</span>
</div>
</div>
<div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
<div className="h-full bg-gradient-to-r from-purple-500 to-purple-600 rounded-full" style={{ width: '30%' }}></div>
</div>
</div>
<div className="bg-gray-700/30 rounded-lg p-3 hover:bg-gray-700/50 transition-all duration-300">
<div className="flex justify-between items-center mb-2">
<div className="flex items-center">
<div className="w-8 h-8 rounded-full bg-pink-500/20 flex items-center justify-center mr-3">
<i className="fas fa-heart text-pink-500"></i>
</div>
<div>
<span className="text-sm text-white block">Health</span>
<span className="text-xs text-white/50">Growing trend</span>
</div>
</div>
<div className="flex flex-col items-end">
<span className="text-sm font-medium text-white">25%</span>
<span className="text-xs text-green-400 flex items-center">
<i className="fas fa-arrow-up text-xs mr-1"></i>3%
</span>
</div>
</div>
<div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
<div className="h-full bg-gradient-to-r from-pink-500 to-pink-600 rounded-full" style={{ width: '25%' }}></div>
</div>
</div>
<div className="bg-gray-700/30 rounded-lg p-3 hover:bg-gray-700/50 transition-all duration-300">
<div className="flex justify-between items-center mb-2">
<div className="flex items-center">
<div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center mr-3">
<i className="fas fa-star text-orange-500"></i>
</div>
<div>
<span className="text-sm text-white block">Love</span>
<span className="text-xs text-white/50">Needs attention</span>
</div>
</div>
<div className="flex flex-col items-end">
<span className="text-sm font-medium text-white">20%</span>
<span className="text-xs text-red-400 flex items-center">
<i className="fas fa-arrow-down text-xs mr-1"></i>2%
</span>
</div>
</div>
<div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
<div className="h-full bg-gradient-to-r from-orange-500 to-orange-600 rounded-full" style={{ width: '20%' }}></div>
</div>
</div>
</div>
<button
onClick={() => {
const modal = document.getElementById('add-topic-modal');
if (modal) modal.style.display = 'flex';
}}
className="mt-4 w-full py-2.5 bg-gray-700/50 text-white/70 rounded-lg hover:bg-gray-700 transition-all duration-300 flex items-center justify-center space-x-2 !rounded-button">
<i className="fas fa-plus-circle"></i>
<span>Add New Topic</span>
</button>
{/* Add Topic Modal */}
<div id="add-topic-modal" className="fixed inset-0 bg-black/50 hidden items-center justify-center z-50">
<div className="bg-gray-800 rounded-xl w-[340px] p-5 mx-4 border border-gray-700" onClick={e => e.stopPropagation()}>
<div className="flex justify-between items-center mb-6">
<h3 className="text-lg font-semibold text-white">Add New Topic</h3>
<button
onClick={() => {
const modal = document.getElementById('add-topic-modal');
if (modal) modal.style.display = 'none';
}}
className="text-gray-400 hover:text-white">
<i className="fas fa-times"></i>
</button>
</div>
<div className="space-y-4">
<div>
<label className="text-sm text-white mb-2 block">Topic Name</label>
<input
id="topic-name-input"
type="text"
placeholder="Enter topic name"
className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400"
/>
</div>
<div>
<label className="text-sm text-white mb-2 block">Topic Color</label>
<div className="grid grid-cols-6 gap-2">
{['#8b5cf6', '#ec4899', '#f97316', '#14b8a6', '#6366f1', '#84cc16'].map(color => (
<button
key={color}
id={`color-btn-${color.substring(1)}`}
onClick={() => {
// Remove active state from all color buttons
['#8b5cf6', '#ec4899', '#f97316', '#14b8a6', '#6366f1', '#84cc16'].forEach(c => {
const btn = document.getElementById(`color-btn-${c.substring(1)}`);
if (btn) {
btn.className = "w-8 h-8 rounded-full border-2 border-transparent hover:border-white cursor-pointer";
}
});
// Add active state to clicked button
const selectedBtn = document.getElementById(`color-btn-${color.substring(1)}`);
if (selectedBtn) {
selectedBtn.className = "w-8 h-8 rounded-full border-2 border-white cursor-pointer";
}
// Update preview icon background
const previewIconContainer = document.querySelector<HTMLElement>('.preview-icon-container');
if (previewIconContainer) {
    previewIconContainer.style.backgroundColor = `${color}20`;
}
const previewIcon = document.getElementById('preview-icon');
if (previewIcon) {
previewIcon.style.color = color;
}
}}
className="w-8 h-8 rounded-full border-2 border-transparent hover:border-white cursor-pointer"
style={{ backgroundColor: color }}
></button>
))}
</div>
</div>
<div>
<label className="text-sm text-white mb-2 block">Description (Optional)</label>
<textarea
id="topic-desc-input"
placeholder="Enter topic description"
rows={3}
className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400"
></textarea>
</div>
<div>
<label className="text-sm text-white mb-2 block">Preview</label>
<div className="bg-gray-700/30 rounded-lg p-3">
<div className="flex items-center">
<div className="w-8 h-8 rounded-full preview-icon-container bg-purple-600/20 flex items-center justify-center mr-3">
<i id="preview-icon" className="fas fa-star text-purple-600"></i>
</div>
<span className="text-sm text-white">New Topic</span>
</div>
</div>
</div>
<div className="pt-4 border-t border-gray-700">
<div className="flex space-x-3">
<button
onClick={() => {
const modal = document.getElementById('add-topic-modal');
if (modal) modal.style.display = 'none';
}}
className="flex-1 py-2.5 text-sm bg-gray-700 text-white rounded-lg hover:bg-gray-600 !rounded-button"
>
Cancel
</button>
<button
onClick={() => {
// Get form input values
const nameInput = document.getElementById('topic-name-input') as HTMLInputElement;
const descInput = document.getElementById('topic-desc-input') as HTMLTextAreaElement;
// Get selected color
const selectedColorBtn = document.querySelector('[id^="color-btn-"].border-white') as HTMLElement;
const selectedColor = selectedColorBtn ? selectedColorBtn.style.backgroundColor : '#8b5cf6';
// Validate inputs
if (!nameInput?.value) {
const toast = document.createElement('div');
toast.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-lg z-50 animate-fade-in-out';
toast.textContent = 'Please enter a topic name';
document.body.appendChild(toast);
setTimeout(() => toast.remove(), 3000);
return;
}
// Create new topic object
const newTopic = {
name: nameInput.value,
value: 0,
color: selectedColor,
description: descInput?.value || ''
};
// Get chart instance and update data
const topicChart = echarts.getInstanceByDom(document.getElementById('topic-chart') as HTMLElement);
if (topicChart) {
    const option = topicChart.getOption() as EChartsOption;
    if (option && option.series && Array.isArray(option.series)) {
        const currentData = (option.series[0] as any).data;
        const updatedData = [...currentData, {
            value: 0,
            name: newTopic.name,
            itemStyle: {
                color: selectedColor,
                shadowBlur: 5,
                shadowColor: `${selectedColor}33`
            }
        }];
        topicChart.setOption({
            series: [{
                data: updatedData
            }]
        });
    }
}
// Add new topic to list
const topicsList = document.querySelector('.space-y-4');
if (topicsList) {
const newTopicElement = document.createElement('div');
newTopicElement.className = 'bg-gray-700/30 rounded-lg p-3 hover:bg-gray-700/50 transition-all duration-300';
newTopicElement.innerHTML = `
<div class="flex justify-between items-center mb-2">
<div class="flex items-center">
<div class="w-8 h-8 rounded-full preview-icon-container flex items-center justify-center mr-3" style="background-color: ${selectedColor}20">
<i class="fas fa-star" style="color: ${selectedColor}"></i>
</div>
<div>
<span class="text-sm text-white block">${nameInput.value}</span>
<span class="text-xs text-white/50">New topic</span>
</div>
</div>
<div class="flex flex-col items-end">
<span class="text-sm font-medium text-white">0%</span>
<span class="text-xs text-cyan-400 flex items-center">
<i class="fas fa-arrow-up text-xs mr-1"></i>New
</span>
</div>
</div>
<div class="h-1.5 bg-gray-700 rounded-full overflow-hidden">
<div class="h-full bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-full" style="width: 0%"></div>
</div>
`;
topicsList.insertBefore(newTopicElement, topicsList.lastElementChild);
}
// Show success notification
const toast = document.createElement('div');
toast.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg z-50 animate-fade-in-out';
toast.textContent = 'Topic successfully added';
document.body.appendChild(toast);
setTimeout(() => toast.remove(), 3000);
// Close dialog and reset form
const modal = document.getElementById('add-topic-modal');
if (modal) {
modal.style.display = 'none';
}
if (nameInput) nameInput.value = '';
if (descInput) descInput.value = '';
}}
className="flex-1 py-2.5 text-sm bg-cyan-400 text-gray-900 rounded-lg hover:bg-cyan-500 font-medium !rounded-button"
>
Add Topic
</button>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
{/* Time Analysis */}
<div className="bg-gray-800 rounded-xl shadow-md border border-gray-700 p-4 mb-6">
<div className="flex justify-between items-center mb-6 relative">
<h3 className="text-lg font-semibold text-white">Practice Patterns</h3>
<div className="relative">
<button
id="practice-settings-btn"
onClick={() => {
const dropdown = document.getElementById('practice-settings-dropdown');
if (dropdown) {
const isVisible = dropdown.classList.contains('opacity-100');
if (isVisible) {
dropdown.classList.remove('opacity-100', 'translate-y-0');
dropdown.classList.add('opacity-0', 'translate-y-[-10px]');
setTimeout(() => {
dropdown.classList.add('hidden');
}, 200);
} else {
dropdown.classList.remove('hidden');
setTimeout(() => {
dropdown.classList.remove('opacity-0', 'translate-y-[-10px]');
dropdown.classList.add('opacity-100', 'translate-y-0');
}, 50);
}
}
}}
className="text-sm text-cyan-400 hover:text-cyan-300 !rounded-button"
>
<i className="fas fa-sliders-h"></i>
</button>
<div
id="practice-settings-dropdown"
className="absolute right-0 mt-2 w-64 bg-gray-800/95 backdrop-blur-sm border border-gray-700 rounded-xl shadow-lg z-50 hidden opacity-0 translate-y-[-10px] transition-all duration-200 ease-out"
>
<div className="p-4 space-y-4">
<div>
<label className="text-sm font-medium text-white block mb-2">Time Range</label>
<select className="w-full bg-gray-700 text-white text-sm rounded-lg border border-gray-600 p-2 focus:border-cyan-400 focus:outline-none">
<option value="7">Last 7 Days</option>
<option value="30">Last 30 Days</option>
<option value="90">Last 3 Months</option>
</select>
</div>
<div>
<label className="text-sm font-medium text-white block mb-2">Display Metrics</label>
<div className="space-y-2">
<label className="flex items-center">
<input type="checkbox" defaultChecked className="form-checkbox h-4 w-4 text-cyan-400 rounded border-gray-600 bg-gray-700"/>
<span className="ml-2 text-sm text-white">Consistency Score</span>
</label>
<label className="flex items-center">
<input type="checkbox" defaultChecked className="form-checkbox h-4 w-4 text-cyan-400 rounded border-gray-600 bg-gray-700"/>
<span className="ml-2 text-sm text-white">Focus Time</span>
</label>
<label className="flex items-center">
<input type="checkbox" defaultChecked className="form-checkbox h-4 w-4 text-cyan-400 rounded border-gray-600 bg-gray-700"/>
<span className="ml-2 text-sm text-white">Peak Hours</span>
</label>
</div>
</div>
<div>
<label className="text-sm font-medium text-white block mb-2">Practice Reminders</label>
<div className="flex items-center justify-between bg-gray-700 rounded-lg p-2">
<span className="text-sm text-white">Daily Notifications</span>
<button className="w-12 h-6 bg-cyan-400 rounded-full relative !rounded-button">
<div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
</button>
</div>
</div>
<div>
<label className="text-sm font-medium text-white block mb-2">Visualization</label>
<div className="grid grid-cols-2 gap-2">
<button
id="bar-chart-btn"
onClick={() => {
const barBtn = document.getElementById('bar-chart-btn');
const lineBtn = document.getElementById('line-chart-btn');
if (barBtn && lineBtn) {
barBtn.className = "px-3 py-1.5 bg-cyan-400 text-gray-900 text-sm rounded-lg hover:bg-cyan-500 !rounded-button";
lineBtn.className = "px-3 py-1.5 bg-gray-700 text-white text-sm rounded-lg hover:bg-gray-600 !rounded-button";
}
// Update peak hours chart
const peakHoursContainer = document.querySelector('.grid-cols-24');
if (peakHoursContainer) {
peakHoursContainer.className = "grid grid-cols-24 gap-1";
const bars = peakHoursContainer.children;
Array.from(bars).forEach((bar: Element) => {
if (bar instanceof HTMLElement) {
bar.className = bar.className.replace('rounded-t-sm', 'rounded-lg');
bar.style.height = '48px';
const value = bar.style.height;
bar.style.height = value === '100%' ? '48px' : value === '60%' ? '32px' : '16px';
}
});
}
// Update weekly activity chart
const weeklyBars = document.querySelectorAll('.h-16.w-6');
weeklyBars.forEach((bar: Element) => {
if (bar instanceof HTMLElement) {
bar.className = bar.className.replace('rounded-full', 'rounded-lg');
const innerBar = bar.querySelector('div');
if (innerBar instanceof HTMLElement) {
innerBar.className = innerBar.className.replace('rounded-full', 'rounded-lg');
}
}
});
}}
className="px-3 py-1.5 bg-gray-700 text-white text-sm rounded-lg hover:bg-gray-600 !rounded-button">
<i className="fas fa-chart-bar mr-1"></i> Bar
</button>
<button
id="line-chart-btn"
onClick={() => {
const barBtn = document.getElementById('bar-chart-btn');
const lineBtn = document.getElementById('line-chart-btn');
if (barBtn && lineBtn) {
barBtn.className = "px-3 py-1.5 bg-gray-700 text-white text-sm rounded-lg hover:bg-gray-600 !rounded-button";
lineBtn.className = "px-3 py-1.5 bg-cyan-400 text-gray-900 text-sm rounded-lg hover:bg-cyan-500 !rounded-button";
}
// Update peak hours chart
const peakHoursContainer = document.querySelector('.grid-cols-24');
if (peakHoursContainer) {
peakHoursContainer.className = "grid grid-cols-24 gap-1 h-12";
const bars = peakHoursContainer.children;
Array.from(bars).forEach((bar: Element) => {
if (bar instanceof HTMLElement) {
bar.className = bar.className.replace('rounded-lg', 'rounded-t-sm');
const value = bar.style.height;
bar.style.height = value === '48px' ? '100%' : value === '32px' ? '60%' : '30%';
}
});
}
// Update weekly activity chart
const weeklyBars = document.querySelectorAll('.h-16.w-6');
weeklyBars.forEach((bar: Element) => {
if (bar instanceof HTMLElement) {
bar.className = bar.className.replace('rounded-lg', 'rounded-full');
const innerBar = bar.querySelector('div');
if (innerBar instanceof HTMLElement) {
innerBar.className = innerBar.className.replace('rounded-lg', 'rounded-full');
}
}
});
}}
className="px-3 py-1.5 bg-cyan-400 text-gray-900 text-sm rounded-lg hover:bg-cyan-500 !rounded-button">
<i className="fas fa-chart-line mr-1"></i> Line
</button>
</div>
</div>
</div>
<div className="border-t border-gray-700 p-3">
<button
onClick={() => {
// Get settings values
const timeRange = document.querySelector('#practice-settings-dropdown select') as HTMLSelectElement;
const consistencyCheck = document.querySelector('#practice-settings-dropdown input[type="checkbox"]:nth-child(1)') as HTMLInputElement;
const focusTimeCheck = document.querySelector('#practice-settings-dropdown input[type="checkbox"]:nth-child(2)') as HTMLInputElement;
const peakHoursCheck = document.querySelector('#practice-settings-dropdown input[type="checkbox"]:nth-child(3)') as HTMLInputElement;
// Save settings
const settings = {
timeRange: timeRange?.value || '7',
showConsistency: consistencyCheck?.checked || true,
showFocusTime: focusTimeCheck?.checked || true,
showPeakHours: peakHoursCheck?.checked || true
};
// Update UI based on settings
const consistencyCard = document.querySelector<HTMLElement>('.text-white/70:contains("Consistency")');
const focusTimeCard = document.querySelector<HTMLElement>('.text-white/70:contains("Focus Time")');
const peakHoursSection = document.querySelector<HTMLElement>('h4:contains("Peak Practice Hours")');
if (consistencyCard && consistencyCard.parentElement) {
    consistencyCard.parentElement.style.display = settings.showConsistency ? 'block' : 'none';
}
if (focusTimeCard && focusTimeCard.parentElement) {
    focusTimeCard.parentElement.style.display = settings.showFocusTime ? 'block' : 'none';
}
if (peakHoursSection && peakHoursSection.parentElement) {
    peakHoursSection.parentElement.style.display = settings.showPeakHours ? 'block' : 'none';
}
// Close dropdown
const dropdown = document.getElementById('practice-settings-dropdown');
if (dropdown) {
dropdown.classList.remove('opacity-100', 'translate-y-0');
dropdown.classList.add('opacity-0', 'translate-y-[-10px]');
setTimeout(() => {
dropdown.classList.add('hidden');
}, 200);
}
// Show success message
const toast = document.createElement('div');
toast.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg z-50 animate-fade-in-out';
toast.textContent = 'Settings updated successfully';
document.body.appendChild(toast);
setTimeout(() => toast.remove(), 3000);
}}
className="w-full bg-cyan-400 text-gray-900 text-sm font-medium py-2 rounded-lg hover:bg-cyan-500 !rounded-button">
Apply Changes
</button>
</div>
</div>
</div>
</div>
<div className="grid grid-cols-2 gap-4 mb-6">
<div className="bg-gray-700/50 rounded-lg p-4">
<div className="flex items-center justify-between mb-3">
<div className="text-sm text-white/70">Consistency</div>
<div className="h-8 w-8 rounded-full bg-cyan-400/20 flex items-center justify-center">
<i className="fas fa-check text-cyan-400"></i>
</div>
</div>
<div className="text-2xl font-bold text-white mb-1">85%</div>
<div className="text-xs text-white/50">Same time daily</div>
</div>
<div className="bg-gray-700/50 rounded-lg p-4">
<div className="flex items-center justify-between mb-3">
<div className="text-sm text-white/70">Focus Time</div>
<div className="h-8 w-8 rounded-full bg-purple-400/20 flex items-center justify-center">
<i className="fas fa-clock text-purple-400"></i>
</div>
</div>
<div className="text-2xl font-bold text-white mb-1">5.2m</div>
<div className="text-xs text-white/50">Avg. duration</div>
</div>
</div>
<div className="space-y-6">
<div>
<h4 className="text-sm font-medium text-white mb-3">Peak Practice Hours</h4>
<div className="grid grid-cols-24 gap-1 h-12">
{[...Array(24)].map((_, i) => (
<div
key={i}
className={`rounded-t-sm ${
i >= 6 && i <= 10 ? 'bg-cyan-400' :
i >= 4 && i <= 12 ? 'bg-cyan-400/40' : 'bg-gray-700'
}`}
style={{ height: `${
i >= 6 && i <= 10 ? '100%' :
i >= 4 && i <= 12 ? '60%' : '30%'
}` }}
></div>
))}
</div>
<div className="flex justify-between mt-2 text-xs text-white/50">
<span>12 AM</span>
<span>6 AM</span>
<span>12 PM</span>
<span>6 PM</span>
<span>12 AM</span>
</div>
</div>
<div>
<h4 className="text-sm font-medium text-white mb-3">Weekly Activity</h4>
<div className="flex items-center justify-between">
{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
<div key={day} className="text-center">
<div className={`h-16 w-6 rounded-full ${
i < 5 ? 'bg-cyan-400/20' : 'bg-gray-700'
} relative overflow-hidden`}>
<div
className="absolute bottom-0 w-full bg-cyan-400 rounded-full"
style={{ height: `${i < 5 ? (i + 3) * 15 : 0}%` }}
></div>
</div>
<div className="mt-2 text-xs text-white/50">{day}</div>
</div>
))}
</div>
</div>
</div>
</div>
</div>
)}
{/* History View */}
{activeTab === 'history' && (
<div id="history-list" className="space-y-4 min-h-[calc(100vh-400px)]">
{affirmations.map((affirmation, index) => (
<div key={index} className="bg-white rounded-xl shadow-sm p-4">
<div className="flex justify-between items-start mb-2">
<div className="text-sm text-gray-500">{affirmation.date}</div>
<div className="flex items-center text-sm text-gray-500">
<i className="far fa-clock mr-1"></i>
<span>{affirmation.time}</span>
</div>
</div>
<p className="text-gray-800 mb-3 italic">"{affirmation.text}"</p>
<div className="flex justify-between items-center">
<div className="flex items-center space-x-2">
<span className="text-lg">{affirmation.mood}</span>
<span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">
{affirmation.topic}
</span>
</div>
<div className="flex space-x-2">
<button
id={`favorite-btn-${index}`}
onClick={() => {
const btn = document.getElementById(`favorite-btn-${index}`);
const icon = btn?.querySelector('i');
if (btn && icon) {
const isFavorited = icon.classList.contains('text-pink-500');
if (isFavorited) {
icon.classList.remove('text-pink-500');
icon.classList.add('text-gray-600');
btn.classList.remove('bg-pink-100');
btn.classList.add('bg-gray-100');
// Show unfavorite toast
const toast = document.createElement('div');
toast.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-6 py-3 rounded-lg z-50 animate-fade-in-out';
toast.textContent = 'Removed from favorites';
document.body.appendChild(toast);
setTimeout(() => toast.remove(), 3000);
} else {
icon.classList.remove('text-gray-600');
icon.classList.add('text-pink-500');
btn.classList.remove('bg-gray-100');
btn.classList.add('bg-pink-100');
// Show favorite toast
const toast = document.createElement('div');
toast.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-6 py-3 rounded-lg z-50 animate-fade-in-out';
toast.textContent = 'Added to favorites';
document.body.appendChild(toast);
setTimeout(() => toast.remove(), 3000);
}
}
}}
className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 cursor-pointer hover:bg-gray-200 !rounded-button"
>
<i className="fas fa-heart"></i>
</button>
<button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 cursor-pointer hover:bg-gray-200 !rounded-button">
<i className="fas fa-share-alt"></i>
</button>
</div>
</div>
</div>
))}
<button
id="load-more-btn"
onClick={() => {
const button = document.getElementById('load-more-btn');
const historyContainer = document.getElementById('history-list');
if (button && historyContainer) {
// Show loading state
button.innerHTML = `
<div class="flex items-center justify-center">
<div class="w-5 h-5 border-2 border-purple-700 border-t-transparent rounded-full animate-spin mr-2"></div>
<span>Loading...</span>
</div>
`;
(button as HTMLButtonElement).disabled = true;
button.className = "w-full bg-gray-100 text-purple-700/50 py-3 rounded-xl font-medium cursor-not-allowed !rounded-button";
// Simulate loading delay
setTimeout(() => {
// Generate new affirmation entries
const newAffirmations = [
{
date: 'May 23, 2025',
time: '8:20 AM',
text: 'I embrace challenges as opportunities for growth and learning.',
mood: '💪',
topic: 'Growth'
},
{
date: 'May 22, 2025',
time: '8:15 AM',
text: 'I am worthy of success and happiness in all areas of my life.',
mood: '✨',
topic: 'Confidence'
},
{
date: 'May 21, 2025',
time: '8:30 AM',
text: 'My potential is unlimited, and I can achieve anything I set my mind to.',
mood: '🌟',
topic: 'Success'
}
];
// Create and append new affirmation cards
newAffirmations.forEach((affirmation, index) => {
const card = document.createElement('div');
card.className = 'bg-white rounded-xl shadow-sm p-4';
card.innerHTML = `
<div class="flex justify-between items-start mb-2">
<div class="text-sm text-gray-500">${affirmation.date}</div>
<div class="flex items-center text-sm text-gray-500">
<i class="far fa-clock mr-1"></i>
<span>${affirmation.time}</span>
</div>
</div>
<p class="text-gray-800 mb-3 italic">"${affirmation.text}"</p>
<div class="flex justify-between items-center">
<div class="flex items-center space-x-2">
<span class="text-lg">${affirmation.mood}</span>
<span class="text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">
${affirmation.topic}
</span>
</div>
<div class="flex space-x-2">
<button class="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 cursor-pointer hover:bg-gray-200 !rounded-button">
<i class="fas fa-heart"></i>
</button>
<button class="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 cursor-pointer hover:bg-gray-200 !rounded-button">
<i class="fas fa-share-alt"></i>
</button>
</div>
</div>
`;
historyContainer.insertBefore(card, button.parentElement);
});
// Update button state
if (newAffirmations.length < 3) {
button.innerHTML = 'No more entries';
button.className = "w-full bg-gray-50 text-gray-400 py-3 rounded-xl font-medium cursor-not-allowed !rounded-button";
(button as HTMLButtonElement).disabled = true;
} else {
button.innerHTML = 'Load More';
button.className = "w-full bg-gray-100 text-purple-700 py-3 rounded-xl font-medium cursor-pointer hover:bg-gray-200 !rounded-button";
(button as HTMLButtonElement).disabled = false;
}
}, 1500);
}
}}
className="w-full bg-gray-100 text-purple-700 py-3 rounded-xl font-medium cursor-pointer hover:bg-gray-200 !rounded-button"
>
Load More
</button>
</div>
)}
{/* Goals Section */}
<div className="bg-gray-800 rounded-xl shadow-md border border-gray-700 p-4 mb-20">
<h3 className="text-lg font-semibold text-gray-800 mb-4">Your Goals</h3>
<div className="space-y-4">
<div>
<div className="flex justify-between items-center mb-1">
<div className="flex items-center">
<i className="fas fa-fire text-amber-500 mr-2"></i>
<span className="text-white font-medium">30-Day Streak</span>
</div>
<span className="text-sm text-white">22/30</span>
</div>
<div className="h-2 bg-gray-100 rounded-full overflow-hidden">
<div className="h-full bg-amber-500 rounded-full" style={{ width: '73%' }}></div>
</div>
</div>
<div>
<div className="flex justify-between items-center mb-1">
<div className="flex items-center">
<i className="fas fa-book text-purple-600 mr-2"></i>
<span className="text-white font-medium">Try All Topics</span>
</div>
<span className="text-sm text-white">5/7</span>
</div>
<div className="h-2 bg-gray-700 rounded-full overflow-hidden">
<div className="h-full bg-cyan-400 rounded-full" style={{ width: '71%' }}></div>
</div>
</div>
<div>
<div className="flex justify-between items-center mb-1">
<div className="flex items-center">
<i className="fas fa-share-alt text-blue-500 mr-2"></i>
<span className="text-white font-medium">Share 10 Affirmations</span>
</div>
<span className="text-sm text-white">3/10</span>
</div>
<div className="h-2 bg-gray-100 rounded-full overflow-hidden">
<div className="h-full bg-blue-500 rounded-full" style={{ width: '30%' }}></div>
</div>
</div>
</div>
<>
<button
onClick={() => {
const modal = document.getElementById('add-goal-modal');
if (modal) modal.style.display = 'flex';
}}
className="mt-4 w-full bg-indigo-100 text-indigo-600 py-2 rounded-lg font-medium cursor-pointer hover:bg-indigo-200 !rounded-button"
>
<i className="fas fa-plus mr-1"></i> Add New Goal
</button>
<div id="add-goal-modal" className="fixed inset-0 bg-black/50 hidden items-center justify-center z-50">
<div className="bg-gray-800 rounded-xl w-[340px] p-5 mx-4 border border-gray-700" onClick={e => e.stopPropagation()}>
<div className="flex justify-between items-center mb-6">
<h3 className="text-lg font-semibold text-white">Create New Goal</h3>
<button
onClick={() => {
const modal = document.getElementById('add-goal-modal');
if (modal) modal.style.display = 'none';
}}
className="text-gray-400 hover:text-white"
>
<i className="fas fa-times"></i>
</button>
</div>
<div className="space-y-4">
<div>
<label className="text-sm text-white mb-2 block">Goal Name</label>
<input
id="goal-name-input"
type="text"
placeholder="Enter goal name"
className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400"
/>
</div>
<div>
<label className="text-sm text-white mb-2 block">Goal Type</label>
<select
id="goal-type-select"
className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400">
<option value="streak">Daily Streak</option>
<option value="topic">Topic Based</option>
<option value="sharing">Sharing Goal</option>
<option value="custom">Custom Goal</option>
</select>
</div>
<div>
<label className="text-sm text-white mb-2 block">Target Value</label>
<input
id="goal-target-input"
type="number"
min="1"
placeholder="Enter target number"
className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400"
/>
</div>
<div>
<label className="text-sm text-white mb-2 block">Deadline</label>
<input
id="goal-deadline-input"
type="date"
className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400"
/>
</div>
<div>
<label className="text-sm text-white mb-2 block">Choose Icon</label>
<div className="grid grid-cols-6 gap-2">
{['fire', 'star', 'heart', 'book', 'trophy', 'medal'].map(icon => (
<button
key={icon}
id={`icon-btn-${icon}`}
onClick={() => {
// Remove active state from all icon buttons
['fire', 'star', 'heart', 'book', 'trophy', 'medal'].forEach(i => {
const btn = document.getElementById(`icon-btn-${i}`);
if (btn) {
btn.className = "w-10 h-10 rounded-lg bg-gray-700 hover:bg-gray-600 flex items-center justify-center text-white/70 hover:text-cyan-400 transition-colors !rounded-button border-2 border-transparent";
}
});
// Add active state to clicked button
const selectedBtn = document.getElementById(`icon-btn-${icon}`);
if (selectedBtn) {
selectedBtn.className = "w-10 h-10 rounded-lg bg-cyan-400 flex items-center justify-center text-white transition-colors !rounded-button border-2 border-cyan-300";
}
// Update preview icon
const previewIcon = document.getElementById('preview-icon');
if (previewIcon) {
previewIcon.className = `fas fa-${icon} text-cyan-400 mr-2`;
}
}}
className="w-10 h-10 rounded-lg bg-gray-700 hover:bg-gray-600 flex items-center justify-center text-white/70 hover:text-cyan-400 transition-colors !rounded-button border-2 border-transparent"
>
<i className={`fas fa-${icon}`}></i>
</button>
))}
</div>
</div>
<div>
<label className="text-sm text-white mb-2 block">Preview</label>
<div className="bg-gray-700/30 rounded-lg p-3">
<div className="flex justify-between items-center mb-1">
<div className="flex items-center">
<i id="preview-icon" className="fas fa-fire text-cyan-400 mr-2"></i>
<span className="text-white font-medium">New Goal</span>
</div>
<span className="text-sm text-white">0/10</span>
</div>
<div className="h-2 bg-gray-700 rounded-full overflow-hidden">
<div className="h-full bg-cyan-400 rounded-full" style={{ width: '0%' }}></div>
</div>
</div>
</div>
<div className="pt-4 border-t border-gray-700">
<div className="flex space-x-3">
<button
onClick={() => {
const modal = document.getElementById('add-goal-modal');
if (modal) modal.style.display = 'none';
}}
className="flex-1 py-2.5 text-sm bg-gray-700 text-white rounded-lg hover:bg-gray-600 !rounded-button"
>
Cancel
</button>
<button
onClick={() => {
// Get form input values
const nameInput = document.getElementById('goal-name-input') as HTMLInputElement;
const typeSelect = document.getElementById('goal-type-select') as HTMLSelectElement;
const targetInput = document.getElementById('goal-target-input') as HTMLInputElement;
const deadlineInput = document.getElementById('goal-deadline-input') as HTMLInputElement;
// Validate inputs
if (!nameInput?.value || !typeSelect?.value || !targetInput?.value || !deadlineInput?.value) {
// Show error toast
const toast = document.createElement('div');
toast.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-lg z-50 animate-fade-in-out';
toast.textContent = 'Please fill in all fields';
document.body.appendChild(toast);
setTimeout(() => toast.remove(), 3000);
return;
}
// Get selected icon
const selectedIcon = document.querySelector('[id^="icon-btn-"].border-cyan-300 i')?.className.split('fa-')[1] || 'fire';
// Create new goal element
const newGoal = document.createElement('div');
newGoal.className = 'bg-gray-700/30 rounded-lg p-3 hover:bg-gray-700/50 transition-all duration-300';
newGoal.innerHTML = `
<div class="flex justify-between items-center mb-2">
<div class="flex items-center">
<div class="w-8 h-8 rounded-full bg-cyan-400/20 flex items-center justify-center mr-3">
<i class="fas fa-${selectedIcon} text-cyan-400"></i>
</div>
<div>
<span class="text-sm text-white block">${nameInput.value}</span>
<span class="text-xs text-white/50">New goal added</span>
</div>
</div>
<div class="flex flex-col items-end">
<span class="text-sm font-medium text-white">0/${targetInput.value}</span>
<span class="text-xs text-cyan-400 flex items-center">
<i class="fas fa-arrow-up text-xs mr-1"></i>0%
</span>
</div>
</div>
<div class="h-1.5 bg-gray-700 rounded-full overflow-hidden">
<div class="h-full bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-full" style="width: 0%"></div>
</div>
`;
// Add new goal to list
const goalsList = document.querySelector('.space-y-4');
if (goalsList) {
goalsList.insertBefore(newGoal, goalsList.lastElementChild);
}
// Close modal
const modal = document.getElementById('add-goal-modal');
if (modal) {
modal.style.display = 'none';
}
// Show success toast
const toast = document.createElement('div');
toast.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg z-50 animate-fade-in-out';
toast.textContent = 'Goal successfully added';
document.body.appendChild(toast);
setTimeout(() => toast.remove(), 3000);
// Reset form
nameInput.value = '';
typeSelect.value = 'streak';
targetInput.value = '';
deadlineInput.value = '';
}}
className="flex-1 py-2.5 text-sm bg-cyan-400 text-gray-900 rounded-lg hover:bg-cyan-500 font-medium !rounded-button"
>
Add Goal
</button>
</div>
</div>
</div>
</div>
</div>
</>
</div>
</div>
{/* Tab Bar */}
<div className="fixed bottom-0 w-full bg-black/90 backdrop-blur-lg border-t border-gray-800/50 px-2 py-1 grid grid-cols-5 z-50">
<a
href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/cd389063-1b07-45a6-9809-2420da51064e"
data-readdy="true"
className="flex flex-col items-center text-cyan-400 cursor-pointer no-underline"
>
<i className="fas fa-house text-lg"></i>
<span className="text-[10px] mt-0.5">Home</span>
</a>
<button className="flex flex-col items-center text-gray-500 cursor-pointer">
<i className="fas fa-compass text-lg"></i>
<span className="text-[10px] mt-0.5">Journey</span>
</button>
<button className="flex flex-col items-center text-amber-400 cursor-pointer">
<i className="fas fa-crown text-lg"></i>
<span className="text-[10px] mt-0.5">Premium</span>
</button>
<button className="flex flex-col items-center text-gray-500 cursor-pointer">
<i className="fas fa-users text-lg"></i>
<span className="text-[10px] mt-0.5">Community</span>
</button>
<button className="flex flex-col items-center text-gray-500 cursor-pointer">
<i className="fas fa-gear text-lg"></i>
<span className="text-[10px] mt-0.5">Settings</span>
</button>
</div>
</div>
);
};
export default App;
