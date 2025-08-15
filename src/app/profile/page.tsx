"use client";

// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { ChangePasswordModal } from '@/components/profile/change-password-modal';
import { DataManagementModal } from '@/components/profile/data-management-modal';
import { EditDisplayNameModal } from '@/components/profile/edit-display-name-modal';
import { EditProfileModal } from '@/components/profile/edit-profile-modal';
import { EmailPreferencesModal } from '@/components/profile/email-preferences-modal';
import { LanguageModal } from '@/components/profile/language-modal';
import { NotificationSettingsModal } from '@/components/profile/notification-settings-modal';
import { NumerologyModal } from '@/components/profile/numerology-modal';
import { PhotoUploadModal } from '@/components/profile/photo-upload-modal';
import { PrivacySettingsModal } from '@/components/profile/privacy-settings-modal';
import { SoundSettingsModal } from '@/components/profile/sound-settings-modal';
import { ThemeModal } from '@/components/profile/theme-modal';


const App: React.FC = () => {
  const router = useRouter();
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
  const [showDataManagementModal, setShowDataManagementModal] = useState(false);
  const [showSoundSettingsModal, setShowSoundSettingsModal] = useState(false);

  const [displayName, setDisplayName] = useState("Alexander Mitchell");
  const [userData, setUserData] = useState({
    name: "Alexander Mitchell",
    email: "alex.mitchell@example.com",
    bio: "Passionate about mindfulness and personal growth. Love exploring new meditation techniques.",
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
  });

  const handleSaveProfile = (updatedData: { name: string; email: string; bio: string }) => {
    setUserData(prevData => ({
      ...prevData,
      ...updatedData
    }));
  };

  const handleSavePhoto = (image: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setUserData(prevData => ({
        ...prevData,
        profileImage: reader.result as string
      }));
    };
    reader.readAsDataURL(image);
  };
  
  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  // Settings sections
  const settingsSections = [
    {
      title: "Account Settings",
      items: [
        { name: "Change Password", icon: "fa-lock", onClick: () => setShowPasswordModal(true) },
        { name: "Email Preferences", icon: "fa-envelope", onClick: () => setShowEmailPreferencesModal(true) },
        { name: "Notification Settings", icon: "fa-bell", onClick: () => setShowNotificationSettingsModal(true) }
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
        { name: "Privacy Settings", icon: "fa-shield-alt", onClick: () => setShowPrivacySettingsModal(true) },
        { name: "Two-Factor Authentication", icon: "fa-key", value: "Off" },
        { name: "Data Management", icon: "fa-database", onClick: () => setShowDataManagementModal(true) }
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
          </div>
        </div>
        {/* Tab Switcher */}
        <div className="bg-[#1E1E1E] p-1 rounded-lg flex mb-6">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${activeTab === 'profile'
                ? 'bg-[#2A2A2A] text-[#00ffcc] font-medium shadow-sm'
                : 'text-white hover:text-[#00ffcc] transition-colors'
              }`}
          >
            Profile
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${activeTab === 'activity'
                ? 'bg-[#2A2A2A] text-[#00ffcc] font-medium shadow-sm'
                : 'text-white hover:text-[#00ffcc] transition-colors'
              }`}
          >
            Activity
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${activeTab === 'settings'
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
                      onClick={item.onClick}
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
                            onClick={item.onClick}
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
              <button 
                onClick={handleLogout}
                className="w-full p-4 bg-[#1E1E1E] rounded-xl shadow-sm text-red-400 font-medium flex items-center justify-center cursor-pointer hover:bg-[#2A2A2A] border border-gray-800 !rounded-button">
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
                    <div className={`w-14 h-14 rounded-full mb-1 flex items-center justify-center ${badge.unlocked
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
                  onClick={() => setShowDisplayNameModal(true)}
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

      <ChangePasswordModal show={showPasswordModal} onClose={() => setShowPasswordModal(false)} />
      <DataManagementModal show={showDataManagementModal} onClose={() => setShowDataManagementModal(false)} />
      <EditDisplayNameModal 
        show={showDisplayNameModal} 
        onClose={() => setShowDisplayNameModal(false)} 
        currentDisplayName={displayName}
        onSave={setDisplayName}
      />
      <EditProfileModal 
        show={showProfileModal} 
        onClose={() => setShowProfileModal(false)} 
        userData={{ name: userData.name, email: userData.email, bio: userData.bio }}
        onSave={handleSaveProfile}
      />
      <EmailPreferencesModal show={showEmailPreferencesModal} onClose={() => setShowEmailPreferencesModal(false)} />
      <LanguageModal 
        show={showLanguageModal} 
        onClose={() => setShowLanguageModal(false)}
        selectedLanguage={selectedLanguage}
        onSave={setSelectedLanguage}
      />
      <NotificationSettingsModal show={showNotificationSettingsModal} onClose={() => setShowNotificationSettingsModal(false)} />
      <NumerologyModal show={showNumerologyModal} onClose={() => setShowNumerologyModal(false)} />
      <PhotoUploadModal 
        show={showPhotoModal} 
        onClose={() => setShowPhotoModal(false)} 
        onSave={handleSavePhoto}
      />
      <PrivacySettingsModal show={showPrivacySettingsModal} onClose={() => setShowPrivacySettingsModal(false)} />
      <SoundSettingsModal show={showSoundSettingsModal} onClose={() => setShowSoundSettingsModal(false)} />
      <ThemeModal 
        show={showThemeModal} 
        onClose={() => setShowThemeModal(false)} 
        selectedTheme={selectedTheme}
        setSelectedTheme={setSelectedTheme}
      />
    </div>
  );
};

export default App;
