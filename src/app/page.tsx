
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
    'Happy': ["I am radiating happiness and joy.", "My life is filled with wonderful blessings.", "I choose to see the good in every situation."], //, "Happiness flows from me to others.", "I am grateful for all the joy in my life."],
    'Sad': ["This feeling is temporary.", "I am allowed to feel this way.", "It's okay to not be okay."], //, "I am healing with every breath I take.", "I am stronger than my sadness."],
    'Neutral': ["I am present in this moment.", "I am at peace with what is.", "I am observing my thoughts without judgment."], //, "I am balanced and centered.", "I am a calm and steady presence."],
    'Anxious': ["I am calm and centered.", "I am in control of my thoughts and emotions.", "I am safe and protected."], //, "This feeling of anxiety is temporary.", "I am breathing in peace and breathing out stress."],
    'Overthinking': ["I release the need to control every outcome.", "I trust my intuition to guide me.", "My mind is calm and clear."], //, "I am present in this moment, not in the past or future.", "I am letting go of thoughts that do not serve me."],
    'Angry': ["I am in control of my emotions.", "I choose to respond with peace and understanding.", "I am releasing this anger and replacing it with love."], //, "I am a calm and peaceful person.", "I am forgiving myself and others."],
    'In Love': ["I am worthy of love and being loved.", "I attract loving and healthy relationships.", "My heart is open to giving and receiving love."], //, "I am a magnet for love and romance.", "I am surrounded by love in all its forms."],
    'Tired': ["I give myself permission to rest.", "My body deserves rest and rejuvenation.", "I am listening to my body's needs."], //, "I am releasing all tension and stress.", "I am sinking into a deep and restful sleep."],
    'Vulnerable': ["My vulnerability is a sign of strength, not weakness.", "I am safe to be my authentic self.", "I am opening my heart to deeper connection."], //, "I am a brave and courageous person.", "I am a loving and compassionate being."],
    'Grateful': ["I am so grateful for all the blessings in my life.", "My heart is overflowing with gratitude.", "I am thankful for the simple things in life."], //, "I am a grateful and appreciative person.", "I am a magnet for miracles and blessings."],
    'Excited': ["I am filled with excitement and anticipation for the good things to come.", "I am open to new and exciting opportunities.", "I am a magnet for adventure and fun."], //, "I am a source of excitement and joy to others.", "I am a powerful creator, and I am creating a life full of excitement and adventure."],
    'Confused': ["Clarity is coming to me.", "I trust that the right path will reveal itself.", "I am patient with myself as I navigate this confusion."], //, "I am a clear and focused thinker.", "I am a wise and intuitive being."],
    'Inspired': ["I am a channel for creativity and inspiration.", "My ideas are valuable and worth sharing.", "I am a source of inspiration to others."], //, "I am a powerful creator, and I am creating a life full of inspiration and creativity.", "I am the architect of my own destiny, and I am building a future that is full of art and beauty."],
    'Lonely': ["I am connected to all of life, even when I feel alone.", "I am my own best friend and I enjoy my own company.", "I am open to new and meaningful connections."], //, "I am a loving and lovable person.", "I am a source of love and connection to others."],
    'Frustrated': ["I release this frustration and embrace peace.", "I am a patient and understanding person.", "I am a calm and centered being."], //, "I am a source of peace and harmony to others.", "I am a powerful creator, and I am creating a life of peace and ease."],
    'Confident': ["I am confident in my abilities.", "I am a strong and capable person.", "I am a worthy and deserving individual."], //, "I am a source of confidence and inspiration to others.", "I am a powerful creator, and I am creating a life of confidence and success."],
    'Joyful': ["I am filled with joy and laughter.", "I am a source of joy and happiness to others.", "I am a magnet for joyful experiences."], //, "I am a powerful creator, and I am creating a life full of joy and laughter.", "I am the architect of my own destiny, and I am building a future that is full of fun and happiness."],
    'Peaceful': ["I am at peace with myself and the world.", "I am a calm and serene person.", "I am a source of peace and tranquility to others."], //, "I am a powerful creator, and I am creating a life of peace and harmony.", "I am the architect of my own destiny, and I am building a future that is full of peace and love."],
    'Hopeful': ["I am filled with hope and optimism for the future.", "I am a magnet for positive outcomes and opportunities.", "I am a source of hope and inspiration to others."], //, "I am a powerful creator, and I am creating a life of hope and joy.", "I am the architect of my own destiny, and I am building a future that is bright and beautiful."],
    'Energetic': ["I am filled with boundless energy and vitality.", "I am a magnet for energetic and enthusiastic people.", "I am a source of energy and inspiration to others."], //, "I am a powerful creator, and I am creating a life full of energy and excitement.", "I am the architect of my own destiny, and I am building a future that is full of vitality and joy."],
    'Calm': ["I am calm, centered, and at peace.", "I am a source of calm and tranquility to others.", "I am a magnet for peaceful and relaxing experiences."], //, "I am a powerful creator, and I am creating a life of calm and serenity.", "I am the architect of my own destiny, and I am building a future that is full of peace and love."],
    'Stressed': ["I am releasing all stress and tension from my body and mind.", "I am a calm and relaxed person.", "I am a source of peace and serenity to others."], //, "I am a powerful creator, and I am creating a life of peace and ease.", "I am the architect of my own destiny, and I am building a future that is free from stress."],
    'Content': ["I am content with who I am and where I am in life.", "I am a source of contentment and peace to others.", "I am a magnet for peaceful and satisfying experiences."], //, "I am a powerful creator, and I am creating a life of contentment and joy.", "I am the architect of my own destiny, and I am building a future that is full of peace and love."],
    'Motivated': ["I am motivated and driven to achieve my goals.", "I am a magnet for success and opportunities.", "I am a source of motivation and inspiration to others." ] //, "I am a powerful creator, and I am creating a life of motivation and achievement.", "I am the architect of my own destiny, and I am building a future that is full of success and fulfillment." ]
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

  const updateAffirmation = (affirmation: string) => {
    setCurrentAffirmation(affirmation);
    localStorage.setItem('dailyAffirmation', affirmation);
  }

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
    updateAffirmation(newAffirmation);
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
    const storedAffirmation = localStorage.getItem('dailyAffirmation');
    if (storedAffirmation) {
      setCurrentAffirmation(storedAffirmation);
    } else {
      const happyAffirmations = moodAffirmations['Happy'];
      const randomAffirmation = happyAffirmations[Math.floor(Math.random() * happyAffirmations.length)];
      updateAffirmation(randomAffirmation);
    }

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'dailyAffirmation' && event.newValue) {
        setCurrentAffirmation(event.newValue);
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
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

  const handleMoodClick = (index: number) => {
    if (selectedMood !== index) {
      setSelectedMood(index);
      getNewAffirmation(moods[index].label);
    }
  };

  return (
    <div className="min-h-screen bg-slate-800 text-white overflow-hidden">
      {/* Header */}
      <div className="fixed top-[-8px] w-full bg-slate-800 z-50 px-4 py-[10.5px] flex items-center justify-between">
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
      <div className="pt-12 pb-20 px-4">
        {/* Greeting Section */}
        <div className="mb-2 mt-[5px]">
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
        <div className="relative overflow-hidden mb-6" style={{ height: '667px', borderRadius: '0px' }}>
          <img
            src="https://placehold.co/375x192.png"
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
              className="bg-black/40 backdrop-blur-sm px-6 py-3 flex items-center space-x-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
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
              <Link href="/dashboard" className="flex-1 w-full">
                <button className="w-full bg-black/40 backdrop-blur-sm py-2.5 text-white font-medium cursor-pointer hover:bg-black/50 transition-colors">
                  Explore
                </button>
              </Link>
              <div className="flex-1">
                <button
                  onClick={() => setShowNumerology(true)}
                  className="w-full bg-black/40 backdrop-blur-sm py-2.5 text-white font-medium cursor-pointer hover:bg-black/50 transition-colors"
                >
                  Daily Numerology
                </button>
              </div>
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
