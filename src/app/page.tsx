
"use client";
import React, { useState, useEffect, useRef } from 'react';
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
  const [selectedTopic, setSelectedTopic] = useState('');
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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

    const allTopics = [
    { name: 'Wealth', icon: 'fa-coins', affirmations: [
        'I am a magnet for wealth and abundance.',
        'Money flows to me easily and effortlessly.',
        'I am financially free and secure.'
    ] },
    { name: 'Health', icon: 'fa-heart-pulse', affirmations: [
        'My body is healthy, vibrant, and full of energy.',
        'I nourish my body with healthy food and positive thoughts.',
        'I am grateful for my strong and healthy body.'
    ] },
    { name: 'Love', icon: 'fa-heart', affirmations: [
        'I am worthy of love and I attract it into my life.',
        'My heart is open to giving and receiving love.',
        'I am surrounded by loving and supportive relationships.'
    ] },
    { name: 'Career', icon: 'fa-briefcase', affirmations: [
        'I am successful and fulfilled in my career.',
        'I attract new opportunities and promotions.',
        'I am confident in my skills and abilities.'
    ] },
    { name: 'Confidence', icon: 'fa-bolt', affirmations: [
        'I believe in myself and my abilities.',
        'I am confident, courageous, and strong.',
        'I can achieve anything I set my mind to.'
    ] },
    { name: 'Spirituality', icon: 'fa-spa', affirmations: [
        'I am connected to the universe and its infinite wisdom.',
        'I am at peace with myself and the world around me.',
        'My spiritual practice brings me joy and fulfillment.'
    ] },
    { name: 'Motivation', icon: 'fa-fire', affirmations: [
        'I am motivated, focused, and determined to succeed.',
        'I am inspired to take action towards my goals.',
        'I have the power to create the life I desire.'
    ] },
    { name: 'Body & Mind', icon: 'fa-brain', affirmations: [
    'My body is strong and my mind is peaceful',
    'I nurture my body and mind with positive energy',
    'Every day I grow stronger in body and mind'
    ]},
    { name: 'Pregnancy', icon: 'fa-baby', affirmations: [
    'My body knows exactly how to nurture this new life',
    'I trust in the natural process of pregnancy',
    'I am creating a safe and loving space for my baby'
    ]},
    { name: 'Parenting', icon: 'fa-child', affirmations: [
    'I am a patient and loving parent',
    'I guide my children with wisdom and compassion',
    'I create beautiful memories with my family every day'
    ]},
    { name: 'Breakup Healing', icon: 'fa-heart-broken', affirmations: [
    'I release what no longer serves me with grace',
    'Every day I grow stronger and more whole',
    'I am worthy of deep and lasting love'
    ]},
    { name: 'Success Mindset', icon: 'fa-crown', affirmations: [
    'I am worthy of success and abundance',
    'Every challenge brings me closer to my goals',
    'Success flows to me naturally and effortlessly'
    ]},
    { name: 'Peace & Joy', icon: 'fa-dove', affirmations: [
    'I choose peace in every moment',
    'Joy flows through me naturally',
    'I radiate peace and happiness to others'
    ]},
    { name: 'True Love', icon: 'fa-heart', affirmations: [
    'I attract authentic and lasting love',
    'My heart is open to giving and receiving love',
    'I am worthy of deep, meaningful connections'
    ]},
    { name: 'Dream Home', icon: 'fa-home', affirmations: [
    'I am manifesting my perfect home',
    'My ideal living space is coming to me',
    'I create a peaceful and loving home environment'
    ]},
    { name: 'Let Go Fear', icon: 'fa-shield-alt', affirmations: [
    'I release all fears and embrace courage',
    'I am stronger than my fears',
    'Each day I grow more confident and fearless'
    ]},
    { name: 'Creative Flow', icon: 'fa-paint-brush', affirmations: [
    'Creativity flows through me effortlessly',
    'I am an endless source of creative ideas',
    'My creative expression inspires others'
    ]},
    { name: 'Positive Mind', icon: 'fa-smile-beam', affirmations: [
    'I choose positive thoughts and actions',
    'My mind is filled with uplifting ideas',

    'I attract positive energy and experiences'
    ]},
    { name: 'Relationship', icon: 'fa-users', affirmations: [
    'My relationships are harmonious and fulfilling',
    'I attract supportive and loving connections',
    'I communicate with clarity and compassion'
    ]},
    { name: 'Opportunities', icon: 'fa-door-open', affirmations: [
    'I am open to endless possibilities',
    'Opportunities flow to me naturally',
    'Every day brings new and exciting chances'
    ]},
    { name: 'Premium Clients', icon: 'fa-gem', affirmations: [
    'I attract ideal clients who value my work',
    'My services create tremendous value',
    'Success in business comes naturally to me'
    ]},
    { name: 'Business', icon: 'fa-briefcase', affirmations: [
    'My business grows and prospers every day',
    'I am a confident and successful entrepreneur',
    'I make wise business decisions effortlessly'
    ]},
    { name: 'Law Attraction', icon: 'fa-magnet', affirmations: [
    'I am a powerful manifestor',
    'The universe conspires to help me succeed',
    'I attract all my desires with ease'
    ]},
    { name: 'Positivity', icon: 'fa-sun', affirmations: [
    'I radiate positive energy to the world',
    'My positive mindset creates positive results',
    'I choose to see the good in every situation'
    ]},
    { name: 'Overthinking', icon: 'fa-brain', affirmations: [
    'My mind is calm and peaceful',
    'I trust my intuition and inner wisdom',
    'I release overthinking and embrace clarity'
    ]},
    { name: 'Inner Peace', icon: 'fa-peace', affirmations: [
    'I am at peace with myself and my surroundings',
    'Tranquility flows through me naturally',
    'I choose inner peace in every moment'
    ]},
    { name: 'Study Focus', icon: 'fa-book', affirmations: [
    'I absorb knowledge easily and effectively',
    'My mind is sharp and focused',
    'Learning comes naturally to me'
    ]},
    { name: 'Public Speaking', icon: 'fa-microphone', affirmations: [
    'I communicate with confidence and clarity',
    'My voice is powerful and inspiring',
    'I engage my audience effortlessly'
    ]},
    { name: 'Weight Goals', icon: 'fa-weight', affirmations: [
    'I achieve my ideal weight naturally',
    'My body is healthy and balanced',
    'I make healthy choices easily'
    ]},
    { name: 'Sleep Well', icon: 'fa-bed', affirmations: [
    'I fall asleep easily and peacefully',
    'My sleep is deep and rejuvenating',
    'I wake up refreshed and energized'
    ]},
    { name: 'Digital Detox', icon: 'fa-power-off', affirmations: [
    'I am present in the real world',
    'I control my digital habits',
    'I find joy in offline activities'
    ]},
    { name: 'Time Management', icon: 'fa-clock', affirmations: [
    'I use my time wisely and effectively',
    'I accomplish tasks with ease',
    'I maintain perfect work-life balance'
    ]},
    { name: 'Financial Freedom', icon: 'fa-piggy-bank', affirmations: [
    'I make smart financial decisions',
    'Money flows to me abundantly',
    'I am financially independent'
    ]},
    { name: 'Social Confidence', icon: 'fa-comments', affirmations: [
    'I connect with others naturally',
    'I am confident in social situations',
    'People enjoy my company'
    ]},
    { name: 'Travel Dreams', icon: 'fa-plane', affirmations: [
    'I explore the world freely',
    'Adventures come to me naturally',
    'I travel with joy and purpose'
    ]},
    { name: 'Stress Relief', icon: 'fa-cloud', affirmations: [
    'I release stress easily',
    'I remain calm under pressure',
    'Peace flows through me naturally'
    ]},
    { name: 'Career Growth', icon: 'fa-chart-line', affirmations: [
    'My career path is clear and rewarding',
    'I excel in my professional life',
    'Success comes naturally to me'
    ]},
    { name: 'Self Care', icon: 'fa-spa', affirmations: [
    'I prioritize my wellbeing',
    'I deserve time for self-care',
    'I nurture myself daily'
    ]},
    { name: 'Forgiveness', icon: 'fa-hands-helping', affirmations: [
    'I release all grudges with ease',
    'Forgiveness sets me free',
    'I choose peace over resentment'
    ]},
    { name: 'Mindful Eating', icon: 'fa-utensils', affirmations: [
    'I eat mindfully and healthily',
    'I nourish my body with good food',
    'I have a healthy relationship with food'
    ]}
];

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

  const handleTopicSelect = (topicName: string) => {
    setSelectedTopic(topicName);
    setSelectedMood(-1); // Deselect mood
    localStorage.setItem('selectedTopic', topicName);
    localStorage.removeItem('currentMood');

    const topicData = allTopics.find(t => t.name === topicName);
    if (topicData?.affirmations) {
      const newAffirmation = topicData.affirmations[Math.floor(Math.random() * topicData.affirmations.length)];
      updateAffirmation(newAffirmation);
      
      // Debounce the notification
      if (debounceTimeoutRef.current) {
          clearTimeout(debounceTimeoutRef.current);
      }
      debounceTimeoutRef.current = setTimeout(() => {
          // You would need to implement or import `applyNotificationSchedule` here
          // For now, let's assume it exists and works like in the dashboard.
          // applyNotificationSchedule(newAffirmation);
          console.log("Scheduling notification for topic:", newAffirmation);
      }, 500);
    }
  };

  const getNewAffirmation = () => {
    let affirmations: string[] = [];
    if (selectedTopic) {
        const topicData = allTopics.find(t => t.name === selectedTopic);
        if(topicData?.affirmations) {
            affirmations = topicData.affirmations;
        }
    } else {
        const moodLabel = moods[selectedMood]?.label;
        if(moodLabel) {
            affirmations = moodAffirmations[moodLabel];
        }
    }

    if (!affirmations || affirmations.length === 0) return;

    const usedKey = selectedTopic ? `used_${selectedTopic}_affirmations` : `used_${moods[selectedMood].label}_affirmations`;
    const usedAffirmations = JSON.parse(localStorage.getItem(usedKey) || '[]');
    let availableAffirmations = affirmations.filter(aff => !usedAffirmations.includes(aff));

    if (availableAffirmations.length === 0) {
      localStorage.setItem(usedKey, '[]');
      availableAffirmations = affirmations;
    }

    const newAffirmation = availableAffirmations[Math.floor(Math.random() * availableAffirmations.length)];
    const updatedUsedAffirmations = [...usedAffirmations, newAffirmation];
    localStorage.setItem(usedKey, JSON.stringify(updatedUsedAffirmations));
    updateAffirmation(newAffirmation);
  }

  const handleNewAffirmationClick = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      getNewAffirmation();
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

    const storedMood = localStorage.getItem('currentMood');
    if (storedMood) {
      const moodIndex = moods.findIndex(m => m.label === storedMood);
      if (moodIndex !== -1) {
        setSelectedMood(moodIndex);
      }
    }

    const storedTopic = localStorage.getItem('selectedTopic');
    if (storedTopic) {
      setSelectedTopic(storedTopic);
      // If a topic is stored, we deselect the mood
      if (storedMood) {
        setSelectedMood(-1);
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
          setSelectedTopic(''); // Clear topic when mood changes
        }
      }
      if (event.key === 'selectedTopic' && event.newValue) {
        setSelectedTopic(event.newValue);
        setSelectedMood(-1); // Clear mood when topic changes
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
      const moodLabel = moods[index].label;
      setSelectedMood(index);
      setSelectedTopic(''); 
      localStorage.setItem('currentMood', moodLabel);
      localStorage.removeItem('selectedTopic');
      
      const affirmations = moodAffirmations[moodLabel];
      const newAffirmation = affirmations[Math.floor(Math.random() * affirmations.length)];
      updateAffirmation(newAffirmation);

      // Debounce the notification
      if (debounceTimeoutRef.current) {
          clearTimeout(debounceTimeoutRef.current);
      }
      debounceTimeoutRef.current = setTimeout(() => {
          // This assumes a function `applyNotificationSchedule` exists and is accessible
          // which is not the case in this file. This logic needs to be centralized
          // or passed down. For now, logging the intent.
          console.log("Scheduling notification for mood:", newAffirmation);
          // applyNotificationSchedule(newAffirmation); 
      }, 500);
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
