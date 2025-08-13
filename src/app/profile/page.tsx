"use client";

// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useState } from 'react';

const App: React.FC = () => {
const [activeTab, setActiveTab] = useState('profile');
const [showPasswordModal, setShowPasswordModal] = useState(false);
const [showPhotoModal, setShowPhotoModal] = useState(false);
const [showProfileModal, setShowProfileModal] = useState(false);
const [showDisplayNameModal, setShowDisplayNameModal] = useState(false);
const [showEmailPreferencesModal, setShowEmailPreferencesModal] = useState(false);
const [showNotificationSettingsModal, setShowNotificationSettingsModal] = useState(false);
const [showLanguageModal, setShowLanguageModal] = useState(false);
const [selectedLanguage, setSelectedLanguage] = useState('English');
const [showThemeModal, setShowThemeModal] = useState(false);
const [selectedTheme, setSelectedTheme] = useState('Light');
const [showPrivacySettingsModal, setShowPrivacySettingsModal] = useState(false);
const [showNumerologyModal, setShowNumerologyModal] = useState(false);
const [numerologyForm, setNumerologyForm] = useState({
firstName: 'Alexander',
birthDate: '1990-07-15'
});
const [showDataManagementModal, setShowDataManagementModal] = useState(false);
const [selectedDataTypes, setSelectedDataTypes] = useState({
profile: true,
activities: true,
preferences: true,
achievements: true
});
const [dataRetention, setDataRetention] = useState('forever');
const [privacySettings, setPrivacySettings] = useState({
profileVisibility: 'private',
dataSharing: false,
activityTracking: true,
thirdPartyIntegrations: false,
adPersonalization: false,
locationSharing: false,
searchVisibility: true,
messagePrivacy: 'everyone',
contentVisibility: 'followers'
});
const [showSoundSettingsModal, setShowSoundSettingsModal] = useState(false);
const [soundSettings, setSoundSettings] = useState({
meditationVolume: 70,
notificationVolume: 60,
soundEffects: true,
soundTheme: 'nature',
backgroundSounds: {
rain: true,
ocean: false,
forest: false,
wind: false,
stream: false
}
});
const [emailPreferences, setEmailPreferences] = useState({
dailySummary: true,
promotionalEmails: false,
sessionReminders: true,
achievementNotifications: true,
communityUpdates: false,
frequency: 'daily'
});
const [notificationSettings, setNotificationSettings] = useState({
dailyAffirmations: true,
sessionReminders: true,
achievementAlerts: true,
communityUpdates: false,
productNews: false,
notificationSound: 'chime',
quietHoursEnabled: false,
quietHoursStart: '22:00',
quietHoursEnd: '07:00',
deliveryPreference: 'both'
});
const [selectedImage, setSelectedImage] = useState<File | null>(null);
const [croppedImage, setCroppedImage] = useState<string | null>(null);
const [showCamera, setShowCamera] = useState(false);
const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
const videoRef = React.useRef<HTMLVideoElement>(null);
const canvasRef = React.useRef<HTMLCanvasElement>(null);
// Profile form state
const [profileForm, setProfileForm] = useState({
name: "Alexander Mitchell",
email: "alex.mitchell@example.com",
bio: "Passionate about mindfulness and personal growth. Love exploring new meditation techniques."
});
const [displayName, setDisplayName] = useState("Alexander Mitchell");
const [tempDisplayName, setTempDisplayName] = useState("Alexander Mitchell");
const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
setProfileForm({
...profileForm,
[e.target.name]: e.target.value
});
};
const handleDisplayNameSubmit = async (e: React.FormEvent) => {
e.preventDefault();
const formElement = e.target as HTMLFormElement;
const formData = new URLSearchParams();
formData.append('displayName', tempDisplayName);
try {
const response = await fetch('https://readdy.ai/api/form/d0uhs11opp3hpmj4ahog', {
method: 'POST',
headers: {
'Content-Type': 'application/x-www-form-urlencoded',
},
body: formData
});
if (response.ok) {
setDisplayName(tempDisplayName);
setShowDisplayNameModal(false);
alert('Display name updated successfully');
} else {
throw new Error('Failed to update display name');
}
} catch (error) {
console.error('Error:', error);
alert('Failed to update display name. Please try again.');
}
};
const handleProfileSubmit = async (e: React.FormEvent) => {
e.preventDefault();
const formElement = e.target as HTMLFormElement;
const formData = new URLSearchParams();
// Get form data
const formElements = formElement.elements as unknown as HTMLFormControlsCollection;
for (let i = 0; i < formElements.length; i++) {
const element = formElements[i] as HTMLInputElement | HTMLTextAreaElement;
if (element.name && element.value) {
if (element.value.length > 500) {
alert('Text content exceeds 500 characters limit');
return;
}
formData.append(element.name, element.value);
}
}
try {
const response = await fetch(formElement.action, {
method: 'POST',
headers: {
'Content-Type': 'application/x-www-form-urlencoded',
},
body: formData
});
if (response.ok) {
setShowProfileModal(false);
// Show success message
alert('Profile updated successfully');
} else {
throw new Error('Failed to update profile');
}
} catch (error) {
console.error('Error:', error);
alert('Failed to update profile. Please try again.');
}
};
const startCamera = async () => {
try {
const stream = await navigator.mediaDevices.getUserMedia({
video: { facingMode },
audio: false
});
setCameraStream(stream);
if (videoRef.current) {
videoRef.current.srcObject = stream;
}
setShowCamera(true);
} catch (err) {
console.error('Error accessing camera:', err);
}
};
const stopCamera = () => {
if (cameraStream) {
cameraStream.getTracks().forEach(track => track.stop());
setCameraStream(null);
}
setShowCamera(false);
};
const switchCamera = async () => {
const newFacingMode = facingMode === 'user' ? 'environment' : 'user';
setFacingMode(newFacingMode);
if (cameraStream) {
cameraStream.getTracks().forEach(track => track.stop());
}
try {
const newStream = await navigator.mediaDevices.getUserMedia({
video: { facingMode: newFacingMode },
audio: false
});
setCameraStream(newStream);
if (videoRef.current) {
videoRef.current.srcObject = newStream;
}
} catch (err) {
console.error('Error switching camera:', err);
}
};
const capturePhoto = () => {
if (videoRef.current && canvasRef.current) {
const video = videoRef.current;
const canvas = canvasRef.current;
canvas.width = video.videoWidth;
canvas.height = video.videoHeight;
const context = canvas.getContext('2d');
if (context) {
context.drawImage(video, 0, 0, canvas.width, canvas.height);
canvas.toBlob((blob) => {
if (blob) {
const file = new File([blob], 'camera-photo.jpg', { type: 'image/jpeg' });
setSelectedImage(file);
stopCamera();
}
}, 'image/jpeg');
}
}
};
const [passwordForm, setPasswordForm] = useState({
currentPassword: '',
newPassword: '',
confirmPassword: ''
});
const [passwordError, setPasswordError] = useState('');
const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
setPasswordForm({
...passwordForm,
[e.target.name]: e.target.value
});
setPasswordError('');
};
const validatePassword = () => {
if (passwordForm.newPassword.length < 8) {
setPasswordError('Password must be at least 8 characters long');
return false;
}
if (!/[A-Z]/.test(passwordForm.newPassword)) {
setPasswordError('Password must contain at least one uppercase letter');
return false;
}
if (!/[a-z]/.test(passwordForm.newPassword)) {
setPasswordError('Password must contain at least one lowercase letter');
return false;
}
if (!/[0-9]/.test(passwordForm.newPassword)) {
setPasswordError('Password must contain at least one number');
return false;
}
if (!/[!@#$%^&*]/.test(passwordForm.newPassword)) {
setPasswordError('Password must contain at least one special character (!@#$%^&*)');
return false;
}
if (passwordForm.newPassword !== passwordForm.confirmPassword) {
setPasswordError('Passwords do not match');
return false;
}
return true;
};
const handleSubmit = async (e: React.FormEvent) => {
e.preventDefault();
if (validatePassword()) {
try {
const formData = new URLSearchParams();
formData.append('currentPassword', passwordForm.currentPassword);
formData.append('newPassword', passwordForm.newPassword);
const response = await fetch('https://readdy.ai/api/form/d0u7pv6ibuhhfj1s07rg', {
method: 'POST',
headers: {
'Content-Type': 'application/x-www-form-urlencoded',
},
body: formData
});
if (response.ok) {
setShowPasswordModal(false);
setPasswordForm({
currentPassword: '',
newPassword: '',
confirmPassword: ''
});
} else {
setPasswordError('Failed to update password. Please try again.');
}
} catch (error) {
setPasswordError('An error occurred. Please try again later.');
}
}
};
// User profile data
const userData = {
name: displayName,
email: "alex.mitchell@example.com",
profileImage: "https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20a%20young%20man%20with%20short%20brown%20hair%20and%20blue%20eyes%2C%20friendly%20smile%2C%20clean%20professional%20headshot%2C%20high%20quality%2C%20soft%20studio%20lighting%2C%20neutral%20background%2C%20centered%20composition%2C%20subject%20fills%2080%20percent%20of%20frame&width=120&height=120&seq=101&orientation=squarish",
joinDate: "Member since May 2023",
stats: {
streak: 12,
sessions: 145,
badges: 8
},
subscription: {
type: "Premium",
renewalDate: "June 30, 2025",
paymentMethod: "Visa •••• 4582"
}
};
// Settings sections
const settingsSections = [
{
title: "Account Settings",
items: [
{ name: "Change Password", icon: "fa-lock" },
{ name: "Email Preferences", icon: "fa-envelope" },
{ name: "Notification Settings", icon: "fa-bell" }
]
},
{
title: "App Preferences",
items: [
{ name: "Language", icon: "fa-globe", value: selectedLanguage, onClick: () => setShowLanguageModal(true) },
{ name: "Theme", icon: "fa-moon", value: selectedTheme, onClick: () => setShowThemeModal(true) }
]
},
{
title: "Privacy & Security",
items: [
{ name: "Privacy Settings", icon: "fa-shield-alt" },
{ name: "Two-Factor Authentication", icon: "fa-key", value: "Off" },
{ name: "Data Management", icon: "fa-database" }
]
}
];
return (
<div className="relative bg-[#121212] min-h-screen pb-16 text-gray-100">
{/* Nav Bar */}
<div className="fixed w-full top-0 z-50 bg-[#1a2634]/80 backdrop-blur-sm">
<div className="flex justify-between items-center px-4 py-3">
<a
href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/cd389063-1b07-45a6-9809-2420da51064e"
data-readdy="true"
className="text-white hover:text-[#00ffcc] cursor-pointer no-underline"
>
<i className="fas fa-arrow-left text-lg"></i>
</a>
<div className="text-lg font-semibold text-white">Profile</div>
<button className="text-white hover:text-[#00ffcc] cursor-pointer">
<i className="fas fa-ellipsis-v text-lg"></i>
</button>
</div>
</div>
{/* Main Content */}
<div className="pt-16 pb-16 px-4">
{/* Profile Header */}
<div className="flex flex-col items-center mt-6 mb-8">
<div className="relative">
<div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#00ffcc]">
<img
src={userData.profileImage}
alt="Profile"
className="w-full h-full object-cover"
/>
</div>
<button
id="profilePhotoButton"
onClick={() => setShowPhotoModal(true)}
className="absolute bottom-0 right-0 w-8 h-8 bg-[#00ffcc] rounded-full flex items-center justify-center text-[#1a2634] shadow-md cursor-pointer !rounded-button hover:bg-[#00ffcc]/90"
>
<i className="fas fa-camera text-sm"></i>
</button>
</div>
<h1 className="text-xl font-semibold mt-3 text-white hover:text-[#00ffcc] transition-colors">{userData.name}</h1>
<p className="text-white hover:text-[#00ffcc] transition-colors text-sm">{userData.email}</p>
<p className="text-white hover:text-[#00ffcc] transition-colors text-xs mt-1">{userData.joinDate}</p>
<button
id="editProfileButton"
onClick={() => setShowProfileModal(true)}
className="mt-4 px-4 py-2 bg-[#1a2634] text-white rounded-full text-sm font-medium flex items-center cursor-pointer hover:bg-[#2a3844] !rounded-button"
>
<i className="fas fa-edit mr-2"></i>
Edit Profile
</button>
</div>
{/* Stats Section */}
<div className="bg-[#1E1E1E] rounded-xl p-4 shadow-sm mb-6 border border-gray-800">
<div className="grid grid-cols-3 gap-4">
<div className="text-center">
<p className="text-2xl font-bold text-[#4F46E5]">{userData.stats.streak}</p>
<p className="text-xs text-white">Day Streak</p>
</div>
<div className="text-center">
<p className="text-2xl font-bold text-[#4F46E5]">{userData.stats.sessions}</p>
<p className="text-xs text-white">Sessions</p>
</div>
<div className="text-center">
<p className="text-2xl font-bold text-[#4F46E5]">{userData.stats.badges}</p>
<p className="text-xs text-white">Badges</p>
</div>
</div>
</div>
{/* Subscription Info */}
<div className="bg-[#1a2634] rounded-xl p-4 shadow-sm mb-6 text-white">
<div className="flex justify-between items-center mb-3">
<h3 className="font-medium">Subscription</h3>
<span className="bg-[#00ffcc] text-[#1a2634] text-xs font-medium px-2 py-1 rounded-full">
{userData.subscription.type}
</span>
</div>
<div className="space-y-2">
<div className="flex justify-between items-center">
<p className="text-white/70 text-sm">Renewal Date</p>
<p className="text-sm">{userData.subscription.renewalDate}</p>
</div>
<div className="flex justify-between items-center">
<p className="text-white/70 text-sm">Payment Method</p>
<p className="text-sm">{userData.subscription.paymentMethod}</p>
</div>
</div>
<a
href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/e9fc1ec3-3586-48cc-b81f-5a55eb423b64"
data-readdy="true"
className="mt-4 w-full py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg text-sm font-medium cursor-pointer hover:bg-[#00ffcc]/90 !rounded-button no-underline flex items-center justify-center"
>
Manage Subscription
</a>
</div>
{/* Numerology Settings */}
<div className="bg-[#1a2634] rounded-xl p-4 shadow-sm mb-6 text-white">
<div className="flex justify-between items-center mb-3">
<h3 className="font-medium">Numerology Profile</h3>
<button
onClick={() => setShowNumerologyModal(true)}
className="text-[#00ffcc] hover:text-[#00ffcc]/80"
>
<i className="fas fa-edit"></i>
</button>
</div>
<div className="space-y-4">
<div className="bg-[#2A2A2A] rounded-lg p-4">
<div className="flex items-center">
<div className="w-10 h-10 rounded-full bg-[#353535] flex items-center justify-center text-[#00ffcc] mr-3">
<i className="fas fa-user-circle"></i>
</div>
<div>
<h4 className="text-sm font-medium text-white">Your Numerology Data</h4>
<p className="text-xs text-gray-400">Enter your details for personalized predictions</p>
</div>
</div>
</div>
<div className="grid grid-cols-2 gap-4">
<div className="bg-[#2A2A2A] rounded-lg p-3">
<p className="text-xs text-gray-400 mb-1">First Name</p>
<p className="text-sm font-medium">{numerologyForm.firstName}</p>
</div>
<div className="bg-[#2A2A2A] rounded-lg p-3">
<p className="text-xs text-gray-400 mb-1">Birth Date</p>
<p className="text-sm font-medium">
{new Date(numerologyForm.birthDate).toLocaleDateString('en-US', {
month: 'long',
day: 'numeric',
year: 'numeric'
})}
</p>
</div>
</div>
<div className="bg-[#2A2A2A] rounded-lg p-4">
<p className="text-sm text-gray-400">Your numerology predictions will be generated based on these details. Update your information for accurate readings.</p>
</div>
</div>
</div>
{/* Tab Switcher */}
<div className="bg-[#1E1E1E] p-1 rounded-lg flex mb-6">
<button
onClick={() => setActiveTab('profile')}
className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${
activeTab === 'profile'
? 'bg-[#2A2A2A] text-[#00ffcc] font-medium shadow-sm'
: 'text-white hover:text-[#00ffcc] transition-colors'
}`}
>
Profile
</button>
<button
onClick={() => setActiveTab('activity')}
className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${
activeTab === 'activity'
? 'bg-[#2A2A2A] text-[#00ffcc] font-medium shadow-sm'
: 'text-white hover:text-[#00ffcc] transition-colors'
}`}
>
Activity
</button>
<button
onClick={() => setActiveTab('settings')}
className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${
activeTab === 'settings'
? 'bg-[#2A2A2A] text-[#00ffcc] font-medium shadow-sm'
: 'text-white hover:text-[#00ffcc] transition-colors'
}`}
>
Settings
</button>
</div>
{/* Tab Content */}
{activeTab === 'profile' && (
<div>
{/* Settings Sections */}
{settingsSections.map((section, index) => (
<div key={index} className="mb-6">
<h3 className="text-white text-sm font-medium mb-3">{section.title}</h3>
<div className="bg-[#1E1E1E] rounded-xl shadow-sm overflow-hidden border border-gray-800">
{section.items.map((item, itemIndex) => (
<button
key={itemIndex}
className="w-full flex items-center justify-between p-4 border-b border-gray-800 last:border-b-0 cursor-pointer hover:bg-[#2A2A2A] !rounded-button"
onClick={() => {
if (item.name === "Change Password") {
setShowPasswordModal(true);
} else if (item.name === "Email Preferences") {
setShowEmailPreferencesModal(true);
} else if (item.name === "Notification Settings") {
setShowNotificationSettingsModal(true);
} else if (item.name === "Privacy Settings") {
setShowPrivacySettingsModal(true);
} else if (item.name === "Data Management") {
setShowDataManagementModal(true);
}
}}
>
<div className="flex items-center">
<div className="w-8 h-8 rounded-full bg-[#2A2A2A] flex items-center justify-center text-[#00ffcc] mr-3">
<i className={`fas ${item.icon}`}></i>
</div>
<span className="text-gray-100">{item.name}</span>
</div>
<div className="flex items-center">
{item.value && (
<span
id="languageIndicator"
className="text-gray-500 text-sm mr-2 cursor-pointer hover:text-[#00ffcc] transition-colors"
onClick={() => {
if (item.name === "Language") {
setShowLanguageModal(true);
}
}}
>{item.value}</span>
)}
<i className="fas fa-chevron-right text-gray-400"></i>
</div>
</button>
))}
</div>
</div>
))}
{/* Help & Support */}
<div className="mb-6">
<h3 className="text-white text-sm font-medium mb-3">Help & Support</h3>
<div className="bg-[#1E1E1E] rounded-xl shadow-sm overflow-hidden border border-gray-800">
<a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/a6f18a24-6189-4075-acef-a67947ec4730" data-readdy="true" className="w-full flex items-center justify-between p-4 border-b border-gray-800 cursor-pointer hover:bg-[#2A2A2A] !rounded-button no-underline">
<div className="flex items-center">
<div className="w-8 h-8 rounded-full bg-[#2A2A2A] flex items-center justify-center text-[#00ffcc] mr-3">
<i className="fas fa-question-circle"></i>
</div>
<span className="text-white">Help Center</span>
</div>
<i className="fas fa-chevron-right text-gray-400"></i>
</a>
<a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/500b280d-5ddb-4ad9-8040-81d5dacce6cc" data-readdy="true" className="w-full flex items-center justify-between p-4 border-b border-gray-800 cursor-pointer hover:bg-[#2A2A2A] !rounded-button no-underline">
<div className="flex items-center">
<div className="w-8 h-8 rounded-full bg-[#2A2A2A] flex items-center justify-center text-[#00ffcc] mr-3">
<i className="fas fa-file-alt"></i>
</div>
<span className="text-white hover:text-[#00ffcc] transition-colors">Privacy Policy</span>
</div>
<i className="fas fa-chevron-right text-gray-400"></i>
</a>
<button className="w-full flex items-center justify-between p-4 cursor-pointer hover:bg-[#2A2A2A] !rounded-button">
<div className="flex items-center">
<div className="w-8 h-8 rounded-full bg-[#2A2A2A] flex items-center justify-center text-[#00ffcc] mr-3">
<i className="fas fa-file-contract"></i>
</div>
<span className="text-white hover:text-[#00ffcc] transition-colors">Terms of Service</span>
</div>
<i className="fas fa-chevron-right text-gray-400"></i>
</button>
</div>
</div>
{/* Logout & Delete */}
<div className="space-y-3 mb-6">
<button className="w-full p-4 bg-[#1E1E1E] rounded-xl shadow-sm text-red-400 font-medium flex items-center justify-center cursor-pointer hover:bg-[#2A2A2A] border border-gray-800 !rounded-button">
<i className="fas fa-sign-out-alt mr-2"></i>
Logout
</button>
<button className="w-full p-4 bg-[#1E1E1E] rounded-xl shadow-sm text-white text-sm flex items-center justify-center cursor-pointer hover:bg-[#2A2A2A] border border-gray-800 !rounded-button">
Delete Account
</button>
</div>
</div>
)}
{activeTab === 'activity' && (
<div>
{/* Weekly Activity Graph */}
<div className="bg-[#1E1E1E] rounded-xl p-4 shadow-sm mb-6 border border-gray-800">
<h3 className="text-gray-100 font-medium mb-3">Weekly Activity</h3>
<div className="h-48 mb-3">
<img
src="https://readdy.ai/api/search-image?query=Clean%20minimal%20bar%20chart%20showing%20weekly%20activity%20data%20with%20purple%20bars%20of%20varying%20heights%20representing%20different%20days%20of%20the%20week%2C%20white%20background%2C%20professional%20data%20visualization%2C%20centered%20composition%2C%20analytics%20dashboard%20element%2C%20clean%20design%20with%20subtle%20grid%20lines&width=320&height=192&seq=201&orientation=landscape"
alt="Weekly Activity Chart"
className="w-full h-full object-cover rounded-lg"
/>
</div>
<div className="flex justify-between text-xs text-white">
<span>May 25</span>
<span>May 31</span>
</div>
</div>
{/* Recent Sessions */}
<div className="mb-6">
<div className="flex justify-between items-center mb-3">
<h3 className="text-white font-medium">Recent Sessions</h3>
<a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/109d52d0-5994-433f-906a-cb9fe7b75cff" data-readdy="true" className="text-[#4F46E5] text-sm cursor-pointer no-underline">See All</a>
</div>
<div className="bg-[#1E1E1E] rounded-xl shadow-sm overflow-hidden border border-gray-800">
{[
{ title: "Morning Affirmation", date: "Today, 7:30 AM", duration: "15 min" },
{ title: "Chakra Meditation", date: "Yesterday, 6:45 PM", duration: "20 min" },
{ title: "Sound Healing", date: "May 29, 8:15 PM", duration: "30 min" },
{ title: "Wealth Affirmation", date: "May 28, 7:00 AM", duration: "10 min" }
].map((session, index) => (
<div
key={index}
className="flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0"
>
<div>
<h4 className="text-white font-medium">{session.title}</h4>
<p className="text-white text-xs">{session.date}</p>
</div>
<div className="flex items-center">
<span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full mr-2">
{session.duration}
</span>
<button className="text-gray-400 cursor-pointer !rounded-button">
<i className="fas fa-ellipsis-v"></i>
</button>
</div>
</div>
))}
</div>
</div>
{/* Achievements */}
<div className="mb-6">
<div className="flex justify-between items-center mb-3">
<h3 className="text-white font-medium">Achievements</h3>
<a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/109d52d0-5994-433f-906a-cb9fe7b75cff" data-readdy="true" className="text-[#4F46E5] text-sm cursor-pointer no-underline">See All</a>
</div>
<div className="grid grid-cols-4 gap-3">
{[
{ name: "7 Day Streak", icon: "fa-fire", unlocked: true },
{ name: "30 Sessions", icon: "fa-medal", unlocked: true },
{ name: "Early Bird", icon: "fa-sun", unlocked: true },
{ name: "Night Owl", icon: "fa-moon", unlocked: false },
{ name: "Consistency", icon: "fa-calendar-check", unlocked: false },
{ name: "Explorer", icon: "fa-compass", unlocked: true },
{ name: "Focused", icon: "fa-bullseye", unlocked: false },
{ name: "Zen Master", icon: "fa-om", unlocked: false }
].map((badge, index) => (
<div key={index} className="flex flex-col items-center">
<div className={`w-14 h-14 rounded-full mb-1 flex items-center justify-center ${
badge.unlocked
? 'bg-[#00ffcc] text-[#1E1E1E]'
: 'bg-[#2A2A2A] text-gray-600'
}`}>
<i className={`fas ${badge.icon} text-lg`}></i>
</div>
<p className="text-xs text-white text-center whitespace-nowrap overflow-hidden text-overflow-ellipsis">{badge.name}</p>
</div>
))}
</div>
</div>
</div>
)}
{activeTab === 'settings' && (
<div>
{/* Profile Customization */}
<div className="mb-6">
<h3 className="text-white text-sm font-medium mb-3">Profile Customization</h3>
<div className="bg-[#1E1E1E] rounded-xl shadow-sm overflow-hidden border border-gray-800">
<button className="w-full flex items-center justify-between p-4 border-b border-gray-800 cursor-pointer hover:bg-[#2A2A2A] !rounded-button">
<div className="flex items-center">
<div className="w-8 h-8 rounded-full bg-[#2A2A2A] flex items-center justify-center text-[#00ffcc] mr-3">
<i className="fas fa-camera"></i>
</div>
<span className="text-white">Change Profile Photo</span>
</div>
<i className="fas fa-chevron-right text-gray-400"></i>
</button>
<button 
id="editDisplayNameButton"
onClick={() => {
setTempDisplayName(displayName);
setShowDisplayNameModal(true);
}}
className="w-full flex items-center justify-between p-4 border-b border-gray-800 cursor-pointer hover:bg-[#2A2A2A] !rounded-button"
>
<div className="flex items-center">
<div className="w-8 h-8 rounded-full bg-[#2A2A2A] flex items-center justify-center text-[#00ffcc] mr-3">
<i className="fas fa-user-edit"></i>
</div>
<span className="text-white hover:text-[#00ffcc] transition-colors">Edit Display Name</span>
</div>
<i className="fas fa-chevron-right text-gray-400"></i>
</button>
<button className="w-full flex items-center justify-between p-4 border-b border-gray-800 cursor-pointer hover:bg-[#2A2A2A] !rounded-button">
<div className="flex items-center">
<div className="w-8 h-8 rounded-full bg-[#2A2A2A] flex items-center justify-center text-[#00ffcc] mr-3">
<i className="fas fa-info-circle"></i>
</div>
<span className="text-white hover:text-[#00ffcc] transition-colors">Edit Bio</span>
</div>
<i className="fas fa-chevron-right text-gray-400"></i>
</button>
<button className="w-full flex items-center justify-between p-4 cursor-pointer hover:bg-[#2A2A2A] !rounded-button">
<div className="flex items-center">
<div className="w-8 h-8 rounded-full bg-[#2A2A2A] flex items-center justify-center text-[#00ffcc] mr-3">
<i className="fas fa-tags"></i>
</div>
<span className="text-white hover:text-[#00ffcc] transition-colors">Interests & Topics</span>
</div>
<i className="fas fa-chevron-right text-gray-400"></i>
</button>
</div>
</div>
{/* Notification Settings */}
<div className="mb-6">
<h3 className="text-white text-sm font-medium mb-3">Notification Settings</h3>
<div className="bg-[#1E1E1E] rounded-xl shadow-sm overflow-hidden border border-gray-800">
{[
{ name: "Daily Affirmations", enabled: true },
{ name: "Session Reminders", enabled: true },
{ name: "Achievement Alerts", enabled: true },
{ name: "Community Updates", enabled: false },
{ name: "Product News", enabled: false }
].map((notification, index) => (
<div
key={index}
className="flex items-center justify-between p-4 border-b border-gray-800 last:border-b-0"
>
<span className="text-white">{notification.name}</span>
<div className="relative">
<input
type="checkbox"
className="sr-only"
defaultChecked={notification.enabled}
/>
<div className={`w-10 h-6 rounded-full shadow-inner ${notification.enabled ? 'bg-[#4F46E5]' : 'bg-gray-600'}`}></div>
<div className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${notification.enabled ? 'transform translate-x-4' : ''}`}></div>
</div>
</div>
))}
</div>
</div>
{/* Data & Privacy */}
<div className="mb-6">
<h3 className="text-white text-sm font-medium mb-3">Data & Privacy</h3>
<div className="bg-[#1E1E1E] rounded-xl shadow-sm overflow-hidden border border-gray-800">
<button className="w-full flex items-center justify-between p-4 border-b border-gray-800 cursor-pointer hover:bg-[#2A2A2A] !rounded-button">
<div className="flex items-center">
<div className="w-8 h-8 rounded-full bg-[#2A2A2A] flex items-center justify-center text-[#00ffcc] mr-3">
<i className="fas fa-download"></i>
</div>
<span className="text-white">Download My Data</span>
</div>
<i className="fas fa-chevron-right text-gray-400"></i>
</button>
<button className="w-full flex items-center justify-between p-4 cursor-pointer hover:bg-[#2A2A2A] !rounded-button">
<div className="flex items-center">
<div className="w-8 h-8 rounded-full bg-[#2A2A2A] flex items-center justify-center text-[#00ffcc] mr-3">
<i className="fas fa-trash-alt"></i>
</div>
<span className="text-white hover:text-[#00ffcc] transition-colors">Delete All Data</span>
</div>
<i className="fas fa-chevron-right text-gray-400"></i>
</button>
</div>
</div>
</div>
)}
</div>
{/* Tab Bar */}
<div className="fixed bottom-0 w-full bg-[#1a2634]/80 backdrop-blur-sm border-t border-[#2a3844] px-2 py-2 grid grid-cols-5 z-50">
<a
href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/cd389063-1b07-45a6-9809-2420da51064e"
data-readdy="true"
className="flex flex-col items-center text-white hover:text-[#00ffcc] cursor-pointer no-underline"
>
<i className="fas fa-home text-xl"></i>
<span className="text-xs mt-1">Home</span>
</a>
<button className="flex flex-col items-center text-white hover:text-[#00ffcc] cursor-pointer">
<i className="fas fa-calendar-alt text-xl"></i>
<span className="text-xs mt-1">Journey</span>
</button>
<button className="flex flex-col items-center cursor-pointer">
<div className="w-12 h-12 rounded-full bg-[#00ffcc] flex items-center justify-center text-[#1a2634] -mt-5 shadow-lg hover:bg-[#00ffcc]/80">
<i className="fas fa-plus text-xl"></i>
</div>
</button>
<button className="flex flex-col items-center text-white hover:text-[#00ffcc] cursor-pointer">
<i className="fas fa-users text-xl"></i>
<span className="text-xs mt-1">Community</span>
</button>
<a
href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/cd389063-1b07-45a6-9809-2420da51064e"
data-readdy="true"
className="flex flex-col items-center text-[#00ffcc] hover:text-[#00ffcc] cursor-pointer no-underline"
>
<i className="fas fa-cog text-xl"></i>
<span className="text-xs mt-1">Settings</span>
</a>
</div>
{/* Edit Display Name Modal */}
{showDisplayNameModal && (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
<div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
<div className="flex justify-between items-center mb-6">
<h3 className="text-xl font-semibold text-white">Edit Display Name</h3>
<button
onClick={() => setShowDisplayNameModal(false)}
className="text-gray-400 hover:text-white cursor-pointer"
>
<i className="fas fa-times text-lg"></i>
</button>
</div>
<form onSubmit={handleDisplayNameSubmit}>
<div className="mb-6">
<label htmlFor="displayName" className="block text-sm font-medium text-gray-300 mb-2">
Display Name
</label>
<input
id="displayName"
type="text"
name="displayName"
value={tempDisplayName}
onChange={(e) => setTempDisplayName(e.target.value)}
maxLength={50}
className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
required
/>
</div>
<div className="flex justify-end space-x-3">
<button
type="button"
onClick={() => setShowDisplayNameModal(false)}
className="px-4 py-2 text-white bg-[#2A2A2A] rounded-lg hover:bg-[#353535] !rounded-button"
>
Cancel
</button>
<button
type="submit"
className="px-4 py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg font-medium hover:bg-[#00ffcc]/90 !rounded-button"
>
Save
</button>
</div>
</form>
</div>
</div>
)}
{/* Edit Profile Modal */}
{showProfileModal && (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
<div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
<div className="flex justify-between items-center mb-6">
<h3 className="text-xl font-semibold text-white">Edit Profile</h3>
<button
onClick={() => setShowProfileModal(false)}
className="text-gray-400 hover:text-white cursor-pointer"
>
<i className="fas fa-times text-lg"></i>
</button>
</div>
<form action="https://readdy.ai/api/form/d0uhs11opp3hpmj4ahog" method="POST" onSubmit={handleProfileSubmit}>
<div className="space-y-4">
<div>
<label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
Display Name
</label>
<input
id="name"
type="text"
name="name"
value={profileForm.name}
onChange={handleProfileChange}
maxLength={500}
className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
required
/>
</div>
<div>
<label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
Email Address
</label>
<input
id="email"
type="email"
name="email"
value={profileForm.email}
onChange={handleProfileChange}
className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
required
/>
</div>
<div>
<label htmlFor="bio" className="block text-sm font-medium text-gray-300 mb-1">
Bio
</label>
<textarea
id="bio"
name="bio"
value={profileForm.bio}
onChange={handleProfileChange}
rows={4}
className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
/>
<p className="text-xs text-gray-400 mt-1">Tell us a bit about yourself (max 150 characters)</p>
</div>
</div>
<div className="flex justify-end space-x-3 mt-6">
<button
type="button"
onClick={() => setShowProfileModal(false)}
className="px-4 py-2 text-white bg-[#2A2A2A] rounded-lg hover:bg-[#353535] !rounded-button"
>
Cancel
</button>
<button
type="submit"
className="px-4 py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg font-medium hover:bg-[#00ffcc]/90 !rounded-button"
>
Save Changes
</button>
</div>
</form>
</div>
</div>
)}
{/* Photo Upload Modal */}
{showPhotoModal && (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
<div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
<div className="flex justify-between items-center mb-6">
<h3 className="text-xl font-semibold text-white">Update Profile Photo</h3>
<button
onClick={() => setShowPhotoModal(false)}
className="text-gray-400 hover:text-white"
>
<i className="fas fa-times text-lg"></i>
</button>
</div>
<div className="space-y-4">
{showCamera ? (
<div className="relative w-full h-64 bg-[#2A2A2A] rounded-lg overflow-hidden">
<video
ref={videoRef}
autoPlay
playsInline
className="w-full h-full object-cover"
/>
<canvas ref={canvasRef} className="hidden" />
<div className="absolute bottom-4 left-0 right-0 flex justify-center items-center space-x-4">
<button
onClick={switchCamera}
className="w-12 h-12 rounded-full bg-[#2A2A2A] flex items-center justify-center text-white hover:bg-[#353535] !rounded-button"
>
<i className="fas fa-sync-alt"></i>
</button>
<button
onClick={capturePhoto}
className="w-16 h-16 rounded-full bg-[#00ffcc] flex items-center justify-center text-[#1a2634] hover:bg-[#00ffcc]/90 !rounded-button"
>
<i className="fas fa-camera text-2xl"></i>
</button>
<button
onClick={stopCamera}
className="w-12 h-12 rounded-full bg-[#2A2A2A] flex items-center justify-center text-white hover:bg-[#353535] !rounded-button"
>
<i className="fas fa-times"></i>
</button>
</div>
</div>
) : selectedImage && (
<div className="relative w-full h-64 bg-[#2A2A2A] rounded-lg overflow-hidden">
<img
src={URL.createObjectURL(selectedImage)}
alt="Selected"
className="w-full h-full object-contain"
/>
</div>
)}
<div className="grid grid-cols-2 gap-3">
<label className="flex flex-col items-center justify-center p-4 bg-[#2A2A2A] rounded-lg cursor-pointer hover:bg-[#353535] !rounded-button">
<i className="fas fa-upload text-[#00ffcc] text-2xl mb-2"></i>
<span className="text-white text-sm">Upload from Device</span>
<input
type="file"
accept="image/*"
className="hidden"
onChange={(e) => {
const file = e.target.files?.[0];
if (file) {
setSelectedImage(file);
}
}}
/>
</label>
<button
className="flex flex-col items-center justify-center p-4 bg-[#2A2A2A] rounded-lg cursor-pointer hover:bg-[#353535] !rounded-button"
onClick={startCamera}
>
<i className="fas fa-camera text-[#00ffcc] text-2xl mb-2"></i>
<span className="text-white text-sm">Take Photo</span>
</button>
</div>
{selectedImage && (
<div className="flex justify-end space-x-3 mt-4">
<button
onClick={() => setSelectedImage(null)}
className="px-4 py-2 text-white bg-[#2A2A2A] rounded-lg hover:bg-[#353535] !rounded-button"
>
Cancel
</button>
<button
onClick={() => {
// Handle image save
setShowPhotoModal(false);
setSelectedImage(null);
}}
className="px-4 py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg font-medium hover:bg-[#00ffcc]/90 !rounded-button"
>
Save Photo
</button>
</div>
)}
</div>
</div>
</div>
)}
{/* Email Preferences Modal */}
{showEmailPreferencesModal && (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
<div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
<div className="flex justify-between items-center mb-6">
<h3 className="text-xl font-semibold text-white">Email Preferences</h3>
<button
onClick={() => setShowEmailPreferencesModal(false)}
className="text-gray-400 hover:text-white"
>
<i className="fas fa-times text-lg"></i>
</button>
</div>
<form action="https://readdy.ai/api/form/d0u7pv6ibuhhfj1s07rg" method="POST">
<div className="space-y-6">
<div>
<h4 className="text-sm font-medium text-gray-300 mb-4">Notification Types</h4>
<div className="space-y-4">
{[
{
id: 'dailySummary',
label: 'Daily Summary',
description: 'Get a daily recap of your meditation progress'
},
{
id: 'promotionalEmails',
label: 'Promotional Emails',
description: 'Receive updates about new features and special offers'
},
{
id: 'sessionReminders',
label: 'Session Reminders',
description: 'Get reminded about your scheduled meditation sessions'
},
{
id: 'achievementNotifications',
label: 'Achievement Notifications',
description: 'Be notified when you earn new badges or reach milestones'
},
{
id: 'communityUpdates',
label: 'Community Updates',
description: 'Stay informed about community events and activities'
}
].map((preference) => (
<div key={preference.id} className="flex items-start justify-between p-4 bg-[#2A2A2A] rounded-lg">
<div className="flex-1">
<h5 className="text-white font-medium mb-1">{preference.label}</h5>
<p className="text-gray-400 text-sm">{preference.description}</p>
</div>
<div className="relative ml-4">
<input
type="checkbox"
name={preference.id}
id={preference.id}
className="sr-only"
checked={emailPreferences[preference.id as keyof typeof emailPreferences]}
onChange={(e) => setEmailPreferences({
...emailPreferences,
[preference.id]: e.target.checked
})}
/>
<div
className={`w-10 h-6 rounded-full shadow-inner ${
emailPreferences[preference.id as keyof typeof emailPreferences]
? 'bg-[#00ffcc]'
: 'bg-gray-600'
}`}
></div>
<div
className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${
emailPreferences[preference.id as keyof typeof emailPreferences]
? 'transform translate-x-4'
: ''
}`}
></div>
</div>
</div>
))}
</div>
</div>
<div>
<h4 className="text-sm font-medium text-gray-300 mb-4">Email Frequency</h4>
<div className="grid grid-cols-3 gap-3">
{['Daily', 'Weekly', 'Never'].map((frequency) => (
<button
key={frequency}
type="button"
className={`p-3 rounded-lg text-sm font-medium text-center !rounded-button ${
emailPreferences.frequency.toLowerCase() === frequency.toLowerCase()
? 'bg-[#00ffcc] text-[#1a2634]'
: 'bg-[#2A2A2A] text-white hover:bg-[#353535]'
}`}
onClick={() => setEmailPreferences({
...emailPreferences,
frequency: frequency.toLowerCase()
})}
>
{frequency}
</button>
))}
</div>
</div>
</div>
<div className="flex justify-end space-x-3 mt-6">
<button
type="button"
onClick={() => setShowEmailPreferencesModal(false)}
className="px-4 py-2 text-white bg-[#2A2A2A] rounded-lg hover:bg-[#353535] !rounded-button"
>
Cancel
</button>
<button
type="submit"
className="px-4 py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg font-medium hover:bg-[#00ffcc]/90 !rounded-button"
>
Save Preferences
</button>
</div>
</form>
</div>
</div>
)}
{/* Notification Settings Modal */}
{showNotificationSettingsModal && (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
<div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
<div className="flex justify-between items-center mb-6">
<h3 className="text-xl font-semibold text-white">Notification Settings</h3>
<button
onClick={() => setShowNotificationSettingsModal(false)}
className="text-gray-400 hover:text-white"
>
<i className="fas fa-times text-lg"></i>
</button>
</div>
<form action="https://readdy.ai/api/form/d0u7pv6ibuhhfj1s07rg" method="POST">
<div className="space-y-6">
<div>
<h4 className="text-sm font-medium text-gray-300 mb-4">Notification Types</h4>
<div className="space-y-4">
{[
{
id: 'dailyAffirmations',
label: 'Daily Affirmations',
description: 'Get daily affirmation notifications'
},
{
id: 'sessionReminders',
label: 'Session Reminders',
description: 'Reminders for your scheduled sessions'
},
{
id: 'achievementAlerts',
label: 'Achievement Alerts',
description: 'Notifications for new achievements'
},
{
id: 'communityUpdates',
label: 'Community Updates',
description: 'Updates from your meditation community'
},
{
id: 'productNews',
label: 'Product News',
description: 'News about new features and updates'
}
].map((notification) => (
<div key={notification.id} className="flex items-start justify-between p-4 bg-[#2A2A2A] rounded-lg">
<div className="flex-1">
<h5 className="text-white font-medium mb-1">{notification.label}</h5>
<p className="text-gray-400 text-sm">{notification.description}</p>
</div>
<div className="relative ml-4">
<input
type="checkbox"
name={notification.id}
id={notification.id}
className="sr-only"
checked={notificationSettings[notification.id as keyof typeof notificationSettings]}
onChange={(e) => setNotificationSettings({
...notificationSettings,
[notification.id]: e.target.checked
})}
/>
<div
className={`w-10 h-6 rounded-full shadow-inner ${
notificationSettings[notification.id as keyof typeof notificationSettings]
? 'bg-[#00ffcc]'
: 'bg-gray-600'
}`}
></div>
<div
className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${
notificationSettings[notification.id as keyof typeof notificationSettings]
? 'transform translate-x-4'
: ''
}`}
></div>
</div>
</div>
))}
</div>
</div>
<div>
<h4 className="text-sm font-medium text-gray-300 mb-4">Notification Sound</h4>
<select
name="notificationSound"
value={notificationSettings.notificationSound}
onChange={(e) => setNotificationSettings({
...notificationSettings,
notificationSound: e.target.value
})}
className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
>
<option value="chime">Chime</option>
<option value="bell">Bell</option>
<option value="calm">Calm</option>
<option value="none">None</option>
</select>
</div>
<div>
<div className="flex items-center justify-between mb-4">
<h4 className="text-sm font-medium text-gray-300">Quiet Hours</h4>
<div className="relative">
<input
type="checkbox"
name="quietHoursEnabled"
id="quietHoursEnabled"
className="sr-only"
checked={notificationSettings.quietHoursEnabled}
onChange={(e) => setNotificationSettings({
...notificationSettings,
quietHoursEnabled: e.target.checked
})}
/>
<div
className={`w-10 h-6 rounded-full shadow-inner ${
notificationSettings.quietHoursEnabled ? 'bg-[#00ffcc]' : 'bg-gray-600'
}`}
></div>
<div
className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${
notificationSettings.quietHoursEnabled ? 'transform translate-x-4' : ''
}`}
></div>
</div>
</div>
{notificationSettings.quietHoursEnabled && (
<div className="grid grid-cols-2 gap-4">
<div>
<label className="block text-sm text-gray-400 mb-1">Start Time</label>
<input
type="time"
name="quietHoursStart"
value={notificationSettings.quietHoursStart}
onChange={(e) => setNotificationSettings({
...notificationSettings,
quietHoursStart: e.target.value
})}
className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
/>
</div>
<div>
<label className="block text-sm text-gray-400 mb-1">End Time</label>
<input
type="time"
name="quietHoursEnd"
value={notificationSettings.quietHoursEnd}
onChange={(e) => setNotificationSettings({
...notificationSettings,
quietHoursEnd: e.target.value
})}
className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
/>
</div>
</div>
)}
</div>
<div>
<h4 className="text-sm font-medium text-gray-300 mb-4">Delivery Preferences</h4>
<div className="grid grid-cols-3 gap-3">
{['Push', 'In-App', 'Both'].map((preference) => (
<button
key={preference}
type="button"
className={`p-3 rounded-lg text-sm font-medium text-center !rounded-button ${
notificationSettings.deliveryPreference.toLowerCase() === preference.toLowerCase()
? 'bg-[#00ffcc] text-[#1a2634]'
: 'bg-[#2A2A2A] text-white hover:bg-[#353535]'
}`}
onClick={() => setNotificationSettings({
...notificationSettings,
deliveryPreference: preference.toLowerCase()
})}
>
{preference}
</button>
))}
</div>
</div>
</div>
<div className="flex justify-end space-x-3 mt-6">
<button
type="button"
onClick={() => setShowNotificationSettingsModal(false)}
className="px-4 py-2 text-white bg-[#2A2A2A] rounded-lg hover:bg-[#353535] !rounded-button"
>
Cancel
</button>
<button
type="submit"
className="px-4 py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg font-medium hover:bg-[#00ffcc]/90 !rounded-button"
>
Save Preferences
</button>
</div>
</form>
</div>
</div>
)}
{/* Language Selection Modal */}
{showLanguageModal && (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
<div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
<div className="flex justify-between items-center mb-6">
<h3 className="text-xl font-semibold text-white">Select Language</h3>
<button
onClick={() => setShowLanguageModal(false)}
className="text-gray-400 hover:text-white"
>
<i className="fas fa-times text-lg"></i>
</button>
</div>
<div className="grid grid-cols-1 gap-3 mb-6">
{[
'English',
'Spanish',
'French',
'German',
'Chinese',
'Japanese',
'Korean',
'Russian',
'Portuguese',
'Italian'
].map((language) => (
<button
key={language}
onClick={() => setSelectedLanguage(language)}
className={`flex items-center justify-between p-4 rounded-lg transition-colors ${
selectedLanguage === language
? 'bg-[#00ffcc] text-[#1a2634]'
: 'bg-[#2A2A2A] text-white hover:bg-[#353535]'
} !rounded-button`}
>
<span className="font-medium">{language}</span>
{selectedLanguage === language && (
<i className="fas fa-check"></i>
)}
</button>
))}
</div>
<div className="flex justify-end space-x-3">
<button
onClick={() => setShowLanguageModal(false)}
className="px-4 py-2 text-white bg-[#2A2A2A] rounded-lg hover:bg-[#353535] !rounded-button"
>
Cancel
</button>
<button
onClick={() => {
setShowLanguageModal(false);
}}
className="px-4 py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg font-medium hover:bg-[#00ffcc]/90 !rounded-button"
>
Save
</button>
</div>
</div>
</div>
)}
{/* Password Change Modal */}
{showPasswordModal && (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
<div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
<h3 className="text-xl font-semibold text-white mb-4">Change Password</h3>
<form action="https://readdy.ai/api/form/d0u7pv6ibuhhfj1s07rg" method="POST" onSubmit={handleSubmit}>
<div className="space-y-4">
<div>
<label htmlFor="currentPassword" className="block text-sm font-medium text-gray-300 mb-1">
Current Password
</label>
<input
id="currentPassword"
type="password"
name="currentPassword"
value={passwordForm.currentPassword}
onChange={handlePasswordChange}
className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
required
/>
</div>
<div>
<label htmlFor="newPassword" className="block text-sm font-medium text-gray-300 mb-1">
New Password
</label>
<input
id="newPassword"
type="password"
name="newPassword"
value={passwordForm.newPassword}
onChange={handlePasswordChange}
className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
required
/>
</div>
<div>
<label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-1">
Confirm New Password
</label>
<input
id="confirmPassword"
type="password"
name="confirmPassword"
value={passwordForm.confirmPassword}
onChange={handlePasswordChange}
className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
required
/>
</div>
{passwordError && (
<p className="text-red-400 text-sm">{passwordError}</p>
)}
<div className="bg-[#2A2A2A] p-3 rounded-lg">
<h4 className="text-sm font-medium text-gray-300 mb-2">Password Requirements:</h4>
<ul className="text-xs text-gray-400 space-y-1">
<li>• Minimum 8 characters</li>
<li>• At least one uppercase letter</li>
<li>• At least one lowercase letter</li>
<li>• At least one number</li>
<li>• At least one special character (!@#$%^&*)</li>
</ul>
</div>
</div>
<div className="flex justify-end space-x-3 mt-6">
<button
type="button"
onClick={() => setShowPasswordModal(false)}
className="px-4 py-2 text-white bg-[#2A2A2A] rounded-lg hover:bg-[#353535] !rounded-button"
>
Cancel
</button>
<button
type="submit"
className="px-4 py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg font-medium hover:bg-[#00ffcc]/90 !rounded-button"
>
Update Password
</button>
</div>
</form>
</div>
</div>
)}
{/* Sound Settings Modal */}
{showSoundSettingsModal && (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
<div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
<div className="flex justify-between items-center mb-6">
<h3 className="text-xl font-semibold text-white">Sound Settings</h3>
<button
onClick={() => setShowSoundSettingsModal(false)}
className="text-gray-400 hover:text-white"
>
<i className="fas fa-times text-lg"></i>
</button>
</div>
<form action="https://readdy.ai/api/form/d0u7pv6ibuhhfj1s07rg" method="POST" className="space-y-6">
<div>
<h4 className="text-sm font-medium text-gray-300 mb-4">Volume Controls</h4>
<div className="space-y-4">
<div>
<div className="flex justify-between items-center mb-2">
<label className="text-sm text-white">Meditation Volume</label>
<span className="text-sm text-gray-400">{soundSettings.meditationVolume}%</span>
</div>
<input
type="range"
min="0"
max="100"
value={soundSettings.meditationVolume}
onChange={(e) => setSoundSettings({
...soundSettings,
meditationVolume: parseInt(e.target.value)
})}
className="w-full h-2 bg-[#2A2A2A] rounded-lg appearance-none cursor-pointer"
/>
</div>
<div>
<div className="flex justify-between items-center mb-2">
<label className="text-sm text-white">Notification Volume</label>
<span className="text-sm text-gray-400">{soundSettings.notificationVolume}%</span>
</div>
<input
type="range"
min="0"
max="100"
value={soundSettings.notificationVolume}
onChange={(e) => setSoundSettings({
...soundSettings,
notificationVolume: parseInt(e.target.value)
})}
className="w-full h-2 bg-[#2A2A2A] rounded-lg appearance-none cursor-pointer"
/>
</div>
</div>
</div>
<div>
<h4 className="text-sm font-medium text-gray-300 mb-4">Sound Theme</h4>
<div className="grid grid-cols-2 gap-3">
{['Nature', 'Ambient', 'Minimal', 'Crystal'].map((theme) => (
<button
type="button"
key={theme}
onClick={() => setSoundSettings({
...soundSettings,
soundTheme: theme.toLowerCase()
})}
className={`p-4 rounded-lg flex items-center justify-center text-sm font-medium !rounded-button ${
soundSettings.soundTheme === theme.toLowerCase()
? 'bg-[#00ffcc] text-[#1a2634]'
: 'bg-[#2A2A2A] text-white hover:bg-[#353535]'
}`}
>
{theme}
</button>
))}
</div>
</div>
<div>
<h4 className="text-sm font-medium text-gray-300 mb-4">Background Sounds</h4>
<div className="space-y-3">
{Object.entries(soundSettings.backgroundSounds).map(([sound, enabled]) => (
<div key={sound} className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
<span className="text-white capitalize">{sound}</span>
<div className="relative">
<input
type="checkbox"
id={`sound-${sound}`}
checked={enabled}
onChange={() => setSoundSettings({
...soundSettings,
backgroundSounds: {
...soundSettings.backgroundSounds,
[sound]: !enabled
}
})}
className="sr-only"
/>
<div
className={`w-10 h-6 rounded-full shadow-inner ${
enabled ? 'bg-[#00ffcc]' : 'bg-gray-600'
}`}
></div>
<div
className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${
enabled ? 'transform translate-x-4' : ''
}`}
></div>
</div>
</div>
))}
</div>
</div>
<div>
<h4 className="text-sm font-medium text-gray-300 mb-4">Sound Effects</h4>
<div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
<span className="text-white">Enable Sound Effects</span>
<div className="relative">
<input
type="checkbox"
checked={soundSettings.soundEffects}
onChange={(e) => setSoundSettings({
...soundSettings,
soundEffects: e.target.checked
})}
className="sr-only"
/>
<div
className={`w-10 h-6 rounded-full shadow-inner ${
soundSettings.soundEffects ? 'bg-[#00ffcc]' : 'bg-gray-600'
}`}
></div>
<div
className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${
soundSettings.soundEffects ? 'transform translate-x-4' : ''
}`}
></div>
</div>
</div>
</div>
<div className="flex justify-end space-x-3">
<button
type="button"
onClick={() => setShowSoundSettingsModal(false)}
className="px-4 py-2 text-white bg-[#2A2A2A] rounded-lg hover:bg-[#353535] !rounded-button"
>
Cancel
</button>
<button
type="submit"
className="px-4 py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg font-medium hover:bg-[#00ffcc]/90 !rounded-button"
>
Save Settings
</button>
</div>
</form>
</div>
</div>
)}
{/* Privacy Settings Modal */}
{showPrivacySettingsModal && (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
<div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
<div className="flex justify-between items-center mb-6">
<h3 className="text-xl font-semibold text-white">Privacy Settings</h3>
<button
onClick={() => setShowPrivacySettingsModal(false)}
className="text-gray-400 hover:text-white"
>
<i className="fas fa-times text-lg"></i>
</button>
</div>
<form action="https://readdy.ai/api/form/d0u7pv6ibuhhfj1s07rg" method="POST" className="space-y-6">
<div>
<h4 className="text-sm font-medium text-gray-300 mb-4">Profile Privacy</h4>
<div className="space-y-4">
<div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
<div>
<h5 className="text-white font-medium mb-1">Profile Visibility</h5>
<p className="text-gray-400 text-sm">Choose who can see your profile</p>
</div>
<select
value={privacySettings.profileVisibility}
onChange={(e) => setPrivacySettings({
...privacySettings,
profileVisibility: e.target.value
})}
className="bg-[#353535] text-white px-3 py-1.5 rounded-lg border border-gray-700 focus:outline-none focus:border-[#00ffcc]"
>
<option value="public">Public</option>
<option value="private">Private</option>
</select>
</div>
<div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
<div>
<h5 className="text-white font-medium mb-1">Data Sharing</h5>
<p className="text-gray-400 text-sm">Share usage data to improve your experience</p>
</div>
<div className="relative">
<input
type="checkbox"
checked={privacySettings.dataSharing}
onChange={(e) => setPrivacySettings({
...privacySettings,
dataSharing: e.target.checked
})}
className="sr-only"
/>
<div className={`w-10 h-6 rounded-full shadow-inner ${privacySettings.dataSharing ? 'bg-[#00ffcc]' : 'bg-gray-600'}`}></div>
<div className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${privacySettings.dataSharing ? 'transform translate-x-4' : ''}`}></div>
</div>
</div>
<div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
<div>
<h5 className="text-white font-medium mb-1">Activity Tracking</h5>
<p className="text-gray-400 text-sm">Track your meditation progress and habits</p>
</div>
<div className="relative">
<input
type="checkbox"
checked={privacySettings.activityTracking}
onChange={(e) => setPrivacySettings({
...privacySettings,
activityTracking: e.target.checked
})}
className="sr-only"
/>
<div className={`w-10 h-6 rounded-full shadow-inner ${privacySettings.activityTracking ? 'bg-[#00ffcc]' : 'bg-gray-600'}`}></div>
<div className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${privacySettings.activityTracking ? 'transform translate-x-4' : ''}`}></div>
</div>
</div>
</div>
</div>
<div>
<h4 className="text-sm font-medium text-gray-300 mb-4">App Permissions</h4>
<div className="space-y-4">
<div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
<div>
<h5 className="text-white font-medium mb-1">Third-Party Integrations</h5>
<p className="text-gray-400 text-sm">Allow connections with other apps</p>
</div>
<div className="relative">
<input
type="checkbox"
checked={privacySettings.thirdPartyIntegrations}
onChange={(e) => setPrivacySettings({
...privacySettings,
thirdPartyIntegrations: e.target.checked
})}
className="sr-only"
/>
<div className={`w-10 h-6 rounded-full shadow-inner ${privacySettings.thirdPartyIntegrations ? 'bg-[#00ffcc]' : 'bg-gray-600'}`}></div>
<div className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${privacySettings.thirdPartyIntegrations ? 'transform translate-x-4' : ''}`}></div>
</div>
</div>
<div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
<div>
<h5 className="text-white font-medium mb-1">Ad Personalization</h5>
<p className="text-gray-400 text-sm">Personalize your ad experience</p>
</div>
<div className="relative">
<input
type="checkbox"
checked={privacySettings.adPersonalization}
onChange={(e) => setPrivacySettings({
...privacySettings,
adPersonalization: e.target.checked
})}
className="sr-only"
/>
<div className={`w-10 h-6 rounded-full shadow-inner ${privacySettings.adPersonalization ? 'bg-[#00ffcc]' : 'bg-gray-600'}`}></div>
<div className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${privacySettings.adPersonalization ? 'transform translate-x-4' : ''}`}></div>
</div>
</div>
<div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
<div>
<h5 className="text-white font-medium mb-1">Location Sharing</h5>
<p className="text-gray-400 text-sm">Share your location for better recommendations</p>
</div>
<div className="relative">
<input
type="checkbox"
checked={privacySettings.locationSharing}
onChange={(e) => setPrivacySettings({
...privacySettings,
locationSharing: e.target.checked
})}
className="sr-only"
/>
<div className={`w-10 h-6 rounded-full shadow-inner ${privacySettings.locationSharing ? 'bg-[#00ffcc]' : 'bg-gray-600'}`}></div>
<div className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${privacySettings.locationSharing ? 'transform translate-x-4' : ''}`}></div>
</div>
</div>
</div>
</div>
<div>
<h4 className="text-sm font-medium text-gray-300 mb-4">Content Privacy</h4>
<div className="space-y-4">
<div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
<div>
<h5 className="text-white font-medium mb-1">Search Visibility</h5>
<p className="text-gray-400 text-sm">Allow others to find you in search</p>
</div>
<div className="relative">
<input
type="checkbox"
checked={privacySettings.searchVisibility}
onChange={(e) => setPrivacySettings({
...privacySettings,
searchVisibility: e.target.checked
})}
className="sr-only"
/>
<div className={`w-10 h-6 rounded-full shadow-inner ${privacySettings.searchVisibility ? 'bg-[#00ffcc]' : 'bg-gray-600'}`}></div>
<div className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${privacySettings.searchVisibility ? 'transform translate-x-4' : ''}`}></div>
</div>
</div>
<div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
<div>
<h5 className="text-white font-medium mb-1">Message Privacy</h5>
<p className="text-gray-400 text-sm">Control who can send you messages</p>
</div>
<select
value={privacySettings.messagePrivacy}
onChange={(e) => setPrivacySettings({
...privacySettings,
messagePrivacy: e.target.value
})}
className="bg-[#353535] text-white px-3 py-1.5 rounded-lg border border-gray-700 focus:outline-none focus:border-[#00ffcc]"
>
<option value="everyone">Everyone</option>
<option value="followers">Followers Only</option>
<option value="none">No One</option>
</select>
</div>
<div className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
<div>
<h5 className="text-white font-medium mb-1">Content Visibility</h5>
<p className="text-gray-400 text-sm">Who can see your meditation activity</p>
</div>
<select
value={privacySettings.contentVisibility}
onChange={(e) => setPrivacySettings({
...privacySettings,
contentVisibility: e.target.value
})}
className="bg-[#353535] text-white px-3 py-1.5 rounded-lg border border-gray-700 focus:outline-none focus:border-[#00ffcc]"
>
<option value="everyone">Everyone</option>
<option value="followers">Followers Only</option>
<option value="private">Only Me</option>
</select>
</div>
</div>
</div>
<div className="flex justify-end space-x-3">
<button
type="button"
onClick={() => setShowPrivacySettingsModal(false)}
className="px-4 py-2 text-white bg-[#2A2A2A] rounded-lg hover:bg-[#353535] !rounded-button"
>
Cancel
</button>
<button
type="submit"
className="px-4 py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg font-medium hover:bg-[#00ffcc]/90 !rounded-button"
>
Save Settings
</button>
</div>
</form>
</div>
</div>
)}
{/* Data Management Modal */}
{showDataManagementModal && (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
<div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
<div className="flex justify-between items-center mb-6">
<h3 className="text-xl font-semibold text-white">Data Management</h3>
<button
onClick={() => setShowDataManagementModal(false)}
className="text-gray-400 hover:text-white"
>
<i className="fas fa-times text-lg"></i>
</button>
</div>
{/* Data Overview Section */}
<div className="mb-6">
<h4 className="text-sm font-medium text-gray-300 mb-4">Data Overview</h4>
<div className="bg-[#2A2A2A] rounded-lg p-4 space-y-3">
<div className="flex justify-between items-center">
<span className="text-white">Profile Data</span>
<span className="text-gray-400">2.5 MB</span>
</div>
<div className="flex justify-between items-center">
<span className="text-white">Activity History</span>
<span className="text-gray-400">15.8 MB</span>
</div>
<div className="flex justify-between items-center">
<span className="text-white">Preferences</span>
<span className="text-gray-400">0.3 MB</span>
</div>
<div className="flex justify-between items-center">
<span className="text-white">Total Storage Used</span>
<span className="text-[#00ffcc]">18.6 MB</span>
</div>
</div>
</div>
{/* Data Export Section */}
<div className="mb-6">
<h4 className="text-sm font-medium text-gray-300 mb-4">Export Data</h4>
<div className="space-y-3">
<button className="w-full flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg text-white hover:bg-[#353535] !rounded-button">
<div className="flex items-center">
<i className="fas fa-file-csv mr-3 text-[#00ffcc]"></i>
<span>Export as CSV</span>
</div>
<i className="fas fa-download"></i>
</button>
<button className="w-full flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg text-white hover:bg-[#353535] !rounded-button">
<div className="flex items-center">
<i className="fas fa-file-code mr-3 text-[#00ffcc]"></i>
<span>Export as JSON</span>
</div>
<i className="fas fa-download"></i>
</button>
</div>
</div>
{/* Data Selection Section */}
<div className="mb-6">
<h4 className="text-sm font-medium text-gray-300 mb-4">Data Selection</h4>
<div className="space-y-3">
{Object.entries(selectedDataTypes).map(([type, selected]) => (
<div key={type} className="flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg">
<span className="text-white capitalize">{type}</span>
<div className="relative">
<input
type="checkbox"
checked={selected}
onChange={() => setSelectedDataTypes({
...selectedDataTypes,
[type]: !selected
})}
className="sr-only"
/>
<div className={`w-10 h-6 rounded-full shadow-inner ${selected ? 'bg-[#00ffcc]' : 'bg-gray-600'}`}></div>
<div className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 left-1 transition-transform ${selected ? 'transform translate-x-4' : ''}`}></div>
</div>
</div>
))}
</div>
</div>
{/* Data Retention Section */}
<div className="mb-6">
<h4 className="text-sm font-medium text-gray-300 mb-4">Data Retention</h4>
<select
value={dataRetention}
onChange={(e) => setDataRetention(e.target.value)}
className="w-full p-4 bg-[#2A2A2A] rounded-lg text-white border border-gray-700 focus:outline-none focus:border-[#00ffcc]"
>
<option value="forever">Keep Forever</option>
<option value="1year">Keep for 1 Year</option>
<option value="6months">Keep for 6 Months</option>
<option value="3months">Keep for 3 Months</option>
</select>
</div>
{/* Delete Data Section */}
<div className="mb-6">
<h4 className="text-sm font-medium text-gray-300 mb-4">Delete Data</h4>
<button className="w-full flex items-center justify-between p-4 bg-[#2A2A2A] rounded-lg text-red-400 hover:bg-[#353535] !rounded-button">
<div className="flex items-center">
<i className="fas fa-trash-alt mr-3"></i>
<span>Delete Selected Data</span>
</div>
<i className="fas fa-exclamation-triangle"></i>
</button>
<p className="text-xs text-gray-400 mt-2">This action cannot be undone. Please be certain.</p>
</div>
<div className="flex justify-end space-x-3">
<button
onClick={() => setShowDataManagementModal(false)}
className="px-4 py-2 text-white bg-[#2A2A2A] rounded-lg hover:bg-[#353535] !rounded-button"
>
Cancel
</button>
<button
onClick={() => {
setShowDataManagementModal(false);
}}
className="px-4 py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg font-medium hover:bg-[#00ffcc]/90 !rounded-button"
>
Save Changes
</button>
</div>
</div>
</div>
)}
{/* Numerology Edit Modal */}
{showNumerologyModal && (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
<div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
<div className="flex justify-between items-center mb-6">
<h3 className="text-xl font-semibold text-white">Edit Numerology Profile</h3>
<button
onClick={() => setShowNumerologyModal(false)}
className="text-gray-400 hover:text-white"
>
<i className="fas fa-times text-lg"></i>
</button>
</div>
<form
action="https://readdy.ai/api/form/d0u7pv6ibuhhfj1s07rg"
method="POST"
className="space-y-6"
onSubmit={(e) => {
e.preventDefault();
const formData = new URLSearchParams();
formData.append('firstName', numerologyForm.firstName);
formData.append('birthDate', numerologyForm.birthDate);
fetch('https://readdy.ai/api/form/d0u7pv6ibuhhfj1s07rg', {
method: 'POST',
headers: {
'Content-Type': 'application/x-www-form-urlencoded',
},
body: formData
})
.then(response => {
if (response.ok) {
setShowNumerologyModal(false);
}
})
.catch(error => {
console.error('Error:', error);
});
}}
>
<div>
<label htmlFor="firstName" className="block text-sm font-medium text-gray-300 mb-2">
First Name
</label>
<input
type="text"
id="firstName"
name="firstName"
value={numerologyForm.firstName}
onChange={(e) => setNumerologyForm({...numerologyForm, firstName: e.target.value})}
className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
required
/>
</div>
<div>
<label htmlFor="birthDate" className="block text-sm font-medium text-gray-300 mb-2">
Date of Birth
</label>
<div className="relative">
<input
type="date"
id="birthDate"
name="birthDate"
value={numerologyForm.birthDate}
onChange={(e) => setNumerologyForm({...numerologyForm, birthDate: e.target.value})}
className="w-full px-4 py-2 bg-[#2A2A2A] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00ffcc] [color-scheme:dark]"
required
/>
</div>
</div>
<div className="bg-[#2A2A2A] p-4 rounded-lg">
<h4 className="text-sm font-medium text-gray-300 mb-2">Note:</h4>
<p className="text-xs text-gray-400">Your numerology profile will be used to generate personalized affirmations and insights. Please ensure the information is accurate.</p>
</div>
<div className="flex justify-end space-x-3">
<button
type="button"
onClick={() => setShowNumerologyModal(false)}
className="px-4 py-2 text-white bg-[#2A2A2A] rounded-lg hover:bg-[#353535] !rounded-button"
>
Cancel
</button>
<button
type="submit"
className="px-4 py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg font-medium hover:bg-[#00ffcc]/90 !rounded-button"
>
Save Changes
</button>
</div>
</form>
</div>
</div>
)}
{/* Theme Selection Modal */}
{showThemeModal && (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 overflow-y-auto">
<div className="bg-[#1E1E1E] w-full max-w-md rounded-xl p-6 shadow-xl border border-gray-800 my-8">
<div className="flex justify-between items-center mb-6">
<h3 className="text-xl font-semibold text-white">Select Theme</h3>
<button
onClick={() => setShowThemeModal(false)}
className="text-gray-400 hover:text-white"
>
<i className="fas fa-times text-lg"></i>
</button>
</div>
<div className="grid grid-cols-1 gap-3 mb-6">
{[
'Light',
'Dark',
'System Default',
'Ocean Blue',
'Forest Green',
'Midnight Purple'
].map((theme) => (
<button
key={theme}
onClick={() => setSelectedTheme(theme)}
className={`flex items-center justify-between p-4 rounded-lg transition-colors ${
selectedTheme === theme
? 'bg-[#00ffcc] text-[#1a2634]'
: 'bg-[#2A2A2A] text-white hover:bg-[#353535]'
} !rounded-button`}
>
<div className="flex items-center">
<i className={`fas ${
theme === 'Light' ? 'fa-sun' :
theme === 'Dark' ? 'fa-moon' :
theme === 'System Default' ? 'fa-desktop' :
theme === 'Ocean Blue' ? 'fa-water' :
theme === 'Forest Green' ? 'fa-leaf' :
'fa-stars'
} mr-3`}></i>
<span className="font-medium">{theme}</span>
</div>
{selectedTheme === theme && (
<i className="fas fa-check"></i>
)}
</button>
))}
</div>
<div className="flex justify-end space-x-3">
<button
onClick={() => setShowThemeModal(false)}
className="px-4 py-2 text-white bg-[#2A2A2A] rounded-lg hover:bg-[#353535] !rounded-button"
>
Cancel
</button>
<button
onClick={() => {
setShowThemeModal(false);
}}
className="px-4 py-2 bg-[#00ffcc] text-[#1a2634] rounded-lg font-medium hover:bg-[#00ffcc]/90 !rounded-button"
>
Save
</button>
</div>
</div>
</div>
)}
</div>
);
};

export default App;
