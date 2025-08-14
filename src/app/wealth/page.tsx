"use client";
// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState } from 'react';
import Link from 'next/link';

interface Contact {
id: string;
name: string;
phone: string;
initials: string;
bgColor: string;
}
const App: React.FC = () => {
const [messageTitle, setMessageTitle] = useState('');
const [messageContent, setMessageContent] = useState('');
const [date, setDate] = useState('');
const [showContactModal, setShowContactModal] = useState(false);
const [searchQuery, setSearchQuery] = useState('');
const [selectedContacts, setSelectedContacts] = useState<Contact[]>([
{
id: '1',
name: 'Ananya Patel',
phone: '+91 9876543210',
initials: 'AP',
bgColor: 'bg-purple-600'
}
]);
const [tempSelectedContacts, setTempSelectedContacts] = useState<Set<string>>(new Set());
const contacts: Contact[] = [
{ id: '1', name: 'Ananya Patel', phone: '+91 9876543210', initials: 'AP', bgColor: 'bg-purple-600' },
{ id: '2', name: 'Rahul Kumar', phone: '+91 9876543211', initials: 'RK', bgColor: 'bg-blue-600' },
{ id: '3', name: 'Priya Singh', phone: '+91 9876543212', initials: 'PS', bgColor: 'bg-green-600' },
{ id: '4', name: 'Dev Sharma', phone: '+91 9876543213', initials: 'DS', bgColor: 'bg-red-600' },
{ id: '5', name: 'Neha Gupta', phone: '+91 9876543214', initials: 'NG', bgColor: 'bg-yellow-600' }
];
const [time, setTime] = useState('');
const [repeatOption, setRepeatOption] = useState('Never');
const [showRepeatOptions, setShowRepeatOptions] = useState(false);
const [selectedDays, setSelectedDays] = useState<string[]>([]);
const [showHelpModal, setShowHelpModal] = useState(false);
const [showConfirmationModal, setShowConfirmationModal] = useState(false);
const [showSuccessToast, setShowSuccessToast] = useState(false);
const [showCloseConfirmation, setShowCloseConfirmation] = useState(false);
const handleScheduleMessage = () => {
setShowConfirmationModal(true);
};
const handleClose = () => {
if (messageTitle || messageContent || selectedContacts.length > 0 || time || selectedDays.length > 0) {
setShowCloseConfirmation(true);
} else {
// If no changes, close directly
// You can add navigation logic here
}
};
const handleConfirmSchedule = () => {
setShowConfirmationModal(false);
setShowSuccessToast(true);
setTimeout(() => {
setShowSuccessToast(false);
}, 3000);
};
return (
<div className="flex flex-col items-center justify-start min-h-screen bg-gray-900 text-gray-200 w-full md:max-w-md mx-auto relative pb-20">
{/* Close button */}
<div id="closeButton" className="absolute top-8 right-6 cursor-pointer" onClick={handleClose}>
<i className="fas fa-times text-gray-400 text-2xl"></i>
</div>
{/* Close Confirmation Modal */}
{showCloseConfirmation && (
<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
<div className="bg-gray-900 w-[343px] rounded-lg p-4">
<div className="mb-4">
<h3 className="text-gray-200 text-lg font-medium mb-2">Discard Changes?</h3>
<p className="text-gray-400 text-sm">You have unsaved changes. Are you sure you want to leave? Your changes will be lost.</p>
</div>
<div className="flex justify-end space-x-3">
<button
className="px-4 py-2 text-gray-200 bg-gray-800 rounded-md !rounded-button"
onClick={() => setShowCloseConfirmation(false)}
>
Cancel
</button>
<button
className="px-4 py-2 text-white bg-red-500 rounded-md !rounded-button"
onClick={() => {
setShowCloseConfirmation(false);
window.location.href = '/dashboard/deep-affirm';
}}
>
Discard Changes
</button>
</div>
</div>
</div>
)}
{/* Help button */}
<div className="absolute top-8 right-16 cursor-pointer" onClick={() => setShowHelpModal(true)}>
<i className="fas fa-question-circle text-cyan-500 text-2xl"></i>
</div>
{/* Upload SMS Picture */}
<div className="flex flex-col items-center mt-24 mb-8">
<div className="w-24 h-24 rounded-full bg-gray-800 flex items-center justify-center mb-4">
<i className="fas fa-camera text-cyan-500 text-3xl"></i>
</div>
<p className="text-gray-200 text-lg font-medium">Upload SMS Picture</p>
<p className="text-gray-400 text-sm mt-1">This will be shown when recipient gets your message</p>
</div>
{/* Phone Number */}
<div className="w-full px-6 mb-5">
<label className="block text-gray-400 text-sm mb-2">Your Phone Number</label>
<input
type="text"
value="+91 9876543210"
disabled
className="w-full bg-gray-800 border-none rounded-md p-3 text-gray-200 !rounded-button"
/>
<p className="text-gray-500 text-xs mt-1">Pre-registered number from your account</p>
</div>
{/* Message Content */}
<div className="w-full px-6 mb-5">
<div className="flex items-center gap-2 mb-2 relative group">
<label className="block text-gray-400 text-sm">Message Content</label>
<div className="relative">
<i className="fas fa-info-circle text-cyan-500 text-sm cursor-help"></i>
<div className="absolute left-0 bottom-full mb-2 w-[280px] hidden group-hover:block">
<div className="bg-gray-800 p-4 rounded-lg shadow-lg !rounded-button">
<div className="flex justify-between items-center mb-3">
<h4 className="text-cyan-500 text-sm font-medium">Message Writing Tips</h4>
<button className="text-gray-400 hover:text-gray-300">
<i className="fas fa-times text-xs"></i>
</button>
</div>
<div className="text-gray-300 text-xs space-y-3">
<div className="flex items-start">
<i className="fas fa-check text-cyan-500 mr-2 mt-1"></i>
<span>Write in present tense: "I have received a huge tender from Venus Digital."</span>
</div>
<div className="flex items-start">
<i className="fas fa-bullseye text-cyan-500 mr-2 mt-1"></i>
<span>Be specific: "Venus Digital awarded me ₹1 Cr. project."</span>
</div>
<div className="flex items-start">
<i className="fas fa-heart text-cyan-500 mr-2 mt-1"></i>
<span>Add emotion: "I feel grateful and excited!"</span>
</div>
<div className="flex items-start">
<i className="fas fa-thumbs-up text-cyan-500 mr-2 mt-1"></i>
<span>Stay positive: "I attract high-value clients."</span>
</div>
<div className="flex items-start">
<i className="fas fa-lightbulb text-cyan-500 mr-2 mt-1"></i>
<span>Make it believable: "I'm confidently leading the Venus Digital project."</span>
</div>
<div className="flex items-start mt-4 bg-gray-700 p-2 rounded">
<i className="fas fa-meditation text-cyan-400 mr-2 mt-1"></i>
<span>Tips: Read aloud, visualize it, focus on one goal, and personalize with real names.</span>
</div>
</div>
</div>
</div>
</div>
</div>
<input
type="text"
placeholder="Message title"
value={messageTitle}
onChange={(e) => setMessageTitle(e.target.value)}
className="w-full bg-gray-800 border-none rounded-md p-3 mb-2 text-gray-200 !rounded-button"
/>
<textarea
placeholder="Type your message here"
value={messageContent}
onChange={(e) => setMessageContent(e.target.value)}
rows={4}
className="w-full bg-gray-800 border-none rounded-md p-3 text-gray-200 resize-none !rounded-button"
/>
</div>
{/* Schedule */}
<div className="w-full px-6 mb-5">
<div className="flex justify-between items-center mb-2">
<label className="block text-gray-400 text-sm">Schedule</label>
</div>
{/* Repeat Option */}
<div className="relative mb-4">
<div
className="flex justify-between items-center bg-gray-800 rounded-md p-3 cursor-pointer !rounded-button"
onClick={() => setShowRepeatOptions(!showRepeatOptions)}
>
<span className="text-gray-400 text-sm">Repeat</span>
<div className="flex items-center">
<span className="text-gray-200 mr-2">{repeatOption}</span>
<i className={`fas fa-chevron-${showRepeatOptions ? 'up' : 'down'} text-gray-500 text-xs`}></i>
</div>
</div>
{showRepeatOptions && (
<div className="absolute top-full left-0 right-0 bg-gray-800 rounded-md mt-1 z-10 shadow-lg !rounded-button">
{['Never', 'Daily', 'Custom', 'Random'].map((option) => (
<div
key={option}
className="p-3 hover:bg-gray-700 cursor-pointer"
onClick={() => {
setRepeatOption(option);
setShowRepeatOptions(false);
}}
>
{option}
</div>
))}
</div>
)}
</div>
{/* Date and Time Selection based on Repeat Option */}
{repeatOption !== 'Never' && (
<div className="space-y-4">
{repeatOption === 'Custom' && (
<>
<div className="flex items-center justify-center">
<div className="flex-1">
<label className="block text-gray-500 text-[11px] mb-1 font-bold text-center">From Date</label>
<div className="relative">
<div className="flex space-x-3">
<div className="flex-1">
<select className="w-full bg-gray-800 border-none rounded-md p-2.5 text-gray-200 text-xs appearance-none !rounded-button">
<option value="">Month</option>
{Array.from({ length: 12 }, (_, i) => {
const date = new Date(2024, i, 1);
return (
<option key={i} value={i + 1}>
{date.toLocaleString('default', { month: 'long' })}
</option>
);
})}
</select>
</div>
<div className="flex-1">
<select className="w-full bg-gray-800 border-none rounded-md p-2.5 text-gray-200 text-xs appearance-none !rounded-button">
<option value="">Day</option>
{Array.from({ length: 31 }, (_, i) => (
<option key={i} value={i + 1}>{i + 1}</option>
))}
</select>
</div>
<div className="flex-1">
<select className="w-full bg-gray-800 border-none rounded-md p-2.5 text-gray-200 text-xs appearance-none !rounded-button">
<option value="">Year</option>
{Array.from({ length: 5 }, (_, i) => {
const year = new Date().getFullYear() + i;
return (
<option key={year} value={year}>{year}</option>
);
})}
</select>
</div>
</div>
</div>
</div>
<div className="mx-4 h-[45px] w-[2px] bg-gray-700 mt-6 self-center"></div>
<div className="flex-1">
<label className="block text-gray-500 text-[11px] mb-1 font-bold text-center">To Date</label>
<div className="relative">
<div className="flex space-x-3">
<div className="flex-1">
<select className="w-full bg-gray-800 border-none rounded-md p-2.5 text-gray-200 text-xs appearance-none !rounded-button">
<option value="">Month</option>
{Array.from({ length: 12 }, (_, i) => {
const date = new Date(2024, i, 1);
return (
<option key={i} value={i + 1}>
{date.toLocaleString('default', { month: 'long' })}
</option>
);
})}
</select>
</div>
<div className="flex-1">
<select className="w-full bg-gray-800 border-none rounded-md p-2.5 text-gray-200 text-xs appearance-none !rounded-button">
<option value="">Day</option>
{Array.from({ length: 31 }, (_, i) => (
<option key={i} value={i + 1}>{i + 1}</option>
))}
</select>
</div>
<div className="flex-1">
<select className="w-full bg-gray-800 border-none rounded-md p-2.5 text-gray-200 text-xs appearance-none !rounded-button">
<option value="">Year</option>
{Array.from({ length: 5 }, (_, i) => {
const year = new Date().getFullYear() + i;
return (
<option key={year} value={year}>{year}</option>
);
})}
</select>
</div>
</div>
</div>
</div>
</div>
<div className="mt-4">
<label className="block text-gray-500 text-xs mb-2">Select Days</label>
<div className="grid grid-cols-7 gap-1">
{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => {
const isSelected = selectedDays.includes(day);
return (
<button
key={day}
onClick={() => {
if (isSelected) {
setSelectedDays(selectedDays.filter(d => d !== day));
} else {
setSelectedDays([...selectedDays, day]);
}
}}
className={`${isSelected ? 'bg-cyan-500 text-gray-900' : 'bg-gray-800 text-gray-300'} px-3 py-2 rounded-md text-[11px] hover:opacity-90 !rounded-button w-full transition-colors duration-200`}
>
{day}
</button>
);
})}
</div>
</div>
</>
)}
{repeatOption !== 'Never' && repeatOption !== 'Random' && (
<div className="flex space-x-4">
<div className="flex-1">
<label className="block text-gray-500 text-xs mb-1">From Time</label>
<div className="relative">
<input
type="time"
value={time}
onChange={(e) => setTime(e.target.value)}
className="w-full bg-gray-800 border-none rounded-md p-3 text-gray-200 appearance-none !rounded-button"
/>
<i className="fas fa-clock absolute right-3 top-1/2 transform -translate-y-1/2 text-white pointer-events-none"></i>
</div>
</div>
<div className="flex-1">
<label className="block text-gray-500 text-xs mb-1">To Time</label>
<div className="relative">
<input
type="time"
className="w-full bg-gray-800 border-none rounded-md p-3 text-gray-200 appearance-none !rounded-button"
/>
<i className="fas fa-clock absolute right-3 top-1/2 transform -translate-y-1/2 text-white pointer-events-none"></i>
</div>
</div>
</div>
)}
{repeatOption === 'Random' && (
<div className="space-y-4">
<div className="flex space-x-4">
<div className="flex-1">
<label className="block text-gray-500 text-xs mb-1">From Time</label>
<div className="relative">
<input
type="time"
value={time}
onChange={(e) => setTime(e.target.value)}
className="w-full bg-gray-800 border-none rounded-md p-3 text-gray-200 appearance-none !rounded-button"
/>
<i className="fas fa-clock absolute right-3 top-1/2 transform -translate-y-1/2 text-white pointer-events-none"></i>
</div>
</div>
<div className="flex-1">
<label className="block text-gray-500 text-xs mb-1">To Time</label>
<div className="relative">
<input
type="time"
className="w-full bg-gray-800 border-none rounded-md p-3 text-gray-200 appearance-none !rounded-button"
/>
<i className="fas fa-clock absolute right-3 top-1/2 transform -translate-y-1/2 text-white pointer-events-none"></i>
</div>
</div>
</div>
<div className="mt-4 p-3 bg-gray-800 rounded-md !rounded-button">
<p className="text-sm text-gray-400">Messages will be sent at random times between the selected time range using a mix of AI-generated and custom messages.</p>
</div>
</div>
)}
</div>
)}
</div>
{/* Recipient Info */}
<div className="w-full px-6">
<div className="flex flex-col gap-3 mb-3">
{selectedContacts.map((contact) => (
<div key={contact.id} className="flex items-center justify-between bg-gray-800 rounded-lg p-3 w-full">
<div className="flex items-center">
<div className={`w-12 h-12 rounded-full ${contact.bgColor} flex items-center justify-center text-white text-lg mr-3`}>
{contact.initials}
</div>
<div>
<span className="text-gray-200 text-base block">{contact.name}</span>
<span className="text-gray-400 text-sm block">{contact.phone}</span>
</div>
</div>
<button
className="text-gray-400 hover:text-gray-200 p-2"
onClick={() => setSelectedContacts(selectedContacts.filter(c => c.id !== contact.id))}
>
<i className="fas fa-times"></i>
</button>
</div>
))}
</div>
<div className="flex justify-between items-center">
<span className="text-gray-400 text-sm">{selectedContacts.length}/3 contacts selected</span>
<button
className={`text-cyan-500 text-sm cursor-pointer ${selectedContacts.length >= 3 ? 'opacity-50 cursor-not-allowed' : ''}`}
onClick={() => {
if (selectedContacts.length < 3) {
if (!('contacts' in navigator)) {
setShowContactModal(true);
setTempSelectedContacts(new Set(selectedContacts.map(c => c.id)));
} else {
const permissionRequest = async () => {
try {
const permission = await navigator.permissions.query({ name: 'contacts' });
if (permission.state === 'granted') {
setShowContactModal(true);
setTempSelectedContacts(new Set(selectedContacts.map(c => c.id)));
} else {
const result = window.confirm('Would you like to import contacts from your phone book? This will help you select recipients easily.');
if (result) {
setShowContactModal(true);
setTempSelectedContacts(new Set(selectedContacts.map(c => c.id)));
}
}
} catch (error) {
setShowContactModal(true);
setTempSelectedContacts(new Set(selectedContacts.map(c => c.id)));
}
};
permissionRequest();
}
}
}}
>
{selectedContacts.length >= 3 ? 'Contact limit reached' : 'Add More Recipients'}
</button>
</div>
</div>
{/* Contact Selection Modal */}
{showContactModal && (
<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
<div className="bg-gray-900 w-[343px] rounded-lg p-4">
<div className="flex justify-between items-center mb-4">
<h3 className="text-gray-200 text-lg font-medium">Select Contacts</h3>
<button
className="text-gray-400 hover:text-gray-200"
onClick={() => setShowContactModal(false)}
>
<i className="fas fa-times"></i>
</button>
</div>
<div className="relative mb-4">
<input
type="text"
placeholder="Search contacts..."
value={searchQuery}
onChange={(e) => setSearchQuery(e.target.value)}
className="w-full bg-gray-800 border-none rounded-md pl-10 pr-3 py-2 text-gray-200 !rounded-button"
/>
<i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"></i>
</div>
<div className="max-h-[300px] overflow-y-auto mb-4">
{contacts
.filter(contact =>
contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
contact.phone.includes(searchQuery)
)
.map(contact => (
<div
key={contact.id}
className="flex items-center justify-between p-3 hover:bg-gray-800 rounded-md cursor-pointer"
onClick={() => {
if (!tempSelectedContacts.has(contact.id) && tempSelectedContacts.size >= 3) {
return;
}
setTempSelectedContacts(prev => {
const newSet = new Set(prev);
if (newSet.has(contact.id)) {
newSet.delete(contact.id);
} else {
newSet.add(contact.id);
}
return newSet;
});
}}
>
<div className="flex items-center">
<div className={`w-8 h-8 rounded-full ${contact.bgColor} flex items-center justify-center text-white text-sm mr-3`}>
{contact.initials}
</div>
<div>
<p className="text-gray-200 text-sm">{contact.name}</p>
<p className="text-gray-500 text-xs">{contact.phone}</p>
</div>
</div>
<div className={`w-5 h-5 rounded border ${tempSelectedContacts.has(contact.id) ? 'bg-cyan-500 border-cyan-500' : 'border-gray-600'} flex items-center justify-center`}>
{tempSelectedContacts.has(contact.id) && <i className="fas fa-check text-xs text-white"></i>}
</div>
</div>
))}
</div>
<div className="flex justify-end space-x-3">
<button
className="px-4 py-2 text-gray-200 bg-gray-800 rounded-md !rounded-button"
onClick={() => setShowContactModal(false)}
>
Cancel
</button>
<button
className="px-4 py-2 text-gray-900 bg-cyan-500 rounded-md !rounded-button"
onClick={() => {
setSelectedContacts(contacts.filter(contact => tempSelectedContacts.has(contact.id)));
setShowContactModal(false);
}}
>
Add Selected
</button>
</div>
</div>
</div>
)}
{/* Help Modal */}
{showHelpModal && (
<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
<div className="bg-gray-900 w-[343px] rounded-lg p-4 max-h-[80vh] overflow-y-auto">
<div className="flex justify-between items-center mb-4">
<h3 className="text-cyan-500 text-lg font-medium">Scheduling Help</h3>
<button
className="text-gray-400 hover:text-gray-200"
onClick={() => setShowHelpModal(false)}
>
<i className="fas fa-times"></i>
</button>
</div>
<div className="space-y-4 text-gray-300">
<div>
<h4 className="text-cyan-400 font-medium mb-2">Repeat Options</h4>
<ul className="space-y-2 text-sm">
<li className="flex items-start">
<i className="fas fa-circle text-[6px] mt-1.5 mr-2 text-cyan-500"></i>
<span><span className="text-white font-medium">Never:</span> Send the message only once at the scheduled time.</span>
</li>
<li className="flex items-start">
<i className="fas fa-circle text-[6px] mt-1.5 mr-2 text-cyan-500"></i>
<span><span className="text-white font-medium">Daily:</span> Send the message every day at the specified time range.</span>
</li>
<li className="flex items-start">
<i className="fas fa-circle text-[6px] mt-1.5 mr-2 text-cyan-500"></i>
<span><span className="text-white font-medium">Custom:</span> Select specific days of the week and date range for sending messages.</span>
</li>
<li className="flex items-start">
<i className="fas fa-circle text-[6px] mt-1.5 mr-2 text-cyan-500"></i>
<span><span className="text-white font-medium">Random:</span> Messages sent at random times within your specified time range.</span>
</li>
</ul>
</div>
<div>
<h4 className="text-cyan-400 font-medium mb-2">Best Practices</h4>
<ul className="space-y-2 text-sm">
<li className="flex items-start">
<i className="fas fa-check text-cyan-500 mr-2"></i>
<span>Set a consistent schedule for better manifestation results</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-cyan-500 mr-2"></i>
<span>Use the Random option to create a more natural message pattern</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-cyan-500 mr-2"></i>
<span>Schedule messages during times when you're likely to check your phone</span>
</li>
<li className="flex items-start">
<i className="fas fa-check text-cyan-500 mr-2"></i>
<span>For manifestation purposes, morning and night schedules work best</span>
</li>
</ul>
</div>
<div className="bg-gray-800 p-3 rounded-md">
<h4 className="text-cyan-400 font-medium mb-2">Pro Tips</h4>
<p className="text-sm mb-3">For maximum effectiveness, set your desired messages like:</p>
<ul className="text-sm space-y-2 mb-3">
<li className="flex items-start">
<i className="fas fa-circle text-[6px] mt-1.5 mr-2 text-cyan-500"></i>
<span>"I received my dream salary of $150,000 annually"</span>
</li>
<li className="flex items-start">
<i className="fas fa-circle text-[6px] mt-1.5 mr-2 text-cyan-500"></i>
<span>"My stock investments yielded 40% returns"</span>
</li>
<li className="flex items-start">
<i className="fas fa-circle text-[6px] mt-1.5 mr-2 text-cyan-500"></i>
<span>"I secured a $1M tender from XYZ company"</span>
</li>
</ul>
<p className="text-sm mb-3">Add relevant pictures to strengthen your manifestation - like a success celebration, business meeting, or stock market graph.</p>
<div className="bg-red-500/10 p-3 rounded border border-red-500/20">
<p className="text-xs text-red-400">Important Notice: Do not include any links in your SMS messages. We are not responsible for any suspicious or fraudulent activities. This app is for personal manifestation purposes only.</p>
</div>
</div>
<div className="bg-gray-800 p-3 rounded-md">
<h4 className="text-cyan-400 font-medium mb-2">Need More Help?</h4>
<p className="text-sm">Visit our knowledge base for detailed tutorials or contact support at support@manifestsms.com for personalized assistance.</p>
</div>
</div>
<button
className="w-full mt-4 bg-cyan-500 text-gray-900 font-medium py-2.5 rounded-md !rounded-button"
onClick={() => setShowHelpModal(false)}
>
Got It
</button>
</div>
</div>
)}
{/* Confirmation Modal */}
{showConfirmationModal && (
<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
<div className="bg-gray-900 w-[343px] rounded-lg p-4">
<div className="flex justify-between items-center mb-4">
<h3 className="text-cyan-500 text-lg font-medium">Confirm Schedule</h3>
<button
className="text-gray-400 hover:text-gray-200"
onClick={() => setShowConfirmationModal(false)}
>
<i className="fas fa-times"></i>
</button>
</div>
<div className="space-y-4 text-gray-300">
<div>
<h4 className="text-gray-400 text-sm mb-1">Message</h4>
<p className="text-gray-200 font-medium">{messageTitle || "Untitled Message"}</p>
<p className="text-gray-400 text-sm mt-2 line-clamp-3">{messageContent || "No content provided"}</p>
</div>
<div>
<h4 className="text-gray-400 text-sm mb-1">Recipients ({selectedContacts.length})</h4>
<div className="flex flex-wrap gap-2">
{selectedContacts.map(contact => (
<div key={contact.id} className="flex items-center bg-gray-800 rounded-full px-3 py-1">
<div className={`w-5 h-5 rounded-full ${contact.bgColor} flex items-center justify-center text-white text-xs mr-2`}>
{contact.initials}
</div>
<span className="text-gray-200 text-sm">{contact.name}</span>
</div>
))}
</div>
</div>
<div>
<h4 className="text-gray-400 text-sm mb-1">Schedule</h4>
<div className="bg-gray-800 p-3 rounded-md">
<div className="flex justify-between">
<span className="text-gray-300">Repeat:</span>
<span className="text-cyan-400">{repeatOption}</span>
</div>
{repeatOption !== 'Never' && (
<div className="flex justify-between mt-2">
<span className="text-gray-300">Time:</span>
<span className="text-cyan-400">{time || "Not set"}</span>
</div>
)}
{repeatOption === 'Custom' && selectedDays.length > 0 && (
<div className="flex justify-between mt-2">
<span className="text-gray-300">Days:</span>
<span className="text-cyan-400">{selectedDays.join(', ')}</span>
</div>
)}
</div>
</div>
</div>
<div className="flex justify-between mt-6">
<button
className="px-4 py-2 text-gray-200 bg-gray-800 rounded-md flex-1 mr-3 !rounded-button"
onClick={() => setShowConfirmationModal(false)}
>
Edit
</button>
<button
id="confirmScheduleBtn"
className="px-4 py-2 text-gray-900 bg-cyan-500 rounded-md flex-1 !rounded-button"
onClick={handleConfirmSchedule}
>
Confirm
</button>
</div>
</div>
</div>
)}
{/* Success Toast */}
{showSuccessToast && (
<div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-gray-800 text-cyan-500 px-4 py-3 rounded-md shadow-lg flex items-center z-50 !rounded-button">
<i className="fas fa-check-circle mr-2"></i>
<span>Message scheduled successfully!</span>
</div>
)}
{/* Schedule Message Button */}
<div className="w-full px-6 mt-6">
<button
id="scheduleMessageBtn"
className="w-full bg-cyan-500 text-gray-900 font-medium py-3 text-base rounded-md !rounded-button"
onClick={handleScheduleMessage}
>
Schedule Message
</button>
</div>
      {/* Bottom Navigation */}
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
