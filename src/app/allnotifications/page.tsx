"use client";
// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useState, useEffect } from "react";

const App: React.FC = () => {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Handle category dropdown
      const categoryDropdown = document.getElementById("categoryDropdown");
      const categoryButton = document.getElementById("categoryDropdownButton");
      if (
        categoryDropdown &&
        categoryButton &&
        !categoryButton.contains(event.target as Node) &&
        !categoryDropdown.contains(event.target as Node)
      ) {
        categoryDropdown.classList.add("hidden");
      }

      // Handle sort dropdown
      const sortDropdown = document.getElementById("sortDropdown");
      const sortButton = document.getElementById("sortDropdownButton");
      const sortIcon = document.getElementById("sortDropdownIcon");
      if (
        sortDropdown &&
        sortButton &&
        !sortButton.contains(event.target as Node) &&
        !sortDropdown.contains(event.target as Node)
      ) {
        sortDropdown.classList.add("hidden");
        if (sortIcon) {
          sortIcon.classList.remove("rotate-180");
        }
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  // State for notification filters
  const [activeFilter, setActiveFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("latest");
  const [showSettings, setShowSettings] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [notificationsList, setNotificationsList] = useState([
    {
      id: "notif-1",
      type: "achievement",
      icon: "fa-medal",
      iconBg: "bg-amber-500/20",
      iconColor: "text-amber-500",
      content:
        'You\'ve earned the "Mindfulness Master" badge for completing 30 days of meditation!',
      timestamp: new Date(2025, 4, 31, 9, 30),
      read: false,
    },
    {
      id: "notif-2",
      type: "social",
      icon: "fa-comment",
      iconBg: "bg-purple-500/20",
      iconColor: "text-purple-500",
      content:
        'Sarah commented on your affirmation journey: "So inspiring to see your progress!"',
      timestamp: new Date(2025, 4, 31, 8, 15),
      read: false,
    },
    {
      id: "notif-3",
      type: "system",
      icon: "fa-bell",
      iconBg: "bg-blue-500/20",
      iconColor: "text-blue-500",
      content:
        "Your daily affirmation reminder is now set for 8:00 AM every morning.",
      timestamp: new Date(2025, 4, 30, 20, 45),
      read: true,
    },
    {
      id: "notif-4",
      type: "achievement",
      icon: "fa-star",
      iconBg: "bg-[#00ffcc]/20",
      iconColor: "text-[#00ffcc]",
      content:
        "You've maintained your affirmation streak for 7 days! Keep up the great work!",
      timestamp: new Date(2025, 4, 30, 16, 20),
      read: false,
    },
    {
      id: "notif-5",
      type: "social",
      icon: "fa-heart",
      iconBg: "bg-red-500/20",
      iconColor: "text-red-500",
      content: "Michael liked your recent affirmation about career growth.",
      timestamp: new Date(2025, 4, 30, 12, 10),
      read: true,
    },
    {
      id: "notif-6",
      type: "system",
      icon: "fa-sync",
      iconBg: "bg-green-500/20",
      iconColor: "text-green-500",
      content:
        "Your account has been successfully upgraded to Premium. Enjoy all the new features!",
      timestamp: new Date(2025, 4, 29, 19, 30),
      read: true,
    },
    {
      id: "notif-7",
      type: "achievement",
      icon: "fa-trophy",
      iconBg: "bg-amber-500/20",
      iconColor: "text-amber-500",
      content:
        'Congratulations! You\'ve completed the "21 Days of Gratitude" challenge.',
      timestamp: new Date(2025, 4, 29, 14, 45),
      read: true,
    },
    {
      id: "notif-8",
      type: "social",
      icon: "fa-user-plus",
      iconBg: "bg-indigo-500/20",
      iconColor: "text-indigo-500",
      content: "Jennifer started following your affirmation journey.",
      timestamp: new Date(2025, 4, 28, 10, 15),
      read: true,
    },
    {
      id: "notif-9",
      type: "system",
      icon: "fa-calendar-check",
      iconBg: "bg-blue-500/20",
      iconColor: "text-blue-500",
      content:
        "Your sound healing session has been scheduled for tomorrow at 6:00 PM.",
      timestamp: new Date(2025, 4, 28, 8, 30),
      read: true,
    },
    {
      id: "notif-10",
      type: "achievement",
      icon: "fa-fire",
      iconBg: "bg-orange-500/20",
      iconColor: "text-orange-500",
      content:
        "You've set a new record! 30 consecutive days of affirmations completed.",
      timestamp: new Date(2025, 4, 27, 21, 20),
      read: true,
    },
  ]);

  const [settings, setSettings] = useState({
    sound: true,
    vibration: true,
    doNotDisturb: false,
    doNotDisturbStart: "22:00",
    doNotDisturbEnd: "07:00",
    deliveryMethods: {
      email: true,
      push: true,
      inApp: true,
    },
    frequency: "realtime",
    categories: {
      achievement: true,
      social: true,
      system: true,
    },
  });

  const handleSettingsSave = () => {
    // Here you would typically save settings to backend
    console.log("Settings saved:", settings);
    setShowSettings(false);
    showToastMessage("Settings saved successfully");
  };

  // Filter notifications based on active filters
  const filteredNotifications = notificationsList
    .filter((notification) => {
      if (activeFilter === "read") return notification.read;
      if (activeFilter === "unread") return !notification.read;
      return true;
    })
    .filter((notification) => {
      if (categoryFilter === "all") return true;
      return notification.type === categoryFilter.toLowerCase();
    })
    .sort((a, b) => {
      if (sortOrder === "latest") {
        return b.timestamp.getTime() - a.timestamp.getTime();
      } else {
        return a.timestamp.getTime() - b.timestamp.getTime();
      }
    });

  // Group notifications by date
  const groupedNotifications: Record<string, typeof notificationsList> = {};
  filteredNotifications.forEach((notification) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    let dateGroup = "";
    if (notification.timestamp.toDateString() === today.toDateString()) {
      dateGroup = "Today";
    } else if (
      notification.timestamp.toDateString() === yesterday.toDateString()
    ) {
      dateGroup = "Yesterday";
    } else {
      // Check if it's within this week
      const daysDiff = Math.floor(
        (today.getTime() - notification.timestamp.getTime()) /
          (1000 * 60 * 60 * 24),
      );
      if (daysDiff < 7) {
        dateGroup = "This Week";
      } else {
        dateGroup = "Earlier";
      }
    }
    if (!groupedNotifications[dateGroup]) {
      groupedNotifications[dateGroup] = [];
    }
    groupedNotifications[dateGroup].push(notification);
  });

  // Show toast message
  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  // Mark notification as read
  const markAsRead = (id: string) => {
    const updatedNotifications = notificationsList.map((notification) =>
      notification.id === id ? { ...notification, read: true } : notification,
    );
    setNotificationsList(updatedNotifications);
    showToastMessage("Notification marked as read");
  };

  // Mark all as read
  const markAllAsRead = () => {
    const updatedNotifications = notificationsList.map((notification) => ({
      ...notification,
      read: true,
    }));
    setNotificationsList(updatedNotifications);
    showToastMessage("All notifications marked as read");
  };

  // Delete notification
  const deleteNotification = (id: string) => {
    const updatedNotifications = notificationsList.filter(
      (notification) => notification.id !== id,
    );
    setNotificationsList(updatedNotifications);
    showToastMessage("Notification deleted");
  };

  // Format time
  const formatTime = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    if (diffMins < 60) {
      return `${diffMins} min ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hours ago`;
    } else if (diffDays === 1) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
    }
  };

  return (
    <div className="bg-[#1a2634] min-h-screen text-white">
      {/* Navigation Bar */}
      <div className="fixed w-full top-0 z-50 bg-[#1a2634]/80 backdrop-blur-sm border-b border-[#2a3844]">
        <div className="flex justify-between items-center px-4 py-3 mt-[calc(env(safe-area-inset-top)+10%)] pt-[calc(env(safe-area-inset-top)+1rem)]">
          <div className="flex items-center">
            <a
              href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/cd389063-1b07-45a6-9809-2420da51064e"
              data-readdy="true"
              className="text-white hover:text-[#00ffcc] cursor-pointer no-underline"
            >
              <i className="fas fa-arrow-left text-lg mr-3"></i>
            </a>
            <div className="text-lg font-semibold text-white">
              Notifications
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              id="settingsButton"
              onClick={() => setShowSettings(true)}
              className="text-white hover:text-[#00ffcc] cursor-pointer !rounded-button"
            >
              <i className="fas fa-cog text-xl"></i>
            </button>
            {/* Settings Modal */}
            {showSettings && (
              <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center px-4 pt-[15%]">
                <div className="bg-[#2a3844] rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-xl font-semibold">
                        Notification Settings
                      </h2>
                      <button
                        id="closeSettingsButton"
                        onClick={() => setShowSettings(false)}
                        className="text-white/60 hover:text-white"
                      >
                        <i className="fas fa-times text-xl"></i>
                      </button>
                    </div>
                    <div className="space-y-6">
                      {/* Basic Settings */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span>Sound</span>
                          <button
                            id="soundToggle"
                            onClick={() =>
                              setSettings({
                                ...settings,
                                sound: !settings.sound,
                              })
                            }
                            className={`w-12 h-6 rounded-full transition-colors ${settings.sound ? "bg-[#00ffcc]" : "bg-[#1a2634]"} relative`}
                          >
                            <span
                              className={`block w-5 h-5 rounded-full bg-white transition-transform ${settings.sound ? "translate-x-6" : "translate-x-1"} absolute top-0.5`}
                            ></span>
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Vibration</span>
                          <button
                            id="vibrationToggle"
                            onClick={() =>
                              setSettings({
                                ...settings,
                                vibration: !settings.vibration,
                              })
                            }
                            className={`w-12 h-6 rounded-full transition-colors ${settings.vibration ? "bg-[#00ffcc]" : "bg-[#1a2634]"} relative`}
                          >
                            <span
                              className={`block w-5 h-5 rounded-full bg-white transition-transform ${settings.vibration ? "translate-x-6" : "translate-x-1"} absolute top-0.5`}
                            ></span>
                          </button>
                        </div>
                      </div>
                      {/* Do Not Disturb */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span>Do Not Disturb</span>
                          <button
                            id="dndToggle"
                            onClick={() =>
                              setSettings({
                                ...settings,
                                doNotDisturb: !settings.doNotDisturb,
                              })
                            }
                            className={`w-12 h-6 rounded-full transition-colors ${settings.doNotDisturb ? "bg-[#00ffcc]" : "bg-[#1a2634]"} relative`}
                          >
                            <span
                              className={`block w-5 h-5 rounded-full bg-white transition-transform ${settings.doNotDisturb ? "translate-x-6" : "translate-x-1"} absolute top-0.5`}
                            ></span>
                          </button>
                        </div>
                        {settings.doNotDisturb && (
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="text-sm text-white/60 block mb-2">
                                Start Time
                              </label>
                              <input
                                id="dndStartTime"
                                type="time"
                                value={settings.doNotDisturbStart}
                                onChange={(e) =>
                                  setSettings({
                                    ...settings,
                                    doNotDisturbStart: e.target.value,
                                  })
                                }
                                className="w-full bg-[#1a2634] rounded-lg px-3 py-2 text-white border-none"
                              />
                            </div>
                            <div>
                              <label className="text-sm text-white/60 block mb-2">
                                End Time
                              </label>
                              <input
                                id="dndEndTime"
                                type="time"
                                value={settings.doNotDisturbEnd}
                                onChange={(e) =>
                                  setSettings({
                                    ...settings,
                                    doNotDisturbEnd: e.target.value,
                                  })
                                }
                                className="w-full bg-[#1a2634] rounded-lg px-3 py-2 text-white border-none"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                      {/* Delivery Methods */}
                      <div>
                        <h3 className="text-lg font-medium mb-3">
                          Delivery Methods
                        </h3>
                        <div className="space-y-3">
                          {Object.entries(settings.deliveryMethods).map(
                            ([method, enabled]) => (
                              <div
                                key={method}
                                className="flex items-center justify-between"
                              >
                                <span className="capitalize">{method}</span>
                                <button
                                  id={`${method}Toggle`}
                                  onClick={() =>
                                    setSettings({
                                      ...settings,
                                      deliveryMethods: {
                                        ...settings.deliveryMethods,
                                        [method]: !enabled,
                                      },
                                    })
                                  }
                                  className={`w-12 h-6 rounded-full transition-colors ${enabled ? "bg-[#00ffcc]" : "bg-[#1a2634]"} relative`}
                                >
                                  <span
                                    className={`block w-5 h-5 rounded-full bg-white transition-transform ${enabled ? "translate-x-6" : "translate-x-1"} absolute top-0.5`}
                                  ></span>
                                </button>
                              </div>
                            ),
                          )}
                        </div>
                      </div>
                      {/* Frequency */}
                      <div>
                        <h3 className="text-lg font-medium mb-3">
                          Update Frequency
                        </h3>
                        <div className="relative">
                          <button
                            id="frequencySelect"
                            onClick={() => {
                              const dropdown =
                                document.getElementById("frequencyDropdown");
                              if (dropdown) {
                                dropdown.classList.toggle("hidden");
                              }
                            }}
                            className="w-full bg-[#1a2634] text-white px-4 py-2.5 rounded-lg cursor-pointer flex justify-between items-center"
                          >
                            <span>
                              {settings.frequency === "realtime"
                                ? "Real-time"
                                : settings.frequency === "hourly"
                                  ? "Hourly"
                                  : settings.frequency === "daily"
                                    ? "Daily Digest"
                                    : "Weekly Summary"}
                            </span>
                            <i className="fas fa-chevron-down text-white/50"></i>
                          </button>
                          <div
                            id="frequencyDropdown"
                            className="hidden absolute top-full left-0 right-0 mt-1 bg-[#2a3844] rounded-lg overflow-hidden shadow-lg z-10"
                          >
                            {[
                              {
                                value: "realtime",
                                label: "Real-time",
                                desc: "Receive notifications immediately as they happen",
                              },
                              {
                                value: "hourly",
                                label: "Hourly",
                                desc: "Get updates bundled every hour",
                              },
                              {
                                value: "daily",
                                label: "Daily Digest",
                                desc: "Receive a summary of notifications once per day",
                              },
                              {
                                value: "weekly",
                                label: "Weekly Summary",
                                desc: "Get a weekly roundup of all notifications",
                              },
                            ].map((option) => (
                              <div
                                key={option.value}
                                onClick={() => {
                                  setSettings({
                                    ...settings,
                                    frequency: option.value,
                                  });
                                  const dropdown =
                                    document.getElementById(
                                      "frequencyDropdown",
                                    );
                                  if (dropdown) {
                                    dropdown.classList.add("hidden");
                                  }
                                }}
                                className={`px-4 py-3 cursor-pointer hover:bg-[#1a2634] transition-colors ${
                                  settings.frequency === option.value
                                    ? "bg-[#1a2634]"
                                    : ""
                                }`}
                              >
                                <div className="flex items-center justify-between mb-1">
                                  <span className="font-medium text-white">
                                    {option.label}
                                  </span>
                                  {settings.frequency === option.value && (
                                    <i className="fas fa-check text-[#00ffcc]"></i>
                                  )}
                                </div>
                                <p className="text-sm text-white/60">
                                  {option.desc}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                        {/* Close dropdown when clicking outside */}
                        <script
                          dangerouslySetInnerHTML={{
                            __html: `
                            document.addEventListener('click', (e) => {
                              const dropdown = document.getElementById('frequencyDropdown');
                              const select = document.getElementById('frequencySelect');
                              if (dropdown && select && !select.contains(e.target) && !dropdown.contains(e.target)) {
                                dropdown.classList.add('hidden');
                              }
                            });
                          `,
                          }}
                        />
                      </div>
                      {/* Categories */}
                      <div>
                        <h3 className="text-lg font-medium mb-3">Categories</h3>
                        <div className="space-y-3">
                          {Object.entries(settings.categories).map(
                            ([category, enabled]) => (
                              <div
                                key={category}
                                className="flex items-center justify-between"
                              >
                                <span className="capitalize">{category}</span>
                                <button
                                  id={`${category}Toggle`}
                                  onClick={() =>
                                    setSettings({
                                      ...settings,
                                      categories: {
                                        ...settings.categories,
                                        [category]: !enabled,
                                      },
                                    })
                                  }
                                  className={`w-12 h-6 rounded-full transition-colors ${enabled ? "bg-[#00ffcc]" : "bg-[#1a2634]"} relative`}
                                >
                                  <span
                                    className={`block w-5 h-5 rounded-full bg-white transition-transform ${enabled ? "translate-x-6" : "translate-x-1"} absolute top-0.5`}
                                  ></span>
                                </button>
                              </div>
                            ),
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3 mt-8">
                      <button
                        id="cancelButton"
                        onClick={() => setShowSettings(false)}
                        className="flex-1 py-2.5 px-4 rounded-lg bg-[#1a2634] text-white font-medium hover:bg-[#1a2634]/80 !rounded-button"
                      >
                        Cancel
                      </button>
                      <button
                        id="saveButton"
                        onClick={handleSettingsSave}
                        className="flex-1 py-2.5 px-4 rounded-lg bg-[#00ffcc] text-[#1a2634] font-medium hover:bg-[#00ffcc]/80 !rounded-button"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="pt-[calc(4rem+10%)] pb-20 px-4 safe-area-inset-top">
        {/* Filter Options */}
        <div className="mb-6">
          {/* Read/Unread Tabs */}
          <div className="bg-[#2a3844] p-1 rounded-lg flex mb-4">
            <button
              onClick={() => setActiveFilter("all")}
              className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${
                activeFilter === "all"
                  ? "bg-[#00ffcc] text-[#1a2634] font-medium shadow-sm"
                  : "text-white hover:bg-[#1a2634]/50"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setActiveFilter("unread")}
              className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${
                activeFilter === "unread"
                  ? "bg-[#00ffcc] text-[#1a2634] font-medium shadow-sm"
                  : "text-white hover:bg-[#1a2634]/50"
              }`}
            >
              Unread
            </button>
            <button
              onClick={() => setActiveFilter("read")}
              className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${
                activeFilter === "read"
                  ? "bg-[#00ffcc] text-[#1a2634] font-medium shadow-sm"
                  : "text-white hover:bg-[#1a2634]/50"
              }`}
            >
              Read
            </button>
          </div>
          {/* Category and Sort Filters */}
          <div className="flex space-x-3">
            <div className="relative flex-1">
              <button
                id="categoryDropdownButton"
                onClick={() => {
                  const dropdown = document.getElementById("categoryDropdown");
                  if (dropdown) {
                    dropdown.classList.toggle("hidden");
                  }
                }}
                className="w-full bg-[#2a3844] text-white px-4 py-2.5 rounded-lg cursor-pointer flex justify-between items-center"
              >
                <span className="capitalize">
                  {categoryFilter === "all"
                    ? "All Categories"
                    : categoryFilter === "achievement"
                      ? "Achievements"
                      : categoryFilter === "social"
                        ? "Social"
                        : "System"}
                </span>
                <i className="fas fa-chevron-down text-white/50"></i>
              </button>
              <div
                id="categoryDropdown"
                className="hidden absolute top-full left-0 right-0 mt-1 bg-[#2a3844] rounded-lg overflow-hidden shadow-lg z-10"
              >
                {[
                  { value: "all", label: "All Categories" },
                  { value: "achievement", label: "Achievements" },
                  { value: "social", label: "Social" },
                  { value: "system", label: "System" },
                ].map((option) => (
                  <div
                    key={option.value}
                    onClick={() => {
                      setCategoryFilter(option.value);
                      const dropdown =
                        document.getElementById("categoryDropdown");
                      if (dropdown) {
                        dropdown.classList.add("hidden");
                      }
                    }}
                    className={`px-4 py-3 cursor-pointer hover:bg-[#1a2634] transition-colors ${
                      categoryFilter === option.value ? "bg-[#1a2634]" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-white">{option.label}</span>
                      {categoryFilter === option.value && (
                        <i className="fas fa-check text-[#00ffcc]"></i>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative flex-1">
              <button
                id="sortDropdownButton"
                onClick={() => {
                  const dropdown = document.getElementById("sortDropdown");
                  if (dropdown) {
                    dropdown.classList.toggle("hidden");
                    const icon = document.getElementById("sortDropdownIcon");
                    if (icon) {
                      icon.classList.toggle("rotate-180");
                    }
                  }
                }}
                className="w-full bg-[#2a3844] text-white px-4 py-2.5 rounded-lg cursor-pointer flex justify-between items-center hover:bg-[#2a3844]/80 transition-colors"
              >
                <span>
                  {sortOrder === "latest" ? "Latest First" : "Oldest First"}
                </span>
                <i
                  id="sortDropdownIcon"
                  className="fas fa-chevron-down text-white/50 transition-transform duration-200"
                ></i>
              </button>
              <div
                id="sortDropdown"
                className="hidden absolute top-full left-0 right-0 mt-1 bg-[#2a3844] rounded-lg overflow-hidden shadow-lg z-10 transform transition-transform duration-200"
              >
                {[
                  { value: "latest", label: "Latest First" },
                  { value: "oldest", label: "Oldest First" },
                ].map((option) => (
                  <div
                    key={option.value}
                    onClick={() => {
                      setSortOrder(option.value);
                      const dropdown = document.getElementById("sortDropdown");
                      const icon = document.getElementById("sortDropdownIcon");
                      if (dropdown) {
                        dropdown.classList.add("hidden");
                      }
                      if (icon) {
                        icon.classList.remove("rotate-180");
                      }
                    }}
                    className={`px-4 py-3 cursor-pointer hover:bg-[#1a2634] transition-colors ${
                      sortOrder === option.value ? "bg-[#1a2634]" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-white">{option.label}</span>
                      {sortOrder === option.value && (
                        <i className="fas fa-check text-[#00ffcc]"></i>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Notifications List */}
        <div className="space-y-6">
          {Object.keys(groupedNotifications).length > 0 ? (
            Object.entries(groupedNotifications).map(
              ([dateGroup, notifications]) => (
                <div key={dateGroup}>
                  <h3 className="text-white/60 text-sm font-medium mb-3">
                    {dateGroup}
                  </h3>
                  <div className="space-y-3">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`relative p-4 rounded-xl ${notification.read ? "bg-[#2a3844]" : "bg-[#2a3844]/80 border-l-2 border-[#00ffcc]"}`}
                      >
                        <div className="flex gap-3">
                          <div
                            className={`w-10 h-10 rounded-full ${notification.iconBg} flex items-center justify-center flex-shrink-0`}
                          >
                            <i
                              className={`fas ${notification.icon} ${notification.iconColor}`}
                            ></i>
                          </div>
                          <div className="flex-1">
                            <p
                              className={`text-sm ${notification.read ? "text-white/80" : "text-white font-medium"}`}
                            >
                              {notification.content}
                            </p>
                            <div className="flex items-center mt-1.5">
                              <span className="text-white/50 text-xs">
                                {formatTime(notification.timestamp)}
                              </span>
                              {!notification.read && (
                                <span className="ml-2 w-2 h-2 bg-[#00ffcc] rounded-full"></span>
                              )}
                            </div>
                          </div>
                          <div className="flex flex-col space-y-2">
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="text-white/50 hover:text-[#00ffcc] cursor-pointer !rounded-button"
                            >
                              <i className="fas fa-check-circle"></i>
                            </button>
                            <button
                              onClick={() =>
                                deleteNotification(notification.id)
                              }
                              className="text-white/50 hover:text-red-500 cursor-pointer !rounded-button"
                            >
                              <i className="fas fa-trash-alt"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ),
            )
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-16 h-16 rounded-full bg-[#2a3844] flex items-center justify-center mb-4">
                <i className="fas fa-bell-slash text-white/40 text-xl"></i>
              </div>
              <h3 className="text-white font-medium mb-2">No notifications</h3>
              <p className="text-white/60 text-sm max-w-xs">
                {activeFilter === "unread"
                  ? "You've read all your notifications. Great job staying up to date!"
                  : categoryFilter !== "all"
                    ? `You don't have any ${categoryFilter} notifications at the moment.`
                    : "You don't have any notifications at the moment."}
              </p>
            </div>
          )}
        </div>
      </div>
      {/* Action Bar */}
      <div className="fixed bottom-0 w-full bg-[#1a2634]/80 backdrop-blur-sm border-t border-[#2a3844] px-4 py-3 flex justify-between items-center">
        <button
          id="markAllAsReadButton"
          onClick={markAllAsRead}
          className="bg-[#2a3844] text-white py-2.5 px-4 rounded-lg font-medium hover:bg-[#2a3844]/80 !rounded-button"
        >
          Mark all as read
        </button>
        <button
          onClick={() => setShowSettings(true)}
          className="bg-[#00ffcc] text-[#1a2634] py-2.5 px-4 rounded-lg font-medium hover:bg-[#00ffcc]/80 !rounded-button"
        >
          Notification Settings
        </button>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-20 left-0 right-0 mx-auto w-4/5 bg-[#2a3844] text-white py-3 px-4 rounded-lg shadow-lg flex items-center justify-between z-50 animate-fade-in-up">
          <div className="flex items-center">
            <i className="fas fa-check-circle text-[#00ffcc] mr-3"></i>
            <span>{toastMessage}</span>
          </div>
          <button
            onClick={() => setShowToast(false)}
            className="text-white/60 hover:text-white"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
