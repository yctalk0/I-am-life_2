"use client";
import React, { useState, useEffect } from 'react';
import { Bell, User, ChevronLeft, ChevronRight, RefreshCw, Heart, Bookmark, Share2, X, Clock } from 'lucide-react';
import Link from 'next/link';

const Page: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [currentAffirmation, setCurrentAffirmation] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showNumerology, setShowNumerology] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const numerologyData = {
    luckyNumbers: [3, 7, 9],
    luckyColors: ['Deep Purple', 'Royal Blue', 'Gold'],
    auspiciousTiming: ['6:00 AM - 8:00 AM', '3:00 PM - 5:00 PM', '9:00 PM - 11:00 PM']
  };

  const moodAffirmations: { [key: string]: string[] } = {
    'Happy': ['Every day brings new joys and opportunities', 'My happiness radiates to those around me', 'I choose to be happy and spread joy'],
    'Sad': ['This feeling is temporary, and I am stronger than I think', 'I allow myself to feel and heal', 'Better days are coming'],
    'Neutral': ['I am present and at peace with this moment', 'I accept myself exactly as I am', 'Every moment is a fresh start'],
    'Anxious': ['I am safe and in control', 'This too shall pass', 'I breathe in calmness, I breathe out tension'],
    'Overthinking': ['I release thoughts that do not serve me', 'I trust in the process of life', 'My mind is calm and clear'],
    'Angry': ['I choose peace over anger', 'I respond with wisdom rather than react with emotion', 'I am in control of my emotions'],
    'In Love': ['I am worthy of love and affection', 'My heart is open to giving and receiving love', 'Love flows freely in my life'],
    'Tired': ['I listen to my body and rest when needed', 'Each rest period rejuvenates my energy', 'I honor my need for rest'],
    'Vulnerable': ['My vulnerability is my strength', 'I am safe to express my true feelings', 'Being open leads to growth'],
    'Grateful': ['I appreciate all the abundance in my life', 'Every day brings new blessings', 'Gratitude fills my heart'],
    'Excited': ['Life is full of wonderful surprises', 'I embrace new opportunities with joy', 'My enthusiasm lights up the world'],
    'Confused': ['Clarity comes when I stay patient', 'I trust my inner wisdom', 'Each step forward brings more understanding'],
    'Inspired': ['I am a channel for creativity and inspiration', 'My ideas flow freely and abundantly', 'I trust my creative instincts'],
    'Lonely': ['I am connected to all life around me', 'Love surrounds me always', 'I attract meaningful connections'],
    'Frustrated': ['I release resistance and flow with life', 'Solutions come easily to me', 'I remain calm in all situations'],
    'Confident': ['I am capable and strong', 'I trust in my abilities', 'Success flows naturally to me'],
    'Joyful': ['My joy is contagious', 'I create happiness in my life', 'I choose to see the bright side'],
    'Peaceful': ['Inner peace is my natural state', 'I am calm and centered', 'Tranquility flows through me'],
    'Hopeful': ['Good things are coming my way', 'I trust in the future', 'Hope lights my path forward'],
    'Energetic': ['Vitality flows through my entire being', 'I am full of vibrant energy', 'Each day my energy grows stronger'],
    'Calm': ['Peace resides within me', 'I am serene and balanced', 'Calmness is my superpower'],
    'Stressed': ['I choose to release stress and embrace peace', 'I am stronger than my stress', 'I handle challenges with grace'],
    'Content': ['I am satisfied with where I am', 'Life is perfect as it is', 'I appreciate this moment'],
    'Motivated': ['I am driven by purpose and passion', 'Every day I move closer to my goals', 'My determination knows no bounds']
  };

  const inspirationalImages = [
    'https://placehold.co/375x667.png',
    'https://placehold.co/343x500.png',
    'https://placehold.co/343x500.png',
    'https://placehold.co/343x500.png',
    'https://placehold.co/343x500.png',
    'https://placehold.co/343x500.png',
    'https://placehold.co/343x500.png',
    'https://placehold.co/343x500.png',
    'https://placehold.co/343x500.png',
    'https://placehold.co/343x500.png'
  ];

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

  const getNewAffirmation = (moodLabel: string) => {
    const affirmations = moodAffirmations[moodLabel];
    if (!affirmations) return;
    const usedAffirmations = JSON.parse(localStorage.getItem(`used_${moodLabel}_affirmations`) || '[]');
    let availableAffirmations = affirmations.filter(aff => !usedAffirmations.includes(aff));

    if (availableAffirmations.length === 0) {
      localStorage.setItem(`used_${moodLabel}_affirmations`, '[]');
      availableAffirmations = affirmations;
    }

    const newAffirmation = availableAffirmations[Math.floor(Math.random() * availableAffirmations.length)];
    const updatedUsedAffirmations = [...usedAffirmations, newAffirmation];
    localStorage.setItem(`used_${moodLabel}_affirmations`, JSON.stringify(updatedUsedAffirmations));
    setCurrentAffirmation(newAffirmation);
  }

  const handleNewAffirmationClick = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      const currentMood = moods[selectedMood].label;
      getNewAffirmation(currentMood);
      setIsRefreshing(false);
    }, 800);
  };
  
  useEffect(() => {
    const happyAffirmations = moodAffirmations['Happy'];
    const randomAffirmation = happyAffirmations[Math.floor(Math.random() * happyAffirmations.length)];
    setCurrentAffirmation(randomAffirmation);
  }, []);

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

  return (
    <div className="min-h-screen bg-slate-800 text-white overflow-hidden">
      {/* Header */}
      <div className="fixed top-[7px] w-full bg-slate-800 z-50 px-4 py-[10.5px] flex items-center justify-between">
        <div className="flex items-center">
          <div className="w-[42px] h-[42px] bg-gradient-to-br from-green-400 to-blue-500 rounded-lg flex items-center justify-center">
            <div className="w-5 h-5 bg-white rounded-full"></div>
          </div>
        </div>
        <h1 className="text-lg font-semibold tracking-wide">I AM LIFE</h1>
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Bell className="text-xl cursor-pointer" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
          </div>
          <div className="w-[42px] h-[42px] bg-gray-600 rounded-full flex items-center justify-center cursor-pointer">
            <User className="text-base" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-16 pb-20 px-4">
        {/* Greeting Section */}
        <div className="mb-6 mt-[10px]">
          <h2 className="text-xl font-medium mb-[0px]">Hi Marcus...</h2>
          <p className="text-gray-300 text-base">How are you feeling today?</p>
        </div>

        {/* Mood Selector */}
        <div className="bg-slate-900/50 rounded-xl p-2 mb-6 ml-[14px]">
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
                  onClick={() => {
                    setSelectedMood(index);
                    getNewAffirmation(mood.label);
                  }}
                  className={`flex-shrink-0 w-[84px] h-[55px] rounded-lg flex flex-col items-center justify-center cursor-pointer transition-all duration-300 border-2 ${
                    selectedMood === index
                      ? 'bg-blue-500/20 border-blue-400 shadow-lg shadow-blue-500/20'
                      : 'bg-slate-700/50 border-slate-600 hover:bg-slate-600/50'
                  }`}
                >
                  <div className={`text-lg mb-1`}>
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
        <div className="relative overflow-hidden mb-6" style={{ height: '667px', borderRadius: '0px' }}>
          <img
            src={inspirationalImages[currentImageIndex]}
            alt="Inspirational landscape"
            className="w-full h-full object-cover"
            data-ai-hint="landscape nature"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div className="absolute inset-0 flex flex-col justify-center items-center px-8">
            <p className="text-white text-2xl font-bold text-center leading-relaxed mb-8">
              {currentAffirmation || "Select a mood to receive your daily affirmation"}
            </p>
            <button
              onClick={handleNewAffirmationClick}
              disabled={isRefreshing}
              className="bg-black/40 backdrop-blur-sm px-6 py-3 rounded-full flex items-center space-x-2 cursor-pointer !rounded-button disabled:opacity-50 disabled:cursor-not-allowed"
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
            <button className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center cursor-pointer">
              <Share2 className="text-white text-lg" />
            </button>
          </div>

          {/* Bottom Buttons */}
          <div className="absolute bottom-6 left-0 right-0 px-4">
            <div className="flex justify-between space-x-4">
              {/* <Link href="/dashboard" className="flex-1 w-full">
                <button className="w-full bg-black/40 backdrop-blur-sm py-4 rounded-2xl text-white font-medium cursor-pointer !rounded-button hover:bg-black/50 transition-colors">
                  Explore
                </button>
              </Link>
              <div className="flex-1">
                <button
                  onClick={() => setShowNumerology(true)}
                  className="w-full bg-black/40 backdrop-blur-sm py-4 rounded-2xl text-white font-medium cursor-pointer !rounded-button hover:bg-black/50 transition-colors"
                >
                  Daily Numerology
                </button>
              </div> */}
            </div>
          </div>

          {/* Numerology Modal */}
          {showNumerology && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center animate-fadeIn">
              <div className="w-full max-w-md bg-slate-800 rounded-t-3xl p-6 transform translate-y-0 transition-transform duration-300 ease-out animate-slideUp">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-semibold">Today's Numerology</h3>
                  <button
                    onClick={() => setShowNumerology(false)}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-700"
                  >
                    <X />
                  </button>
                </div>
                <div className="space-y-6">
                  <div className="bg-slate-700/50 p-4 rounded-xl">
                    <h4 className="text-blue-400 mb-2 font-medium">Lucky Numbers</h4>
                    <div className="flex gap-3">
                      {numerologyData.luckyNumbers.map((num, index) => (
                        <div key={index} className="w-10 h-10 rounded-full bg-blue-500/20 border-2 border-blue-400 flex items-center justify-center">
                          {num}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-slate-700/50 p-4 rounded-xl">
                    <h4 className="text-purple-400 mb-2 font-medium">Lucky Colors</h4>
                    <div className="flex flex-wrap gap-2">
                      {numerologyData.luckyColors.map((color, index) => (
                        <span key={index} className="px-3 py-1 bg-purple-500/20 border border-purple-400 rounded-full text-sm">
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-slate-700/50 p-4 rounded-xl">
                    <h4 className="text-green-400 mb-2 font-medium">Auspicious Timing</h4>
                    <div className="space-y-2">
                      {numerologyData.auspiciousTiming.map((time, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Clock className="text-green-400" />
                          <span>{time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 py-4 rounded-xl text-white font-medium shadow-lg shadow-blue-500/20 hover:opacity-90 transition-opacity duration-200 !rounded-button">
                    Get Detailed Analysis
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation Indicator */}
      <div className="fixed bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full"></div>
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes slideUp {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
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
          animation: slideUp 0.3s ease-out;
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
};
export default Page;
