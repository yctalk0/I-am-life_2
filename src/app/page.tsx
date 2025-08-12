
"use client";
import React, { useState, useEffect, useRef } from 'react';
import { User, ChevronLeft, ChevronRight, RefreshCw, Heart, Bookmark, Share2, X, Clock } from 'lucide-react';
import Link from 'next/link';
import { scheduleNotifications, getAffirmation, moodAffirmations as moodAffirmationsFromNotifications, allTopics as allTopicsFromNotifications } from '@/lib/notifications';
import { toJpeg } from 'html-to-image';
import { getImageUrl } from '@/lib/getImageUrl';
import ShareSheet from '@/components/share-sheet';

const Page: React.FC = () => {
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
  }

  const getNewAffirmation = () => {
    const currentMoodLabel = selectedMood !== -1 ? moods[selectedMood]?.label : null;
    const newAffirmation = getAffirmation(selectedTopic, currentMoodLabel);
    updateAffirmation(newAffirmation);
  };
  

  const handleNewAffirmationClick = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      // New affirmation is now provided on a daily basis.
      setIsRefreshing(false);
    }, 800);
  };

  useEffect(() => {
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
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleMoodChange = (direction: 'next' | 'prev') => {
    let newMoodIndex;
    if (direction === 'next') {
      newMoodIndex = (selectedMood + 1) % moods.length;
    } else {
      newMoodIndex = (selectedMood - 1 + moods.length) % moods.length;
    }
    setSelectedMood(newMoodIndex);
    const newMoodLabel = moods[newMoodIndex].label;
    localStorage.setItem('currentMood', newMoodLabel);
    localStorage.removeItem('selectedTopic');
    setSelectedTopic('');
    const newAffirmation = getAffirmation(null, newMoodLabel);
    updateAffirmation(newAffirmation);
    
    // Show notification toast
    if (notificationTimeoutRef.current) clearTimeout(notificationTimeoutRef.current);
    const notification = document.getElementById('notification-toast');
    if (notification) {
        notification.classList.remove('hidden');
        notificationTimeoutRef.current = setTimeout(() => {
            notification.classList.add('hidden');
        }, 3000);
    }
  };

  const handleShare = async () => {
    if (affirmationCardRef.current) {
        try {
            const dataUrl = await toJpeg(affirmationCardRef.current, { quality: 0.95 });
            setPreviewImage(dataUrl);
            setShowShareDialog(true);
        } catch (error) {
            console.error('oops, something went wrong!', error);
        }
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moodGraphRef.current && !moodGraphRef.current.contains(event.target as Node)) {
        setShowMoodGraph(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative bg-[#1a2634] min-h-screen overflow-hidden text-white flex flex-col items-center justify-center p-4">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-[#1a2634]/80 backdrop-blur-sm mt-8">
        <Link href="/dashboard" className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full no-underline">
          <User className="h-5 w-5 text-white" />
        </Link>
        <div className="flex-1 text-center">
            <h1 className="text-xl font-bold">LIFE I AM</h1>
        </div>
        <div id="notification-bell" className="relative w-10 h-10 flex items-center justify-center bg-white/10 rounded-full" onClick={() => {
            const dropdown = document.getElementById('notification-dropdown');
            dropdown?.classList.toggle('hidden');
        }}>
          <i className="fas fa-bell text-lg"></i>
          <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-[#1a2634]"></span>
          <div id="notification-dropdown" className="hidden absolute top-12 right-0 bg-[#2a3844] rounded-md shadow-lg w-72 p-4 text-sm z-50">
            <p className="text-white/80">You have a new message from the universe!</p>
          </div>
        </div>
      </div>

      {/* Daily Affirmation Card */}
      <div ref={affirmationCardRef} className="relative w-full max-w-sm aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-center items-center p-6 bg-cover bg-center" style={{ backgroundImage: `url(${backgroundImage})` }}>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center text-white">
          <p className="text-2xl lg:text-3xl font-bold leading-snug drop-shadow-lg">"{currentAffirmation}"</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-sm flex justify-around items-center mt-6">
        <button onClick={handleNewAffirmationClick} className="w-14 h-14 flex items-center justify-center bg-white/10 rounded-full transition-transform hover:scale-110">
          <RefreshCw className={`h-6 w-6 text-white ${isRefreshing ? 'animate-spin' : ''}`} />
        </button>
        <button onClick={() => setIsLiked(!isLiked)} className="w-14 h-14 flex items-center justify-center bg-white/10 rounded-full transition-transform hover:scale-110">
          <Heart className={`h-6 w-6 transition-colors ${isLiked ? 'text-red-500 fill-current' : 'text-white'}`} />
        </button>
        <button onClick={() => setIsBookmarked(!isBookmarked)} className="w-14 h-14 flex items-center justify-center bg-white/10 rounded-full transition-transform hover:scale-110">
          <Bookmark className={`h-6 w-6 transition-colors ${isBookmarked ? 'text-yellow-400 fill-current' : 'text-white'}`} />
        </button>
        <button onClick={() => setShowShareDialog(true)} className="w-14 h-14 flex items-center justify-center bg-white/10 rounded-full transition-transform hover:scale-110">
            <Share2 className="h-6 w-6 text-white" />
        </button>
      </div>

      {/* Mood Selector */}
      <div className="w-full max-w-md mt-8">
          <div className="flex items-center justify-between">
              <button onClick={() => handleMoodChange('prev')} className="p-2 rounded-full bg-white/10 hover:bg-white/20">
                  <ChevronLeft className="h-6 w-6" />
              </button>
              <div className="text-center">
                  <div className="text-4xl">{moods[selectedMood].emoji}</div>
                  <div className="text-sm mt-1">{moods[selectedMood].label}</div>
              </div>
              <button onClick={() => handleMoodChange('next')} className="p-2 rounded-full bg-white/10 hover:bg-white/20">
                  <ChevronRight className="h-6 w-6" />
              </button>
          </div>
      </div>
      
       {/* Mood Graph Pop-up */}
       {showMoodGraph && (
        <div ref={moodGraphRef} className="absolute bottom-0 left-0 right-0 bg-[#2a3844] rounded-t-2xl p-6 z-50 animate-slide-up">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Your Mood Insights</h3>
            <button onClick={() => setShowMoodGraph(false)}><X className="h-5 w-5" /></button>
          </div>
          <div className="space-y-4">
            {moodData.map((mood) => (
              <div key={mood.category}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{mood.category}</span>
                  <span>{mood.percentage}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div className={`${mood.color} h-2 rounded-full`} style={{ width: `${mood.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#1a2634]/80 backdrop-blur-sm border-t border-white/10 px-4 py-2 z-40">
        <div className="flex justify-around items-center">
          <a href="#" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-home text-xl mb-1"></i>
            <span className="text-xs font-bold">Home</span>
          </a>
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

       {/* Notification Toast */}
       <div id="notification-toast" className="hidden fixed top-20 left-1/2 -translate-x-1/2 bg-[#2a3844] text-white px-4 py-2 rounded-lg shadow-lg z-50">
        <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-cyan-400" />
            <span>New affirmation notifications set for your mood.</span>
        </div>
      </div>
      
      <ShareSheet
        isOpen={showShareDialog}
        onClose={() => setShowShareDialog(false)}
        imageUrl={backgroundImage}
        affirmationText={currentAffirmation}
      />
    </div>
  );
};

export default Page;

