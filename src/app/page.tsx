
"use client";
import React, { useState, useEffect, useRef } from 'react';
import { User, ChevronLeft, ChevronRight, RefreshCw, Heart, Bookmark, Share2, X, Clock } from 'lucide-react';
import Link from 'next/link';
import { applyNotificationSchedule, moodAffirmations as moodAffirmationsFromNotifications, allTopics as allTopicsFromNotifications } from '@/lib/notifications';
import { toPng } from 'html-to-image';
import { getImageUrl } from '@/lib/getImageUrl';

const Page: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [currentAffirmation, setCurrentAffirmation] = useState('');
  const [backgroundImage, setBackgroundImage] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('');
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [scheduleType, setScheduleType] = useState('random');
  const affirmationCardRef = useRef<HTMLDivElement>(null);
  const shareButtonRef = useRef<HTMLButtonElement>(null);
  const [showMoodGraph, setShowMoodGraph] = useState(false);
  const moodGraphRef = useRef<HTMLDivElement>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const moodAffirmations = moodAffirmationsFromNotifications;
  const allTopics = allTopicsFromNotifications;

  const moods = [
    { emoji: '😊', label: 'Happy' },
    { emoji: '😔', label: 'Sad' },
    { emoji: '😐', label: 'Neutral' },
    { emoji: '😫', label: 'Anxious' },
    { emoji: '🤯', label: 'Overthinking' },
    { emoji: '😡', label: 'Angry' },
    { emoji: '😍', label: 'In Love' },
    { emoji: '😴', label: 'Tired' },
    { emoji: '🥺', label: 'Vulnerable' },
    { emoji: '🤗', label: 'Grateful' },
    { emoji: '🤩', label: 'Excited' },
    { emoji: '😕', label: 'Confused' },
    { emoji: '✨', label: 'Inspired' },
    { emoji: '😞', label: 'Lonely' },
    { emoji: '🙄', label: 'Frustrated' },
    { emoji: '😎', label: 'Confident' },
    { emoji: '🥳', label: 'Joyful' },
    { emoji: '😇', label: 'Peaceful' },
    { emoji: '🌤️', label: 'Hopeful' },
    { emoji: '⚡', label: 'Energetic' },
    { emoji: '🧘', label: 'Calm' },
    { emoji: '😰', label: 'Stressed' },
    { emoji: '☺️', label: 'Content' },
    { emoji: '💪', label: 'Motivated' }
  ];

  const moodData = [
    { category: 'Health', percentage: 80, color: 'bg-green-500', glow: 'shadow-[0_0_15px_rgba(34,197,94,0.8)]' },
    { category: 'Energy', percentage: 25, color: 'bg-red-500', glow: 'shadow-[0_0_15px_rgba(239,68,68,0.8)]' },
    { category: 'Money', percentage: 75, color: 'bg-yellow-500', glow: 'shadow-[0_0_15px_rgba(234,179,8,0.8)]' },
    { category: 'Love', percentage: 81, color: 'bg-pink-500', glow: 'shadow-[0_0_15px_rgba(236,72,153,0.8)]' },
    { category: 'Emotions', percentage: 13, color: 'bg-blue-500', glow: 'shadow-[0_0_15px_rgba(59,130,246,0.8)]' },
    { category: 'Intuition', percentage: 70, color: 'bg-purple-500', glow: 'shadow-[0_0_15px_rgba(168,85,247,0.8)]' },
    { category: 'Mind', percentage: 2, color: 'bg-gray-500', glow: 'shadow-[0_0_15px_rgba(107,114,128,0.8)]' },
    { category: 'Job', percentage: 60, color: 'bg-orange-500', glow: 'shadow-[0_0_15px_rgba(249,115,22,0.8)]' },
    { category: 'Creativity', percentage: 18, color: 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500', glow: 'shadow-[0_0_15px_rgba(236,72,153,0.8)]' }
  ];

  const updateAffirmation = (affirmation: string) => {
    setCurrentAffirmation(affirmation);
    localStorage.setItem('dailyAffirmation', affirmation);
  }

  const handleTopicSelect = (topicName: string) => {
    setSelectedTopic(topicName);
    setSelectedMood(-1);
    localStorage.setItem('selectedTopic', topicName);
    localStorage.removeItem('currentMood');
    const topicData = allTopics.find(t => t.name === topicName);
    const affirmations = topicData?.affirmations;

    if (affirmations && affirmations.length > 0) {
        const newAffirmation = affirmations[Math.floor(Math.random() * affirmations.length)];
        updateAffirmation(newAffirmation);
        
        if (debounceTimeoutRef.current) {
            clearTimeout(debounceTimeoutRef.current);
        }
        debounceTimeoutRef.current = setTimeout(() => {
            applyNotificationSchedule(newAffirmation, scheduleType, updateAffirmation, topicName, null);
        }, 15000);
    }
  };

  const getNewAffirmation = () => {
    let affirmations: string[] = [];
    let currentCategoryKey: string | null = null;
  
    if (selectedTopic) {
      const topicData = allTopics.find(t => t.name === selectedTopic);
      if (topicData?.affirmations) {
        affirmations = topicData.affirmations;
        currentCategoryKey = `used_${selectedTopic}_affirmations`;
      }
    } else if (selectedMood !== -1) {
      const moodLabel = moods[selectedMood]?.label;
      if (moodLabel) {
        affirmations = moodAffirmations[moodLabel as keyof typeof moodAffirmations] || [];
        currentCategoryKey = `used_${moodLabel}_affirmations`;
      }
    }
  
    if (!affirmations || affirmations.length === 0 || !currentCategoryKey) {
      updateAffirmation("Select a mood or topic to receive your daily affirmation.");
      return;
    }
  
    const usedAffirmations = JSON.parse(localStorage.getItem(currentCategoryKey) || '[]');
    let availableAffirmations = affirmations.filter(aff => !usedAffirmations.includes(aff));
  
    if (availableAffirmations.length === 0) {
      localStorage.setItem(currentCategoryKey, '[]');
      availableAffirmations = affirmations;
    }
  
    const newAffirmation = availableAffirmations[Math.floor(Math.random() * availableAffirmations.length)];
    const updatedUsedAffirmations = [...usedAffirmations, newAffirmation];
    localStorage.setItem(currentCategoryKey, JSON.stringify(updatedUsedAffirmations));
    updateAffirmation(newAffirmation);
  };
  

  const handleNewAffirmationClick = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      getNewAffirmation();
      setIsRefreshing(false);
    }, 800);
  };

  const handleShareClick = async () => {
    if (!affirmationCardRef.current) {
      return;
    }

    const shareableElement = document.createElement('div');
    shareableElement.style.width = `${affirmationCardRef.current.offsetWidth}px`;
    shareableElement.style.height = `${affirmationCardRef.current.offsetHeight}px`;
    shareableElement.style.backgroundImage = `url(${backgroundImage})`;
    shareableElement.style.backgroundSize = 'cover';
    shareableElement.style.backgroundPosition = 'center';
    shareableElement.style.display = 'flex';
    shareableElement.style.justifyContent = 'center';
    shareableElement.style.alignItems = 'center';
    shareableElement.style.padding = '2rem';
    shareableElement.style.position = 'absolute';
    shareableElement.style.left = '-9999px';

    const textElement = document.createElement('p');
    textElement.innerText = currentAffirmation;
    textElement.style.color = 'white';
    textElement.style.fontSize = '2xl';
    textElement.style.fontWeight = 'bold';
    textElement.style.textAlign = 'center';
    textElement.style.lineHeight = '1.75';
    textElement.style.textShadow = '0 2px 4px rgba(0, 0, 0, 0.5)';

    shareableElement.appendChild(textElement);
    document.body.appendChild(shareableElement);

    try {
      const dataUrl = await toPng(shareableElement, { cacheBust: true });
      if (navigator.share) {
        const response = await fetch(dataUrl);
        const blob = await response.blob();
        const file = new File([blob], 'affirmation.png', { type: 'image/png' });
        await navigator.share({
          title: 'Daily Affirmation',
          text: currentAffirmation,
          files: [file],
        });
      } else {
        const link = document.createElement('a');
        link.download = 'affirmation.png';
        link.href = dataUrl;
        link.click();
      }
    } catch (error) {
      console.error('Oops, something went wrong!', error);
    } finally {
      document.body.removeChild(shareableElement);
    }
  };

  const handleSocialShare = async (platform: string) => {
    if (!affirmationCardRef.current) {
      return;
    }

    const shareableElement = document.createElement('div');
    shareableElement.style.width = `${affirmationCardRef.current.offsetWidth}px`;
    shareableElement.style.height = `${affirmationCardRef.current.offsetHeight}px`;
    shareableElement.style.backgroundImage = `url(${backgroundImage})`;
    shareableElement.style.backgroundSize = 'cover';
    shareableElement.style.backgroundPosition = 'center';
    shareableElement.style.display = 'flex';
    shareableElement.style.justifyContent = 'center';
    shareableElement.style.alignItems = 'center';
    shareableElement.style.padding = '2rem';
    shareableElement.style.position = 'absolute';
    shareableElement.style.left = '-9999px';

    const textElement = document.createElement('p');
    textElement.innerText = currentAffirmation;
    textElement.style.color = 'white';
    textElement.style.fontSize = '2xl';
    textElement.style.fontWeight = 'bold';
    textElement.style.textAlign = 'center';
    textElement.style.lineHeight = '1.75';
    textElement.style.textShadow = '0 2px 4px rgba(0, 0, 0, 0.5)';

    shareableElement.appendChild(textElement);
    document.body.appendChild(shareableElement);

    try {
      const dataUrl = await toPng(shareableElement, { cacheBust: true });
      setPreviewImage(dataUrl);
    } catch (error) {
      console.error('Oops, something went wrong!', error);
    } finally {
      document.body.removeChild(shareableElement);
    }
  };
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        // Handle notification dropdown
        const notificationDropdown = document.getElementById('notification-dropdown');
        const notificationBell = document.getElementById('notification-bell');
        if (notificationDropdown && notificationBell &&
            !notificationDropdown.contains(event.target as Node) &&
            !notificationBell.contains(event.target as Node)) {
            notificationDropdown.classList.add('hidden');
        }

        // Handle share menu
    };

    document.addEventListener('click', handleClickOutside);
    const lastUpdatedDate = localStorage.getItem('lastImageUpdate');
    const today = new Date().toLocaleDateString();

    if (lastUpdatedDate !== today) {
      const imageUrl = getImageUrl();
      if (imageUrl) {
        setBackgroundImage(imageUrl);
        localStorage.setItem('lastImageUpdate', today);
      }
    } else {
      const imageUrl = getImageUrl();
      if (imageUrl) {
        setBackgroundImage(imageUrl);
      }
    }

    const storedScheduleType = localStorage.getItem('scheduleType');
    if (storedScheduleType) {
      setScheduleType(storedScheduleType);
    }
    const storedAffirmation = localStorage.getItem('dailyAffirmation');
    if (storedAffirmation) {
      setCurrentAffirmation(storedAffirmation);
    } else {
      const happyAffirmations = moodAffirmations['Happy'];
      const randomAffirmation = happyAffirmations[Math.floor(Math.random() * happyAffirmations.length)];
      updateAffirmation(randomAffirmation);
    }

    const storedMood = localStorage.getItem('currentMood');
    const storedTopic = localStorage.getItem('selectedTopic');

    if (storedTopic) {
        setSelectedTopic(storedTopic);
        setSelectedMood(-1);
    } else if (storedMood) {
        const moodIndex = moods.findIndex(m => m.label === storedMood);
        if (moodIndex !== -1) {
            setSelectedMood(moodIndex);
        }
    }

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'dailyAffirmation' && event.newValue) {
        setCurrentAffirmation(event.newValue);
      }
      if (event.key === 'currentMood' && event.newValue) {
        const moodIndex = moods.findIndex(m => m.label === event.newValue);
        if (moodIndex !== -1) {
          setSelectedMood(moodIndex);
          setSelectedTopic(''); 
        }
      }
      if (event.key === 'selectedTopic' && event.newValue) {
        setSelectedTopic(event.newValue);
        setSelectedMood(-1);
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moodGraphRef.current && !moodGraphRef.current.contains(event.target as Node)) {
        setShowMoodGraph(false);
      }
    };

    if (showMoodGraph) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showMoodGraph]);

  const scrollMoods = (direction: 'left' | 'right') => {
    const container = document.getElementById('mood-container');
    if (container) {
      const scrollAmount = 120;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleMoodClick = (index: number) => {
    if (selectedMood !== index) {
      const moodLabel = moods[index].label;
      setSelectedMood(index);
      setSelectedTopic(''); 
      localStorage.setItem('currentMood', moodLabel);
      localStorage.removeItem('selectedTopic');
      
      const affirmations = moodAffirmations[moodLabel as keyof typeof moodAffirmations] || [];
      if (affirmations.length > 0) {
        const newAffirmation = affirmations[Math.floor(Math.random() * affirmations.length)];
        updateAffirmation(newAffirmation);

        if (debounceTimeoutRef.current) {
            clearTimeout(debounceTimeoutRef.current);
        }
        debounceTimeoutRef.current = setTimeout(() => {
          applyNotificationSchedule(newAffirmation, scheduleType, updateAffirmation, null, moodLabel);
        }, 15000);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-800 text-white overflow-hidden">
      {/* Header */}
      <div className="fixed top-0 w-full bg-slate-800 z-50 px-4 py-[10.5px] flex items-center justify-between">
        <div className="flex items-center">
          <img src="/notification-logo.png" alt="I am Life Logo" className="w-[50px] h-[50px]" style={{ transform: 'translateY(9px)' }} />
        </div>
        <div className="flex items-center" style={{ marginTop: '5px' }}>
            <h1 className="text-[25px] font-semibold tracking-wide">I AM LIFE</h1>
        </div>
        <div className="flex items-center space-x-3" style={{ marginTop: '5px' }}>
          <div className="relative">
            <button
              id="notification-bell"
              className="text-white hover:text-[#00ffcc] cursor-pointer"
              onClick={() => {
                const dropdown = document.getElementById('notification-dropdown');
                if (dropdown) {
                  dropdown.classList.toggle('hidden');
                }
              }}
            >
              <i className="fas fa-bell text-2xl"></i>
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div
              id="notification-dropdown"
              className="hidden absolute right-0 mt-2 w-80 bg-[#2a3844] rounded-xl shadow-lg z-50 border border-[#3a4854] overflow-hidden"
            >
              <div className="p-3 border-b border-[#3a4854] flex justify-between items-center">
                <h3 className="text-white font-medium">Notifications</h3>
                <button
                  id="mark-all-read"
                  className="text-[#00ffcc] text-sm hover:text-[#00ffcc]/80"
                  onClick={() => {
                    const notifications = document.querySelectorAll('.notification-unread');
                    notifications.forEach(notification => {
                      notification.classList.remove('notification-unread');
                    });
                  }}
                >
                  Mark all as read
                </button>
              </div>
              <div className="max-h-96 overflow-y-auto">
                <div
                  id="streak-notification"
                  className="notification-unread p-3 bg-[#1a2634]/50 hover:bg-[#1a2634] cursor-pointer border-l-2 border-[#00ffcc]"
                  onClick={() => {
                    const modal = document.getElementById('streak-modal');
                    if (modal) {
                      modal.classList.remove('hidden');
                    }
                  }}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#00ffcc]/20 flex items-center justify-center flex-shrink-0">
                      <i className="fas fa-star text-[#00ffcc]"></i>
                    </div>
                    <div>
                      <p className="text-white text-sm">You've maintained your affirmation streak for 7 days! 🎉</p>
                      <p className="text-white/50 text-xs mt-1">2 hours ago</p>
                    </div>
                  </div>
                </div>
                <div
                  id="sarah-comment-notification"
                  className="p-3 hover:bg-[#1a2634] cursor-pointer"
                  onClick={() => {
                    const modal = document.getElementById('comment-dialog');
                    if (modal) {
                      modal.classList.remove('hidden');
                    }
                  }}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                      <i className="fas fa-users text-purple-500"></i>
                    </div>
                    <div>
                      <p className="text-white text-sm">Sarah commented on your affirmation journey</p>
                      <p className="text-white/50 text-xs mt-1">Yesterday</p>
                    </div>
                  </div>
                </div>
                <div
                  id="mindfulness-badge-notification"
                  className="p-3 hover:bg-[#1a2634] cursor-pointer"
                  onClick={() => {
                    const modal = document.getElementById('mindfulness-badge-modal');
                    if (modal) {
                      modal.classList.remove('hidden');
                    }
                  }}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                      <i className="fas fa-medal text-blue-500"></i>
                    </div>
                    <div>
                      <p className="text-white text-sm">You've earned the "Mindfulness Master" badge!</p>
                      <p className="text-white/50 text-xs mt-1">2 days ago</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-3 border-t border-[#3a4854]">
                <a href="#" className="block w-full py-2 text-[#00ffcc] text-sm hover:text-[#00ffcc]/80 text-center no-underline">
                  View All Notifications
                </a>
              </div>
            </div>
          </div>
          <a href="#" className="text-white hover:text-[#00ffcc] cursor-pointer no-underline">
            <i className="fas fa-user-circle text-2xl"></i>
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-20 px-4">
        {/* Greeting Section */}
        <div className="mb-2">
          <h2 className="text-[17px] font-medium mb-[-1.5px]">Hi Marcus...</h2>
          <p className="text-gray-300 text-[13px]">How are you feeling today?</p>
        </div>

        {/* Mood Selector */}
        <div className="bg-slate-900/50 rounded-xl p-2 mb-1.5 ml-[14px]">
          <div className="relative">
            <button
              onClick={() => scrollMoods('left')}
              className="absolute -left-[32px] top-1/2 transform -translate-y-1/2 z-10 cursor-pointer"
            >
              <ChevronLeft className="text-sm text-white" />
            </button>
            <div
              id="mood-container"
              className="flex overflow-x-auto scrollbar-hide space-x-3 px-2"
              style={{ scrollbarWidth: 'none' }}
            >
              {moods.map((mood, index) => (
                <div
                  key={index}
                  onClick={() => handleMoodClick(index)}
                  className={`flex-shrink-0 w-[84px] h-[55px] rounded-lg flex flex-col items-center justify-center cursor-pointer transition-all duration-300 border-2 ${
                    selectedMood === index
                      ? 'bg-blue-500/20 border-blue-400 shadow-lg shadow-blue-500/20'
                      : 'bg-slate-700/50 border-slate-600 hover:bg-slate-600/50'
                  }`}
                >
                  <div className={`text-lg`}>
                    {mood.emoji}
                  </div>
                  <div className={`text-xs font-medium ${
                    selectedMood === index ? 'text-blue-300' : 'text-gray-300'
                  }`}>
                    {mood.label}
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => scrollMoods('right')}
              className="absolute -right-[16px] top-1/2 transform -translate-y-1/2 z-10 cursor-pointer"
            >
              <ChevronRight className="text-sm text-white" />
            </button>
          </div>
        </div>
        

        {/* Affirmation Card */}
        <div
          ref={affirmationCardRef}
          className="relative w-full bg-cover bg-center overflow-hidden mb-6"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            height: 'calc(100vh - 260px)',
            minHeight: '400px',
            borderRadius: '0px',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div className="absolute inset-0 flex flex-col justify-center items-center px-8">
            <p 
                className="text-white text-2xl font-bold text-center leading-relaxed mb-8 drop-shadow-md"
                style={{
                  textShadow: 'rgb(0, 0, 0) 1px 1px 0px, rgb(0, 0, 0) -1px 1px 0px, rgb(0, 0, 0) 1px -1px 0px, rgb(0, 0, 0) -1px -1px 0px'
                }}
              >
                {currentAffirmation || "Select a mood to receive your daily affirmation"}
              </p>
            <button
              onClick={handleNewAffirmationClick}
              disabled={isRefreshing}
              className="bg-black/40 backdrop-blur-sm px-6 py-3 flex items-center space-x-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed rounded-md"
            >
              <RefreshCw className={`text-white text-sm transition-transform duration-500 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span className="text-white text-sm font-medium">New Affirmation</span>
            </button>
          </div>

          {/* Action Buttons */}
          <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 flex space-x-6">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center cursor-pointer transition-colors duration-200 ${
                isLiked ? 'text-red-500' : 'text-white'
              }`}
            >
              <Heart className={`text-lg ${isLiked ? 'text-red-500 fill-current' : 'text-white'}`} />
            </button>
            <button
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center cursor-pointer transition-colors duration-200 ${
                isBookmarked ? 'text-yellow-500' : 'text-white'
              }`}
            >
              <Bookmark className={`text-lg ${isBookmarked ? 'text-yellow-500 fill-current' : 'text-white'}`} />
            </button>
            <div className="relative">
              <button
                onClick={() => {
                  const shareMenu = document.getElementById("share-menu");
                  if (shareMenu) {
                    shareMenu.classList.toggle("hidden");
                  }
                }}
                className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center cursor-pointer hover:bg-black/50"
              >
                <i className="fas fa-share-alt text-white text-lg"></i>
              </button>
              <div
                id="share-menu"
                className="hidden absolute bottom-16 right-0 bg-black/50 backdrop-blur-sm rounded-2xl p-4 w-[280px] animate-fadeIn"
                style={{
                  transform: 'translate(25%, -150px)',
                }}
              >
                <div className="text-sm text-gray-300 mb-3">
                  Share to Social Media
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <button
                    onClick={() => handleSocialShare("instagram")}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center">
                      <i className="fab fa-instagram text-xl"></i>
                    </div>
                    <span className="text-xs">Instagram</span>
                  </button>
                  <button
                    onClick={() => handleSocialShare("whatsapp")}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                      <i className="fab fa-whatsapp text-xl"></i>
                    </div>
                    <span className="text-xs">WhatsApp</span>
                  </button>
                  <button
                    onClick={() => handleSocialShare("facebook")}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                      <i className="fab fa-facebook-f text-xl"></i>
                    </div>
                    <span className="text-xs">Facebook</span>
                  </button>
                  <button
                    onClick={() => handleSocialShare("linkedin")}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="w-12 h-12 rounded-full bg-blue-700 flex items-center justify-center">
                      <i className="fab fa-linkedin-in text-xl"></i>
                    </div>
                    <span className="text-xs">LinkedIn</span>
                  </button>
                  <button
                    onClick={() => handleSocialShare("twitter")}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="w-12 h-12 rounded-full bg-blue-400 flex items-center justify-center">
                      <i className="fab fa-twitter text-xl"></i>
                    </div>
                    <span className="text-xs">Twitter</span>
                  </button>
                  <button
                    onClick={() => handleSocialShare("tiktok")}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center">
                      <i className="fab fa-tiktok text-xl"></i>
                    </div>
                    <span className="text-xs">TikTok</span>
                  </button>
                  <button
                    onClick={() => handleSocialShare("youtube")}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center">
                      <i className="fab fa-youtube text-xl"></i>
                    </div>
                    <span className="text-xs">YouTube</span>
                  </button>
                  <button
                    onClick={handleShareClick}
                    className="flex flex-col items-center gap-1"
                  >
                    <div className="w-12 h-12 rounded-full bg-gray-600 flex items-center justify-center">
                      <i className="fas fa-ellipsis-h text-xl"></i>
                    </div>
                    <span className="text-xs">More</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Buttons */}
          <div className="absolute bottom-6 left-0 right-0 px-4">
            <div className="flex justify-between space-x-4">
              <Link href="/dashboard" className="flex-1 w-full">
                <button className="w-full bg-black/40 backdrop-blur-sm py-2.5 text-white font-medium cursor-pointer hover:bg-black/50 transition-colors rounded-md">
                  Explore
                </button>
              </Link>
              <div className="flex-1">
                <button
                  onClick={() => setShowMoodGraph(true)}
                  className="w-full bg-black/40 backdrop-blur-sm py-2.5 text-white font-medium cursor-pointer hover:bg-black/50 transition-colors rounded-md"
                >
                  Mood Prediction
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Mood Graph Modal */}
      {showMoodGraph && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center animate-fadeIn">
          <div
            ref={moodGraphRef}
            className="w-full max-w-md bg-slate-950/50 backdrop-blur-sm rounded-t-3xl p-6 transform -translate-y-[150px] transition-transform duration-300 ease-out animate-slideUp scrollbar-hide"
            style={{ height: "60vh", overflowY: "auto" }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-medium text-white">
                Today's mood prediction as per Numerology
              </h3>
              <button
                onClick={() => setShowMoodGraph(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800 text-white hover:bg-slate-700 transition-colors"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="space-y-4">
              {moodData.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300 font-normal">
                      {item.category}:
                    </span>
                    <span className="text-white font-medium">
                      {item.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-900/80 rounded-full h-3 relative overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]">
                    <div
                      className={`${item.color} h-full rounded-full transition-all duration-1000 ease-out`}
                      style={{
                        width: `${item.percentage}%`,
                        boxShadow: `0 0 10px ${
                          item.color === 'bg-green-500' ? '#22c55e' :
                          item.color === 'bg-red-500' ? '#ef4444' :
                          item.color === 'bg-yellow-500' ? '#eab308' :
                          item.color === 'bg-pink-500' ? '#ec4899' :
                          item.color === 'bg-blue-500' ? '#3b82f6' :
                          item.color === 'bg-purple-500' ? '#a855f7' :
                          item.color === 'bg-gray-500' ? '#6b7280' :
                          item.color === 'bg-orange-500' ? '#f97316' :
                          'transparent'
                        }`,
                      }}
                    >
                     {item.category === 'Creativity' && (
                        <div className="h-full w-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-full"></div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 space-y-6">
              <div className="bg-slate-900/50 p-4 rounded-xl">
                <h4 className="text-blue-400 mb-3 font-medium">
                  Lucky Numbers
                </h4>
                <div className="flex gap-3">
                  {[3, 7, 9].map((num, index) => (
                    <div
                      key={index}
                      className="w-10 h-10 rounded-full bg-blue-500/20 border-2 border-blue-400 flex items-center justify-center text-white"
                    >
                      {num}
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-slate-900/50 p-4 rounded-xl">
                <h4 className="text-purple-400 mb-3 font-medium">
                  Lucky Colors
                </h4>
                <div className="flex flex-wrap gap-2">
                  {["Deep Purple", "Royal Blue", "Gold"].map(
                    (color, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-purple-500/20 border border-purple-400 rounded-full text-sm text-white"
                      >
                        {color}
                      </span>
                    ),
                  )}
                </div>
              </div>
              <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 py-4 rounded-xl text-white font-medium shadow-lg shadow-blue-500/20 hover:opacity-90 transition-opacity duration-200 !rounded-button mt-4">
                Get Detailed Analysis
              </button>
            </div>
          </div>
        </div>
      )}

      {previewImage && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center animate-fadeIn">
          <div className="bg-slate-800 rounded-2xl p-6 w-full max-w-sm mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Share Preview</h3>
              <button onClick={() => setPreviewImage(null)} className="p-2 rounded-full bg-slate-700 hover:bg-slate-600">
                <X size={20} />
              </button>
            </div>
            <div className="mb-4">
              <img src={previewImage} alt="Affirmation Preview" className="rounded-lg w-full" />
            </div>
            <button
              onClick={async () => {
                if (previewImage) {
                  const response = await fetch(previewImage);
                  const blob = await response.blob();
                  const file = new File([blob], 'affirmation.png', { type: 'image/png' });
                  if (navigator.share) {
                    await navigator.share({
                      title: 'Daily Affirmation',
                      text: currentAffirmation,
                      files: [file],
                    });
                  }
                }
              }}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 py-3 rounded-xl text-white font-medium shadow-lg shadow-blue-500/20 hover:opacity-90 transition-opacity duration-200"
            >
              Share Now
            </button>
          </div>
        </div>
      )}
      {/* Bottom Navigation Indicator */}
      <div className="fixed bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full"></div>
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes slideUp {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(-150px);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out forwards;
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
};
export default Page;

    