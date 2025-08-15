"use client";
// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useEffect } from 'react';
import * as echarts from 'echarts';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
const App: React.FC = () => {
// Current date setup
const today = new Date();
const currentYear = today.getFullYear();
const currentMonth = today.getMonth();
const currentDay = today.getDate();
// State for calendar
const [selectedDate, setSelectedDate] = useState(today);
const [selectedView, setSelectedView] = useState('month');
const [selectedEventType, setSelectedEventType] = useState('all');
// Event types with colors
const eventTypes = [
{ id: 'all', name: 'All Events', color: '#00ffcc' },
{ id: 'meditation', name: 'Meditation', color: '#7c5cff' },
{ id: 'sound', name: 'Sound Healing', color: '#ff6b6b' },
{ id: 'workshop', name: 'Workshops', color: '#ffb347' },
{ id: 'community', name: 'Community', color: '#4da6ff' },
{ id: 'mindfulness', name: 'Mindfulness', color: '#66d9e8' }
];
// Sample events data
const events = [
{
id: 1,
title: 'Group Meditation Session',
date: new Date(2025, 5, 2, 19, 0),
endTime: new Date(2025, 5, 2, 20, 30),
type: 'meditation',
participants: 24,
description: 'Join us for a guided meditation session focused on stress relief and inner peace.',
location: 'Wellness Center, Room 3',
host: 'Emma Wilson',
image: 'https://readdy.ai/api/search-image?query=Group%2520meditation%2520session%2520in%2520serene%2520studio%2520space%252C%2520people%2520sitting%2520in%2520circle%2520on%2520cushions%252C%2520soft%2520ambient%2520lighting%252C%2520mindfulness%2520practice%2520visualization%252C%2520community%2520wellness%2520event%252C%2520peaceful%2520atmosphere%2520with%2520subtle%2520incense%252C%2520balanced%2520composition%2520showing%2520collective%2520meditation&width=100&height=100&seq=301&orientation=squarish'
},
{
id: 2,
title: 'Sound Bath Experience',
date: new Date(2025, 5, 5, 18, 30),
endTime: new Date(2025, 5, 5, 20, 0),
type: 'sound',
participants: 18,
description: 'Experience the healing vibrations of crystal bowls and gongs in this immersive sound journey.',
location: 'Harmony Hall',
host: 'David Johnson',
image: 'https://readdy.ai/api/search-image?query=Sound%2520bath%2520healing%2520session%2520with%2520crystal%2520bowls%2520and%2520gongs%252C%2520people%2520lying%2520on%2520yoga%2520mats%2520in%2520relaxation%2520pose%252C%2520warm%2520ambient%2520lighting%252C%2520sound%2520wave%2520visualization%252C%2520wellness%2520event%2520atmosphere%252C%2520peaceful%2520setting%2520with%2520instruments%252C%2520balanced%2520composition%2520showing%2520therapeutic%2520practice&width=100&height=100&seq=302&orientation=squarish'
},
{
id: 3,
title: 'Affirmation Writing Workshop',
date: new Date(2025, 5, 8, 11, 0),
endTime: new Date(2025, 5, 8, 12, 30),
type: 'workshop',
participants: 15,
description: 'Learn how to craft powerful personal affirmations that transform your mindset and daily life.',
location: 'Creative Studio',
host: 'Sophia Rodriguez',
image: 'https://readdy.ai/api/search-image?query=Affirmation%2520writing%2520workshop%2520with%2520diverse%2520participants%2520at%2520tables%2520with%2520journals%252C%2520bright%2520creative%2520space%252C%2520inspiration%2520boards%2520visible%252C%2520personal%2520development%2520session%252C%2520supportive%2520community%2520atmosphere%252C%2520morning%2520light%2520through%2520windows%252C%2520balanced%2520composition%2520showing%2520writing%2520practice&width=100&height=100&seq=303&orientation=squarish'
},
{
id: 4,
title: 'Community Potluck Dinner',
date: new Date(2025, 5, 10, 18, 0),
endTime: new Date(2025, 5, 10, 21, 0),
type: 'community',
participants: 32,
description: 'Bring your favorite dish and join us for an evening of connection, conversation, and delicious food.',
location: 'Community Garden',
host: 'Michael Chen',
image: 'https://readdy.ai/api/search-image?query=Community%2520potluck%2520dinner%2520in%2520garden%2520setting%252C%2520diverse%2520group%2520sharing%2520meal%2520at%2520long%2520table%252C%2520string%2520lights%2520overhead%252C%2520various%2520dishes%2520displayed%252C%2520warm%2520evening%2520atmosphere%252C%2520people%2520connecting%2520and%2520conversing%252C%2520balanced%2520composition%2520showing%2520community%2520gathering&width=100&height=100&seq=304&orientation=squarish'
},
{
id: 5,
title: 'Mindful Movement Class',
date: new Date(2025, 5, 12, 9, 0),
endTime: new Date(2025, 5, 12, 10, 0),
type: 'mindfulness',
participants: 20,
description: 'A gentle blend of yoga, tai chi, and qigong to cultivate presence and body awareness.',
location: 'Wellness Center, Main Hall',
host: 'Aisha Patel',
image: 'https://readdy.ai/api/search-image?query=Mindful%2520movement%2520class%2520with%2520diverse%2520participants%2520in%2520spacious%2520studio%252C%2520morning%2520light%2520through%2520windows%252C%2520gentle%2520yoga%2520and%2520tai%2520chi%2520poses%252C%2520wellness%2520practice%2520visualization%252C%2520calm%2520atmosphere%2520with%2520plants%252C%2520balanced%2520composition%2520showing%2520mindful%2520exercise&width=100&height=100&seq=305&orientation=squarish'
},
{
id: 6,
title: 'New Moon Meditation Circle',
date: new Date(2025, 5, 15, 20, 0),
endTime: new Date(2025, 5, 15, 21, 30),
type: 'meditation',
participants: 28,
description: 'Harness the energy of the new moon to set intentions and begin new cycles in your life.',
location: 'Serenity Garden',
host: 'James Wilson',
image: 'https://readdy.ai/api/search-image?query=New%2520moon%2520meditation%2520circle%2520in%2520garden%2520setting%252C%2520people%2520sitting%2520in%2520circle%2520with%2520candles%252C%2520evening%2520atmosphere%2520with%2520moonlight%252C%2520intention%2520setting%2520visualization%252C%2520spiritual%2520practice%2520gathering%252C%2520peaceful%2520environment%2520with%2520subtle%2520incense%252C%2520balanced%2520composition%2520showing%2520lunar%2520meditation&width=100&height=100&seq=306&orientation=squarish'
},
{
id: 7,
title: 'Crystal Bowl Sound Journey',
date: new Date(2025, 5, 18, 19, 0),
endTime: new Date(2025, 5, 18, 20, 30),
type: 'sound',
participants: 22,
description: 'Immerse yourself in the pure tones of crystal singing bowls for deep relaxation and healing.',
location: 'Harmony Hall',
host: 'David Johnson',
image: 'https://readdy.ai/api/search-image?query=Crystal%2520bowl%2520sound%2520journey%2520with%2520array%2520of%2520quartz%2520bowls%252C%2520people%2520lying%2520on%2520mats%2520in%2520relaxation%2520pose%252C%2520soft%2520ambient%2520lighting%252C%2520sound%2520healing%2520visualization%252C%2520wellness%2520event%2520atmosphere%252C%2520peaceful%2520setting%2520with%2520instruments%252C%2520balanced%2520composition%2520showing%2520therapeutic%2520practice&width=100&height=100&seq=307&orientation=squarish'
},
{
id: 8,
title: 'Gratitude Journaling Workshop',
date: new Date(2025, 5, 22, 14, 0),
endTime: new Date(2025, 5, 22, 15, 30),
type: 'workshop',
participants: 16,
description: 'Learn powerful journaling techniques to cultivate gratitude and transform your mindset.',
location: 'Creative Studio',
host: 'Emma Wilson',
image: 'https://readdy.ai/api/search-image?query=Gratitude%2520journaling%2520workshop%2520with%2520diverse%2520participants%2520writing%2520in%2520journals%252C%2520bright%2520creative%2520space%252C%2520inspiration%2520quotes%2520visible%252C%2520personal%2520development%2520session%252C%2520supportive%2520community%2520atmosphere%252C%2520afternoon%2520light%2520through%2520windows%252C%2520balanced%2520composition%2520showing%2520writing%2520practice&width=100&height=100&seq=308&orientation=squarish'
},
{
id: 9,
title: 'Community Garden Day',
date: new Date(2025, 5, 25, 10, 0),
endTime: new Date(2025, 5, 25, 14, 0),
type: 'community',
participants: 35,
description: 'Join us to plant, weed, and tend our community garden. Tools and refreshments provided.',
location: 'Community Garden',
host: 'Michael Chen',
image: 'https://readdy.ai/api/search-image?query=Community%2520garden%2520day%2520with%2520diverse%2520group%2520planting%2520and%2520tending%2520vegetables%252C%2520bright%2520sunlight%252C%2520garden%2520tools%2520and%2520watering%2520cans%252C%2520lush%2520green%2520plants%252C%2520collaborative%2520atmosphere%252C%2520people%2520of%2520all%2520ages%2520working%2520together%252C%2520balanced%2520composition%2520showing%2520community%2520gardening&width=100&height=100&seq=309&orientation=squarish'
},
{
id: 10,
title: 'Forest Bathing Walk',
date: new Date(2025, 5, 28, 9, 0),
endTime: new Date(2025, 5, 28, 11, 0),
type: 'mindfulness',
participants: 18,
description: 'Experience the Japanese practice of shinrin-yoku (forest bathing) to reduce stress and boost wellbeing.',
location: 'Evergreen Trail',
host: 'Sophia Rodriguez',
image: 'https://readdy.ai/api/search-image?query=Forest%2520bathing%2520walk%2520with%2520small%2520group%2520in%2520lush%2520green%2520forest%252C%2520morning%2520light%2520filtering%2520through%2520trees%252C%2520mindful%2520walking%2520practice%252C%2520nature%2520connection%2520visualization%252C%2520peaceful%2520atmosphere%2520with%2520birds%2520and%2520streams%252C%2520balanced%2520composition%2520showing%2520shinrin-yoku%2520practice&width=100&height=100&seq=310&orientation=squarish'
}
];
// Get events for selected date
const getEventsForDate = (date: Date) => {
return events.filter(event =>
event.date.getDate() === date.getDate() &&
event.date.getMonth() === date.getMonth() &&
event.date.getFullYear() === date.getFullYear() &&
(selectedEventType === 'all' || event.type === selectedEventType)
);
};
// Get events for selected month
const getEventsForMonth = (year: number, month: number) => {
return events.filter(event =>
event.date.getMonth() === month &&
event.date.getFullYear() === year &&
(selectedEventType === 'all' || event.type === selectedEventType)
);
};
// Check if a date has events
const hasEvents = (date: Date) => {
return events.some(event =>
event.date.getDate() === date.getDate() &&
event.date.getMonth() === date.getMonth() &&
event.date.getFullYear() === date.getFullYear() &&
(selectedEventType === 'all' || event.type === selectedEventType)
);
};
// Get days in month
const getDaysInMonth = (year: number, month: number) => {
return new Date(year, month + 1, 0).getDate();
};
// Get first day of month (0 = Sunday, 1 = Monday, etc.)
const getFirstDayOfMonth = (year: number, month: number) => {
return new Date(year, month, 1).getDay();
};
// Generate calendar days
const generateCalendarDays = () => {
const year = selectedDate.getFullYear();
const month = selectedDate.getMonth();
const daysInMonth = getDaysInMonth(year, month);
const firstDayOfMonth = getFirstDayOfMonth(year, month);
const days = [];
// Add empty cells for days before the first day of the month
for (let i = 0; i < firstDayOfMonth; i++) {
days.push(null);
}
// Add days of the month
for (let day = 1; day <= daysInMonth; day++) {
const date = new Date(year, month, day);
days.push(date);
}
return days;
};
// Format date for display
const formatDate = (date: Date) => {
return date.toLocaleDateString('en-US', {
weekday: 'short',
month: 'short',
day: 'numeric'
});
};
// Format time for display
const formatTime = (date: Date) => {
return date.toLocaleTimeString('en-US', {
hour: 'numeric',
minute: '2-digit',
hour12: true
});
};
// Get month name
const getMonthName = (date: Date) => {
return date.toLocaleDateString('en-US', { month: 'long' });
};
// Navigate to previous month
const goToPreviousMonth = () => {
const newDate = new Date(selectedDate);
newDate.setMonth(newDate.getMonth() - 1);
setSelectedDate(newDate);
};
// Navigate to next month
const goToNextMonth = () => {
const newDate = new Date(selectedDate);
newDate.setMonth(newDate.getMonth() + 1);
setSelectedDate(newDate);
};
// Get event type color
const getEventTypeColor = (type: string) => {
const eventType = eventTypes.find(et => et.id === type);
return eventType ? eventType.color : '#00ffcc';
};
// Handle date selection
const handleDateClick = (date: Date | null) => {
if (date) {
setSelectedDate(date);
}
};
// State for event details
const [selectedEvent, setSelectedEvent] = useState<number | null>(null);
const [showAllEvents, setShowAllEvents] = useState(false);
// Toggle event details
const toggleEventDetails = (eventId: number) => {
setSelectedEvent(selectedEvent === eventId ? null : eventId);
};
// Get selected date events
const selectedDateEvents = getEventsForDate(selectedDate);
return (
<div className="relative bg-[#1a2634] min-h-screen pb-16 text-white">
{/* Nav Bar */}
<div className="fixed w-full top-0 z-50 bg-[#1a2634]/80 backdrop-blur-sm border-b border-[#2a3844]">
<div className="flex justify-between items-center px-4 py-3 mt-8">
<div className="flex items-center">
<a
href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/1e866a5c-f972-412f-83c3-0e1eb30f7440"
data-readdy="true"
className="text-white hover:text-[#00ffcc] cursor-pointer no-underline mr-3"
>
<i className="fas fa-arrow-left text-lg"></i>
</a>
<div className="text-lg font-semibold text-white">Community Calendar</div>
</div>
<div className="flex items-center space-x-3">
<button className="text-white hover:text-[#00ffcc] cursor-pointer">
<i className="fas fa-search text-lg"></i>
</button>
<button className="text-white hover:text-[#00ffcc] cursor-pointer">
<i className="fas fa-filter text-lg"></i>
</button>
</div>
</div>
</div>
{/* Main Content */}
<div className="pt-28 pb-16 px-4">
{/* Calendar Header */}
<div className="mb-6">
<div className="flex justify-between items-center mb-4">
<h2 className="text-xl font-bold text-white">
{getMonthName(selectedDate)} {selectedDate.getFullYear()}
</h2>
<div className="flex space-x-2">
<button
onClick={goToPreviousMonth}
className="w-8 h-8 flex items-center justify-center bg-[#2a3844] rounded-full text-white hover:bg-[#2a3844]/80 cursor-pointer !rounded-button"
>
<i className="fas fa-chevron-left"></i>
</button>
<button
onClick={goToNextMonth}
className="w-8 h-8 flex items-center justify-center bg-[#2a3844] rounded-full text-white hover:bg-[#2a3844]/80 cursor-pointer !rounded-button"
>
<i className="fas fa-chevron-right"></i>
</button>
</div>
</div>
{/* View Selector */}
<div className="bg-[#2a3844] p-1 rounded-lg flex mb-4">
{['Month', 'Week', 'Day'].map((view) => (
<button
key={view}
onClick={() => setSelectedView(view.toLowerCase())}
className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${
selectedView === view.toLowerCase()
? 'bg-[#00ffcc] text-[#1a2634] font-medium'
: 'text-white hover:bg-[#1a2634]/50'
}`}
>
{view}
</button>
))}
</div>
{/* Event Type Filter */}
<div className="mb-4">
<div className="flex overflow-x-auto py-1 hide-scrollbar">
<div className="flex space-x-2">
{eventTypes.map((type) => (
<button
key={type.id}
onClick={() => setSelectedEventType(type.id)}
className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap cursor-pointer !rounded-button ${
selectedEventType === type.id
? `bg-[${type.color}] text-[#1a2634]`
: `bg-[#2a3844] text-[${type.color}]`
}`}
style={{
backgroundColor: selectedEventType === type.id ? type.color : '#2a3844',
color: selectedEventType === type.id ? '#1a2634' : type.color
}}
>
{type.name}
</button>
))}
</div>
</div>
</div>
</div>
{/* Calendar Grid */}
<div className="mb-6 bg-[#2a3844] rounded-xl overflow-hidden shadow-sm">
{/* Weekday Headers */}
<div className="grid grid-cols-7 text-center py-2 border-b border-[#3a4854]">
{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
<div key={day} className="text-white/70 text-xs font-medium">
{day}
</div>
))}
</div>
{/* Calendar Days */}
<div className="grid grid-cols-7 gap-1 p-2">
{generateCalendarDays().map((date, index) => (
<div
key={index}
onClick={() => handleDateClick(date)}
className={`aspect-square p-1 rounded-lg flex flex-col items-center justify-center cursor-pointer ${
date
? date.getDate() === today.getDate() &&
date.getMonth() === today.getMonth() &&
date.getFullYear() === today.getFullYear()
? 'bg-[#00ffcc] text-[#1a2634]'
: date.getDate() === selectedDate.getDate() &&
date.getMonth() === selectedDate.getMonth() &&
date.getFullYear() === selectedDate.getFullYear()
? 'bg-[#3a4854] text-white'
: 'hover:bg-[#3a4854] text-white'
: ''
}`}
>
{date && (
<>
<span className="text-sm font-medium">{date.getDate()}</span>
{hasEvents(date) && (
<div className="mt-1 flex space-x-1">
{getEventsForDate(date).slice(0, 3).map((event, i) => (
<div
key={i}
className="w-1.5 h-1.5 rounded-full"
style={{ backgroundColor: getEventTypeColor(event.type) }}
></div>
))}
</div>
)}
</>
)}
</div>
))}
</div>
</div>
{/* Selected Date Events */}
<div className="mb-4">
<h3 className="text-lg font-medium text-white mb-3">
Events for {formatDate(selectedDate)}
</h3>
{selectedDateEvents.length > 0 ? (
<div className="space-y-4">
{selectedDateEvents.map((event) => (
<div
key={event.id}
className="bg-[#2a3844] rounded-xl overflow-hidden shadow-sm"
>
<div
className="p-4 cursor-pointer"
onClick={() => toggleEventDetails(event.id)}
>
<div className="flex items-start">
<img
src={event.image}
alt={event.title}
className="w-16 h-16 rounded-lg mr-3 object-cover"
/>
<div className="flex-1">
<div className="flex justify-between items-start">
<h4 className="text-white font-medium text-sm">{event.title}</h4>
<span
className="text-xs px-2 py-0.5 rounded-full"
style={{
backgroundColor: `${getEventTypeColor(event.type)}30`,
color: getEventTypeColor(event.type)
}}
>
{eventTypes.find(t => t.id === event.type)?.name}
</span>
</div>
<p className="text-white/70 text-xs mb-1">
{formatTime(event.date)} - {formatTime(event.endTime)}
</p>
<p className="text-white/70 text-xs mb-1">
{event.location}
</p>
<p className="text-white/50 text-xs">
{event.participants} participants • Hosted by {event.host}
</p>
</div>
</div>
{/* Event Details (expandable) */}
{selectedEvent === event.id && (
<div className="mt-3 pt-3 border-t border-[#3a4854]">
<p className="text-white/80 text-sm mb-3">{event.description}</p>
<div className="flex space-x-2">
<button className="flex-1 bg-[#00ffcc] text-[#1a2634] text-sm font-medium px-4 py-2 rounded-lg cursor-pointer hover:bg-[#00ffcc]/80 !rounded-button">
Join Event
</button>
<button className="flex items-center justify-center w-10 h-10 bg-[#3a4854] text-white rounded-lg cursor-pointer hover:bg-[#3a4854]/80 !rounded-button">
<i className="far fa-calendar-plus"></i>
</button>
<button className="flex items-center justify-center w-10 h-10 bg-[#3a4854] text-white rounded-lg cursor-pointer hover:bg-[#3a4854]/80 !rounded-button">
<i className="far fa-share-square"></i>
</button>
</div>
</div>
)}
</div>
</div>
))}
</div>
) : (
<div className="bg-[#2a3844] rounded-xl p-6 text-center">
<div className="w-16 h-16 bg-[#3a4854] rounded-full flex items-center justify-center mx-auto mb-3">
<i className="far fa-calendar-times text-2xl text-white/50"></i>
</div>
<h4 className="text-white font-medium mb-1">No Events Found</h4>
<p className="text-white/50 text-sm">
There are no events scheduled for this date.
</p>
</div>
)}
</div>
{/* Upcoming Events Section */}
<div className="mb-8">
<div className="flex justify-between items-center mb-3">
<h2 className="text-lg font-medium text-white">Upcoming Events</h2>
<button onClick={() => setShowAllEvents(true)} className="text-[#00ffcc] text-sm cursor-pointer">See All</button>
</div>
<div className="space-y-4">
{events
.filter(event => event.date >= today && (selectedEventType === 'all' || event.type === selectedEventType))
.sort((a, b) => a.date.getTime() - b.date.getTime())
.slice(0, 3)
.map(event => (
<div key={event.id} className="bg-[#2a3844] rounded-xl overflow-hidden shadow-sm">
<div className="flex p-3">
<img src={event.image} alt={event.title} className="w-16 h-16 rounded-lg mr-3 object-cover" />
<div className="flex-1">
<div className="flex justify-between items-start">
<h3 className="text-white font-medium text-sm">{event.title}</h3>
<span
className="text-xs px-2 py-0.5 rounded-full"
style={{
backgroundColor: `${getEventTypeColor(event.type)}30`,
color: getEventTypeColor(event.type)
}}
>
{eventTypes.find(t => t.id === event.type)?.name}
</span>
</div>
<p className="text-white/70 text-xs mb-1">
{formatDate(event.date)} • {formatTime(event.date)}
</p>
<p className="text-white/50 text-xs">{event.participants} participants</p>
</div>
</div>
</div>
))}
</div>
</div>
</div>

{/* All Upcoming Events Modal */}
{showAllEvents && (
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4">
    <div className="bg-[#1a2634] w-full max-h-[80vh] rounded-xl overflow-hidden shadow-xl">
      <div className="p-4 border-b border-[#2a3844] flex justify-between items-center">
        <h2 className="text-lg font-medium text-white">All Upcoming Events</h2>
        <button 
          onClick={() => setShowAllEvents(false)}
          className="text-white/70 hover:text-white"
        >
          <i className="fas fa-times text-xl"></i>
        </button>
      </div>
      <div className="p-4 overflow-y-auto max-h-[calc(80vh-4rem)]">
        <div className="space-y-4">
          {events
            .filter(event => event.date >= today && (selectedEventType === 'all' || event.type === selectedEventType))
            .sort((a, b) => a.date.getTime() - b.date.getTime())
            .map(event => (
              <div key={event.id} className="bg-[#2a3844] rounded-xl overflow-hidden shadow-sm">
                <div className="flex p-3">
                  <img src={event.image} alt={event.title} className="w-16 h-16 rounded-lg mr-3 object-cover" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="text-white font-medium text-sm">{event.title}</h3>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: `${getEventTypeColor(event.type)}30`,
                          color: getEventTypeColor(event.type)
                        }}
                      >
                        {eventTypes.find(t => t.id === event.type)?.name}
                      </span>
                    </div>
                    <p className="text-white/70 text-xs mb-1">
                      {formatDate(event.date)} • {formatTime(event.date)}
                    </p>
                    <p className="text-white/50 text-xs">{event.participants} participants</p>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  </div>
)}

{/* Add Event Button (FAB) */}
<a
href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/0a2f5454-8a01-42df-ba47-6152e0a05c62"
data-readdy="true"
className="fixed bottom-20 right-4 w-14 h-14 rounded-full bg-[#00ffcc] flex items-center justify-center text-[#1a2634] shadow-lg hover:bg-[#00ffcc]/80 cursor-pointer z-40 !rounded-button no-underline"
>
<i className="fas fa-plus text-xl"></i>
</a>
{/* Tab Bar */}
<div className="fixed bottom-0 w-full bg-[#1a2634]/80 backdrop-blur-sm border-t border-[#2a3844] px-6 py-4 grid grid-cols-4 gap-4 z-50">
<a
href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/cd389063-1b07-45a6-9809-2420da51064e"
data-readdy="true"
className="flex flex-col items-center justify-center text-white/50 hover:text-[#00ffcc] cursor-pointer no-underline"
>
<i className="fas fa-home text-xl mb-1"></i>
<span className="text-xs">Home</span>
</a>
<a
href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/75199fcb-7e70-4b4a-af99-56265cf68735"
data-readdy="true"
className="flex flex-col items-center justify-center text-white/50 hover:text-[#00ffcc] cursor-pointer no-underline"
>
<i className="fas fa-compass text-xl mb-1"></i>
<span className="text-xs">Explore</span>
</a>
<a
href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/1e866a5c-f972-412f-83c3-0e1eb30f7440"
data-readdy="true"
className="flex flex-col items-center justify-center text-[#00ffcc] cursor-pointer no-underline"
>
<i className="fas fa-users text-xl mb-1"></i>
<span className="text-xs">Community</span>
</a>
<a
href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/08ee2d93-2296-48e5-bc7b-9c7f97a086ea"
data-readdy="true"
className="flex flex-col items-center justify-center text-white/50 hover:text-[#00ffcc] cursor-pointer no-underline"
>
<i className="fas fa-user text-xl mb-1"></i>
<span className="text-xs">Profile</span>
</a>
</div>
<style jsx>{`
.hide-scrollbar::-webkit-scrollbar {
display: none;
}
.hide-scrollbar {
-ms-overflow-style: none;
scrollbar-width: none;
}
`}</style>
</div>
);
};
export default App;
