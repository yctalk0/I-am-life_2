
"use client";
import React, { useState, useEffect, useRef } from 'react';
import { User, ChevronLeft, ChevronRight, RefreshCw, Heart, Bookmark, Share2, X, Clock } from 'lucide-react';
import Link from 'next/link';
import { scheduleNotifications, getAffirmation, moodAffirmations as moodAffirmationsFromNotifications, allTopics as allTopicsFromNotifications, scheduleFirstNotification, addNotification } from '@/lib/notifications';
import { toJpeg } from 'html-to-image';
import { getImageUrl } from '@/lib/getImageUrl';
import ShareSheet from '@/components/share-sheet';
import { getSetting } from '@/lib/db';
import { useRouter } from 'next/navigation';
import { auth, firestore } from '@/lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { calculateDestinyNumber, calculateLifePathNumber, getPredictions } from '@/lib/numerology';

interface Prediction {
    predictions: { [key: string]: number };
    luckyNumbers: number[];
    luckyColors: string[];
}

const Page: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [selectedMood, setSelectedMood] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [currentAffirmation, setCurrentAffirmation] = useState('');
  const [backgroundImage, setBackgroundImage] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [scheduleType, setScheduleType] = useState('random');
  const affirmationCardRef = useRef<HTMLDivElement>(null);
  const [showMoodGraph, setShowMoodGraph] = useState(false);
  const moodGraphRef = useRef<HTMLDivElement>(null);
  const notificationTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [numerologyPrediction, setNumerologyPrediction] = useState<Prediction | null>(null);
  const [firstName, setFirstName] = useState<string | null>(null);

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
    { category: 'Health', percentage: 80, color: 'bg-green-500' },
    { category: 'Energy', percentage: 25, color: 'bg-red-500' },
    { category: 'Money', percentage: 75, color: 'bg-yellow-500' },
    { category: 'Love', percentage: 81, color: 'bg-pink-500' },
    { category: 'Emotions', percentage: 13, color: 'bg-blue-500' },
    { category: 'Intuition', percentage: 70, color: 'bg-purple-500' },
    { category: 'Mind', percentage: 2, color: 'bg-gray-500' },
    { category: 'Job', percentage: 60, color: 'bg-orange-500' },
    { category: 'Creativity', percentage: 18, color: 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500' }
  ];

  const updateAffirmation = (affirmation: string) => {
    setCurrentAffirmation(affirmation);
    localStorage.setItem('dailyAffirmation', affirmation);
    addNotification({
        type: 'system',
        icon: 'fa-bell',
        iconBg: 'bg-blue-500/20',
        iconColor: 'text-blue-500',
        content: `New affirmation generated: "${affirmation}"`,
      }).then(loadNotifications);
  }

  const getNewAffirmation = () => {
    const currentMoodLabel = selectedMood !== -1 ? moods[selectedMood]?.label : null;
    const newAffirmation = getAffirmation(selectedTopic, currentMoodLabel);
    updateAffirmation(newAffirmation);
  };
  

  const handleNewAffirmationClick = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      getNewAffirmation();
      setIsRefreshing(false);
    }, 800);
  };
  
  const loadNotifications = async () => {
    const storedNotifications = await getSetting('notifications');
    if (storedNotifications) {
      setNotifications(storedNotifications);
      setUnreadCount(storedNotifications.filter((n: any) => !n.read).length);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // Fetch user profile to calculate numerology
        const userDocRef = doc(firestore, 'users', currentUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
            const userData = userDoc.data();
            setFirstName(userData.firstName);
            if(userData.firstName && userData.dob) {
                const destinyNumber = calculateDestinyNumber(userData.firstName);
                const lifePathNumber = calculateLifePathNumber(userData.dob);
                const predictions = getPredictions(destinyNumber, lifePathNumber);
                setNumerologyPrediction(predictions);
            }
        }
        setLoading(false);
        // User is logged in, proceed with app logic
        initializeAppLogic();
      } else {
        // User is not logged in, redirect to welcome page
        router.push('/welcome');
      }
    });

    return () => unsubscribe();
  }, [router]);


  const initializeAppLogic = () => {
    loadNotifications();

    const handleClickOutside = (event: MouseEvent) => {
        const notificationDropdown = document.getElementById('notification-dropdown');
        const notificationBell = document.getElementById('notification-bell');
        if (notificationDropdown && notificationBell &&
            !notificationDropdown.classList.contains('hidden') &&
            !notificationDropdown.contains(event.target as Node) &&
            !notificationBell.contains(event.target as Node)) {
            notificationDropdown.classList.add('hidden');
        }

        const shareMenu = document.getElementById('share-menu');
        if (shareMenu && !shareMenu.classList.contains('hidden') && !shareMenu.contains(event.target as Node)) {
          const shareButton = document.getElementById('share-button-toggle');
          if (shareButton && !shareButton.contains(event.target as Node)) {
            setShowShareDialog(false);
          }
        }
    };

    document.addEventListener('mousedown', handleClickOutside);
    
    const lastUpdatedDate = localStorage.getItem('lastUpdateDate');
    const today = new Date().toLocaleDateString();

    const fetchAndSetDailyData = () => {
        const imageUrl = getImageUrl('background_images');
        const storedTopic = localStorage.getItem('selectedTopic');
        const storedMood = localStorage.getItem('currentMood') || 'Happy';
        const newAffirmation = getAffirmation(storedTopic, storedMood);

        if (imageUrl) {
            setBackgroundImage(imageUrl);
            localStorage.setItem('backgroundImageUrl', imageUrl);
        }
        updateAffirmation(newAffirmation);
        localStorage.setItem('lastUpdateDate', today);
    };

    if (lastUpdatedDate !== today) {
        fetchAndSetDailyData();
        scheduleFirstNotification(localStorage.getItem('selectedTopic'), localStorage.getItem('currentMood'));
    } else {
        const storedImageUrl = localStorage.getItem('backgroundImageUrl');
        if (storedImageUrl) {
            setBackgroundImage(storedImageUrl);
        } else {
            const imageUrl = getImageUrl('background_images');
            if (imageUrl) {
                setBackgroundImage(imageUrl);
                localStorage.setItem('backgroundImageUrl', imageUrl);
            }
        }

        const storedAffirmation = localStorage.getItem('dailyAffirmation');
        if (storedAffirmation) {
            setCurrentAffirmation(storedAffirmation);
        } else {
            const storedTopic = localStorage.getItem('selectedTopic');
            const storedMood = localStorage.getItem('currentMood') || 'Happy';
            const newAffirmation = getAffirmation(storedTopic, storedMood);
            updateAffirmation(newAffirmation);
        }
    }

    const storedScheduleType = localStorage.getItem('scheduleType') || 'random';
    setScheduleType(storedScheduleType);
    
    const storedTopic = localStorage.getItem('selectedTopic');
    const storedMood = localStorage.getItem('currentMood');

    if (storedTopic) {
        setSelectedTopic(storedTopic);
        setSelectedMood(-1);
    } else if (storedMood) {
        const moodIndex = moods.findIndex(m => m.label === storedMood);
        if (moodIndex !== -1) {
            setSelectedMood(moodIndex);
        }
    } else {
        setSelectedMood(0);
        localStorage.setItem('currentMood', 'Happy');
    }
    
    scheduleNotifications(storedScheduleType, storedTopic, storedMood, localStorage.getItem('dailyAffirmation') || '');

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
      if (event.key === 'notifications') {
          loadNotifications();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }

  useEffect(() => {
    if(!loading && user) {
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
    }
  }, [showMoodGraph, loading, user]);

  useEffect(() => {
     if(!loading && user) {
        const storedTopic = localStorage.getItem('selectedTopic');
        const storedMood = localStorage.getItem('currentMood');
        const storedAffirmation = localStorage.getItem('dailyAffirmation') || '';
        scheduleNotifications(scheduleType, storedTopic, storedMood, storedAffirmation);
     }
  }, [scheduleType, loading, user]);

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
      if (notificationTimeoutRef.current) {
        clearTimeout(notificationTimeoutRef.current);
      }
      const moodLabel = moods[index].label;
      setSelectedMood(index);
      setSelectedTopic('');
      localStorage.setItem('currentMood', moodLabel);
      localStorage.removeItem('selectedTopic');

      const newAffirmation = getAffirmation(null, moodLabel);
      updateAffirmation(newAffirmation);

      addNotification({
        type: 'system',
        icon: 'fa-smile',
        iconBg: 'bg-purple-500/20',
        iconColor: 'text-purple-500',
        content: `Notification theme updated to: ${moodLabel}`,
      }).then(loadNotifications);
      
      notificationTimeoutRef.current = setTimeout(() => {
        scheduleNotifications(scheduleType, null, moodLabel, newAffirmation);
      }, 500);
    }
  };

  if (loading) {
    return (
        <div className="h-screen w-screen flex items-center justify-center bg-slate-800 text-white">
            <div>Loading...</div>
        </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-slate-800 text-white">
      {/* Header */}
      <div className="fixed top-0 w-full bg-slate-800 z-50 px-4 py-[10.5px] flex items-center justify-between" style={{ top: '5px' }}>
        <div className="flex items-center">
          <img src="/notification-logo.png" alt="LIFE I AM Logo" className="w-[50px] h-[50px]" style={{ transform: 'translateY(9px)' }} />
        </div>
        <div className="flex items-center" style={{ marginTop: '8px' }}>
            <h1 className="text-[25px] font-semibold tracking-wide">LIFE I AM</h1>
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
              {unreadCount > 0 && <span id="notification-dot" className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>}
            </button>
            <div
              id="notification-dropdown"
              className="hidden absolute right-0 mt-2 w-80 bg-[#2a3844] rounded-lg shadow-lg z-50 border border-[#3a4854] overflow-hidden"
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
                      notification.classList.remove('border-l-2', 'border-[#00ffcc]', 'bg-[#1a2634]/50');
                    });
                    const notificationDot = document.getElementById('notification-dot');
                    if (notificationDot) {
                        notificationDot.classList.add('hidden');
                    }
                  }}
                >
                  Mark all as read
                </button>
              </div>
              <div className="max-h-96 overflow-y-auto">
                 {notifications.slice(0, 3).map(notification => (
                   <div key={notification.id} className={`p-3 hover:bg-[#1a2634] cursor-pointer ${notification.read ? '' : 'notification-unread bg-[#1a2634]/50 border-l-2 border-[#00ffcc]'}`}>
                       <div className="flex items-start gap-3">
                           <div className={`w-8 h-8 rounded-full ${notification.iconBg} flex items-center justify-center flex-shrink-0`}>
                               <i className={`fas ${notification.icon} ${notification.iconColor}`}></i>
                           </div>
                           <div>
                               <p className="text-white text-sm">{notification.content}</p>
                               <p className="text-white/50 text-xs mt-1">{new Date(notification.timestamp).toLocaleString()}</p>
                           </div>
                       </div>
                   </div>
                ))}
              </div>
              <div className="p-3 border-t border-[#3a4854]">
                <Link href="/allnotifications" className="block w-full py-2 text-[#00ffcc] text-sm hover:text-[#00ffcc]/80 text-center no-underline">
                  View All Notifications
                </Link>
              </div>
            </div>
          </div>
          <Link href="/profile" className="text-white hover:text-[#00ffcc] cursor-pointer no-underline">
            <i className="fas fa-user-circle text-2xl"></i>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-24 pb-20 px-4">
        {/* Greeting Section */}
        <div className="mb-2">
          <h2 className="text-[17px] font-medium mb-[-1.5px]">Hi {firstName || 'there'}...</h2>
          <p className="text-gray-300 text-[13px]">How are you feeling today?</p>
        </div>

        {/* Mood Selector */}
        <div className="bg-slate-900/50 rounded-lg p-2 mb-1.5 ml-[14px]">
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
                  className={`flex-shrink-0 w-[84px] h-[55px] rounded-md flex flex-col items-center justify-center cursor-pointer transition-all duration-300 border-2 ${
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
                {currentAffirmation}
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
            <button
              id="share-button-toggle"
              onClick={() => setShowShareDialog(prev => !prev)}
              className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center cursor-pointer text-white hover:text-blue-400"
            >
              <Share2 className="text-lg" />
            </button>
          </div>

          {/* Bottom Buttons */}
          <div className="absolute bottom-6 left-0 right-0 px-4">
            <div className="flex justify-between space-x-4">
              <Link href="/dashboard" className="flex-1 w-full no-underline">
                <button className="w-full bg-black/40 backdrop-blur-sm py-2.5 text-white font-medium cursor-pointer hover:bg-black/50 transition-colors rounded-md">
                  Explore
                </button>
              </Link>
              <div className="flex-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowMoodGraph(true)
                  }}
                  className="w-full bg-black/40 backdrop-blur-sm py-2.5 text-white font-medium cursor-pointer hover:bg-black/50 transition-colors rounded-md"
                >
                  Mood Prediction
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ShareSheet
        isOpen={showShareDialog}
        onClose={() => setShowShareDialog(false)}
        imageUrl={backgroundImage || ''}
        affirmationText={currentAffirmation}
      />
      {/* Mood Graph Modal */}
      {showMoodGraph && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center animate-fadeIn">
          <div
            ref={moodGraphRef}
            className="w-full bg-slate-950/50 backdrop-blur-sm p-4 rounded-t-xl transform transition-transform duration-300 ease-out animate-slideUp scrollbar-hide"
            style={{ height: "calc(100vh - 140px)", maxHeight: '600px', overflowY: "auto", maxWidth: '440px' }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-medium text-white">
                Today's mood prediction as per Numerology
              </h3>
              <button
                onClick={() => setShowMoodGraph(false)}
                className="w-7 h-7 flex items-center justify-center rounded-full bg-slate-800 text-white hover:bg-slate-700 transition-colors"
              >
                <i className="fas fa-times text-sm"></i>
              </button>
            </div>
            {numerologyPrediction ? (
            <>
                <div className="space-y-3">
                {Object.entries(numerologyPrediction.predictions).map(([key, value]) => (
                    <div key={key} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-300 font-normal">
                        {key}:
                        </span>
                        <span className="text-white font-medium">
                        {value}%
                        </span>
                    </div>
                    <div className="w-full bg-slate-900/80 rounded-full h-2 relative overflow-hidden shadow-[inset_0_1px_2px_rgba(0,0,0,0.3)]">
                        <div
                        className={`h-full rounded-full transition-all duration-1000 ease-out bg-gradient-to-r from-cyan-500 to-blue-500`}
                        style={{
                            width: `${value}%`,
                        }}
                        >
                        </div>
                    </div>
                    </div>
                ))}
                </div>
                <div className="mt-6 space-y-2">
                <div className="bg-slate-900/50 p-3 rounded-md">
                    <h4 className="text-blue-400 mb-2 font-medium text-sm">
                    Lucky Numbers
                    </h4>
                    <div className="flex gap-2">
                    {numerologyPrediction.luckyNumbers.map((num, index) => (
                        <div
                        key={index}
                        className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-400 flex items-center justify-center text-white text-sm"
                        >
                        {num}
                        </div>
                    ))}
                    </div>
                </div>
                <div className="bg-slate-900/50 p-3 rounded-md">
                    <h4 className="text-purple-400 mb-2 font-medium text-sm">
                    Lucky Colors
                    </h4>
                    <div className="flex flex-wrap gap-2">
                    {numerologyPrediction.luckyColors.map(
                        (color, index) => (
                        <span
                            key={index}
                            className="px-2 py-0.5 bg-purple-500/20 border border-purple-400 rounded-full text-xs text-white"
                        >
                            {color}
                        </span>
                        ),
                    )}
                    </div>
                </div>
                <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 py-3 rounded-md text-white font-medium text-sm shadow-lg shadow-blue-500/20 hover:opacity-90 transition-opacity duration-200 !rounded-button mt-2">
                    Get Detailed Analysis
                </button>
                </div>
            </>
            ) : (
                <div className="text-center text-white/70 py-10">
                    <p>Calculating your predictions...</p>
                    <p className="text-xs mt-2">Make sure your profile has your first name and date of birth.</p>
                </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom Navigation Indicator */}
      <div className="fixed bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full" style={{ bottom: '3px' }}></div>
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
            transform: translateY(-70px);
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
