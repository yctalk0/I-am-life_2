
"use client";
// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { generateAffirmation } from '@/ai/flows/generate-affirmation';

const App: React.FC = () => {
const [currentStep, setCurrentStep] = useState(0);
const [sessionTime, setSessionTime] = useState(0);
const [currentMood, setCurrentMood] = useState('Neutral');
const [activeTab, setActiveTab] = useState('auto');
const [isSessionActive, setIsSessionActive] = useState(false);
const [sessionTimer, setSessionTimer] = useState<NodeJS.Timeout | null>(null);
const [formattedDate, setFormattedDate] = useState('');

const mirrorWorkSteps = [
{
title: 'Preparation',
subtitle: 'Setting up your space',
icon: 'fa-spa',
instructions: [
'Find a quiet, well-lit space with a mirror',
'Take a few deep breaths to center yourself',
'Stand or sit comfortably in front of the mirror'
]
},
{
title: 'Initial Connection',
subtitle: 'Building presence',
icon: 'fa-eye',
instructions: [
'Look into your own eyes in the mirror',
'Maintain gentle eye contact for 1-2 minutes',
'Notice any emotions or thoughts that arise'
]
},
{
title: 'Affirmations',
subtitle: 'Speaking your truth',
icon: 'fa-heart',
instructions: [
'Say "I love and accept myself exactly as I am"',
'Say "I am worthy of love, respect, and happiness"',
'Say "I trust in my inner wisdom and strength"'
]
},
{
title: 'Self-Dialogue',
subtitle: 'Heart-to-heart conversation',
icon: 'fa-comments',
instructions: [
'Express gratitude to yourself',
'Share your hopes and dreams',
'Offer words of encouragement'
]
},
{
title: 'Emotional Release',
subtitle: 'Processing feelings',
icon: 'fa-water',
instructions: [
'Allow any emotions to surface',
'Practice self-compassion',
'Release any judgment or criticism'
]
},
{
title: 'Closing Practice',
subtitle: 'Completing the session',
icon: 'fa-star',
instructions: [
'Place your hand on your heart',
'Take three deep breaths',
'Smile at yourself with genuine warmth'
]
}
];
const startMirrorSession = () => {
setCurrentStep(0);
setSessionTime(0);
setIsSessionActive(true);
const timer = setInterval(() => {
setSessionTime(prev => prev + 1);
}, 1000);
setSessionTimer(timer);
};
useEffect(() => {
return () => {
if (sessionTimer) {
clearInterval(sessionTimer);
}
};
}, [sessionTimer]);
const navigateStep = (direction: 'prev' | 'next') => {
const newStep = direction === 'next' ?
Math.min(currentStep + 1, mirrorWorkSteps.length - 1) :
Math.max(currentStep - 1, 0);
setCurrentStep(newStep);
};
const formatTime = (seconds: number): string => {
const minutes = Math.floor(seconds / 60);
const remainingSeconds = seconds % 60;
return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
};
const endSession = () => {
if (sessionTimer) {
clearInterval(sessionTimer);
}
setIsSessionActive(false);
// Show completion message
const messageElement = document.createElement('div');
messageElement.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-[#00ffcc] text-[#1a2634] px-6 py-3 rounded-xl font-medium z-50 opacity-0 transition-opacity duration-300';
messageElement.textContent = 'Mirror work session completed! Great job!';
document.body.appendChild(messageElement);
setTimeout(() => messageElement.classList.add('opacity-100'), 100);
setTimeout(() => {
messageElement.classList.remove('opacity-100');
setTimeout(() => document.body.removeChild(messageElement), 300);
}, 3000);
};
const [scheduleType, setScheduleType] = useState('random');
const [selectedDays, setSelectedDays] = useState<string[]>([]);
const [startTime, setStartTime] = useState('09:00');
const [endTime, setEndTime] = useState('18:00');
const [repeatOption, setRepeatOption] = useState('daily');
const [autoTurnOn, setAutoTurnOn] = useState(false);
const [selectedTopic, setSelectedTopic] = useState('');
const [showMoreTopics, setShowMoreTopics] = useState(false);
const [showSoundModal, setShowSoundModal] = useState(false);
const [selectedCategory, setSelectedCategory] = useState('all');
const [selectedDuration, setSelectedDuration] = useState('all');
const [selectedPurpose, setSelectedPurpose] = useState('all');
const [showPlayer, setShowPlayer] = useState(false);
const [currentTrack, setCurrentTrack] = useState<any>(null);
const [isPlaying, setIsPlaying] = useState(false);
const [currentTime, setCurrentTime] = useState(0);
const [duration, setDuration] = useState(0);
const [volume, setVolume] = useState(80);
const [isLooping, setIsLooping] = useState(false);
const [timer, setTimer] = useState<number | null>(null);
const [isFavorite, setIsFavorite] = useState(false);
const [isBookmarked, setIsBookmarked] = useState(false);
const [showShareDialog, setShowShareDialog] = useState(false);
const [shareNote, setShareNote] = useState('');
const [showTemplatesModal, setShowTemplatesModal] = useState(false);
const [templateSearchQuery, setTemplateSearchQuery] = useState('');
const [templateCategory, setTemplateCategory] = useState('all');
const [showRecipientDialog, setShowRecipientDialog] = useState(false);
const [contactSearchQuery, setContactSearchQuery] = useState('');
const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
const [showPlanetaryModal, setShowPlanetaryModal] = useState(false);
const [showMirrorWorkSession, setShowMirrorWorkSession] = useState(false);
const [deliveryMethod, setDeliveryMethod] = useState('push');
const [notificationIntervalId, setNotificationIntervalId] = useState<NodeJS.Timeout[]>([]);
const [topicAffirmations, setTopicAffirmations] = useState<string[]>([]);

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

  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);

useEffect(() => {
    // Set formattedDate on the client side to avoid hydration mismatch
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric' };
    setFormattedDate(today.toLocaleDateString('en-US', options));


    const handleClickOutside = (event: MouseEvent) => {
        // Handle notification dropdown
        const notificationDropdown = document.getElementById('notification-dropdown');
        const notificationBell = document.getElementById('notification-bell');
        if (notificationDropdown && notificationBell &&
            !notificationDropdown.contains(event.target as Node) &&
            !notificationBell.contains(event.target as Node)) {
            notificationDropdown.classList.add('hidden');
        }
        // Handle schedule dropdown
        const scheduleDropdown = document.getElementById('schedule-dropdown');
        const scheduleSelector = document.getElementById('schedule-selector');
        if (scheduleDropdown && scheduleSelector &&
            !scheduleDropdown.contains(event.target as Node) &&
            !scheduleSelector.contains(event.target as Node)) {
            scheduleDropdown.classList.add('hidden');
        }
    };
    document.addEventListener('click', handleClickOutside);
    return () => {
        document.removeEventListener('click', handleClickOutside);
    };
}, []);
const toggleSelectedDay = (day: string) => {
setSelectedDays(prev =>
prev.includes(day)
? prev.filter(d => d !== day)
: [...prev, day]
);
};
const soundHealingTracks = [
{
category: 'Singing Bowls',
tracks: [
{
id: 'bowl-1',
name: 'Crystal Bowl Meditation',
duration: '15 min',
benefits: 'Chakra balancing and deep relaxation',
image: 'https://placehold.co/120x120.png'
},
{
id: 'bowl-2',
name: 'Tibetan Bowl Harmony',
duration: '20 min',
benefits: 'Stress relief and mental clarity',
image: 'https://placehold.co/120x120.png'
}
]
},
{
category: 'Tibetan Bells',
tracks: [
{
id: 'bell-1',
name: 'Sacred Bell Ceremony',
duration: '10 min',
benefits: 'Enhanced focus and spiritual awareness',
image: 'https://placehold.co/120x120.png'
},
{
id: 'bell-2',
name: 'Temple Bells',
duration: '25 min',
benefits: 'Deep meditation and inner peace',
image: 'https://placehold.co/120x120.png'
}
]
},
{
category: 'Gongs',
tracks: [
{
id: 'gong-1',
name: 'Cosmic Gong Bath',
duration: '30 min',
benefits: 'Energy cleansing and transformation',
image: 'https://placehold.co/120x120.png'
},
{
id: 'gong-2',
name: 'Earth Gong Journey',
duration: '40 min',
benefits: 'Grounding and emotional healing',
image: 'https://placehold.co/120x120.png'
}
]
}
];
// Planetary tracks
const planetaryTracks = [
{
id: 'planet-1',
name: 'Surya (Sun)',
frequency: '126.22 Hz',
duration: '15 min',
benefits: 'Confidence, vitality, leadership',
color: 'Golden yellow',
day: 'Sunday',
image: 'https://placehold.co/120x120.png'
},
{
id: 'planet-2',
name: 'Chandra (Moon)',
frequency: '210.42 Hz',
duration: '20 min',
benefits: 'Emotional balance, intuition, peace',
color: 'Pearl white',
day: 'Monday',
image: 'https://placehold.co/120x120.png'
},
{
id: 'planet-3',
name: 'Mangala (Mars)',
frequency: '144.72 Hz',
duration: '18 min',
benefits: 'Courage, strength, determination',
color: 'Red',
day: 'Tuesday',
image: 'https://placehold.co/120x120.png'
},
{
id: 'planet-4',
name: 'Budha (Mercury)',
frequency: '141.27 Hz',
duration: '12 min',
benefits: 'Intelligence, communication, adaptability',
color: 'Green',
day: 'Wednesday',
image: 'https://placehold.co/120x120.png'
},
{
id: 'planet-5',
name: 'Guru (Jupiter)',
frequency: '183.58 Hz',
duration: '25 min',
benefits: 'Wisdom, expansion, abundance',
color: 'Yellow',
day: 'Thursday',
image: 'https://placehold.co/120x120.png'
},
{
id: 'planet-6',
name: 'Shukra (Venus)',
frequency: '221.23 Hz',
duration: '22 min',
benefits: 'Love, harmony, creativity',
color: 'White',
day: 'Friday',
image: 'https://placehold.co/120x120.png'
},
{
id: 'planet-7',
name: 'Shani (Saturn)',
frequency: '147.85 Hz',
duration: '30 min',
benefits: 'Discipline, responsibility, transformation',
color: 'Blue',
day: 'Saturday',
image: 'https://placehold.co/120x120.png'
},
{
id: 'planet-8',
name: 'Rahu (North Node)',
frequency: '192.43 Hz',
duration: '28 min',
benefits: 'Spiritual growth, karmic evolution',
color: 'Smoky blue',
day: 'Variable',
image: 'https://placehold.co/120x120.png'
},
{
id: 'planet-9',
name: 'Ketu (South Node)',
frequency: '172.06 Hz',
duration: '28 min',
benefits: 'Liberation, spiritual insight',
color: 'Smoky gray',
day: 'Variable',
image: 'https://placehold.co/120x120.png'
}
];
// Message templates
const messageTemplates = [
{
category: 'Business',
templates: [
{
id: 'business-1',
name: 'Payment Reminder',
description: 'Gentle reminder for pending payments',
preview: 'Hi [Name], this is a friendly reminder that your payment of [Amount] is due on [Date]. Please let me know if you have any questions.',
image: 'https://placehold.co/120x120.png'
},
{
id: 'business-2',
name: 'Meeting Invitation',
description: 'Professional meeting request',
preview: 'Dear [Name], I would like to schedule a meeting to discuss [Topic] on [Date] at [Time]. Please confirm if this works for you.',
image: 'https://placehold.co/120x120.png'
},
{
id: 'business-3',
name: 'Project Update',
description: 'Status update for team members',
preview: 'Team, here is an update on [Project]: We have completed [Milestone] and are on track for [Next Milestone] by [Date].',
image: 'https://placehold.co/120x120.png'
}
]
},
{
category: 'Personal',
templates: [
{
id: 'personal-1',
name: 'Birthday Wishes',
description: 'Warm birthday message',
preview: 'Happy Birthday, [Name]! Wishing you a day filled with joy and a year ahead full of blessings. Have a wonderful celebration!',
image: 'https://placehold.co/120x120.png'
},
{
id: 'personal-2',
name: 'Thank You Note',
description: 'Express gratitude',
preview: 'Dear [Name], thank you so much for [Action/Gift]. Your kindness means a lot to me and I truly appreciate it.',
image: 'https://placehold.co/120x120.png'
},
{
id: 'personal-3',
name: 'Congratulations',
description: 'Celebrate achievements',
preview: 'Congratulations, [Name]! Your achievement of [Accomplishment] is truly impressive. So proud of you!',
image: 'https://placehold.co/120x120.png'
}
]
},
{
category: 'Health & Wellness',
templates: [
{
id: 'health-1',
name: 'Meditation Reminder',
description: 'Daily mindfulness prompt',
preview: 'Time for your daily meditation practice. Take a few minutes to breathe deeply and center yourself.',
image: 'https://placehold.co/120x120.png'
},
{
id: 'health-2',
name: 'Workout Motivation',
description: 'Exercise encouragement',
preview: 'Your scheduled workout time is approaching. Remember: every step counts toward your health goals!',
image: 'https://placehold.co/120x120.png'
},
{
id: 'health-3',
name: 'Hydration Alert',
description: 'Water intake reminder',
preview: 'Hydration check! Have you had enough water today? Take a moment to drink a glass of water now.',
image: 'https://placehold.co/120x120.png'
}
]
},
{
category: 'Special Occasions',
templates: [
{
id: 'special-1',
name: 'Anniversary Wishes',
description: 'Celebrate relationship milestones',
preview: 'Happy Anniversary to [Name] and [Name]! Celebrating [Number] years of your beautiful journey together.',
image: 'https://placehold.co/120x120.png'
},
{
id: 'special-2',
name: 'Holiday Greetings',
description: 'Seasonal well-wishes',
preview: 'Wishing you and your family a joyous [Holiday] filled with love, peace, and happiness!',
image: 'https://placehold.co/120x120.png'
},
{
id: 'special-3',
name: 'New Home Congratulations',
description: 'Home blessing message',
preview: 'Congratulations on your new home! May it be filled with wonderful memories, laughter, and love.',
image: 'https://placehold.co/120x120.png'
}
]
}
];
// Contacts list
const contacts = [
{ id: 'contact-1', name: 'Ananya Patel', phone: '+91 9876543210', avatar: 'AP' },
{ id: 'contact-2', name: 'Rahul Sharma', phone: '+91 9876543211', avatar: 'RS' },
{ id: 'contact-3', name: 'Priya Mehta', phone: '+91 9876543212', avatar: 'PM' },
{ id: 'contact-4', name: 'Vikram Singh', phone: '+91 9876543213', avatar: 'VS' },
{ id: 'contact-5', name: 'Neha Gupta', phone: '+91 9876543214', avatar: 'NG' },
{ id: 'contact-6', name: 'Arjun Kumar', phone: '+91 9876543215', avatar: 'AK' },
{ id: 'contact-7', name: 'Divya Reddy', phone: '+91 9876543216', avatar: 'DR' },
{ id: 'contact-8', name: 'Sanjay Patel', phone: '+91 9876543217', avatar: 'SP' },
{ id: 'contact-9', name: 'Meera Joshi', phone: '+91 9876543218', avatar: 'MJ' },
{ id: 'contact-10', name: 'Kiran Verma', phone: '+91 9876543219', avatar: 'KV' },
{ id: 'contact-11', name: 'Aisha Khan', phone: '+91 9876543220', avatar: 'AK' },
{ id: 'contact-12', name: 'Rohan Kapoor', phone: '+91 9876543221', avatar: 'RK' }
];

// Daily affirmation
const [dailyAffirmation, setDailyAffirmation] = useState('');
// Mood options with emojis
const moods = [
{ name: 'Happy', emoji: '😊' },
{ name: 'Anxious', emoji: '😰' },
{ name: 'Sad', emoji: '😢' },
{ name: 'Overthinking', emoji: '🤔' },
{ name: 'Angry', emoji: '😠' },
{ name: 'In Love', emoji: '🥰' },
{ name: 'Neutral', emoji: '😐' },
{ name: 'Tired', emoji: '😴' },
{ name: 'Vulnerable', emoji: '🥺' },
{ name: 'Grateful', emoji: '🙏' },
{ name: 'Excited', emoji: '🤩' },
{ name: 'Confused', emoji: '😕' },
{ name: 'Inspired', emoji: '✨' },
{ name: 'Lonely', emoji: '💔' },
{ name: 'Frustrated', emoji: '😤' },
{ name: 'Confident', emoji: '💪' },
{ name: 'Joyful', emoji: '😄' },
{ name: 'Peaceful', emoji: '😌' },
{ name: 'Hopeful', emoji: '🌟' },
{ name: 'Energetic', emoji: '⚡' },
{ name: 'Calm', emoji: '🌸' },
{ name: 'Stressed', emoji: '😫' },
{ name: 'Content', emoji: '☺️' },
{ name: 'Motivated', emoji: '🔥' }
];
// Topics for affirmations
const topics = [
{ name: 'Wealth', icon: 'fa-coins', prompt: 'A golden coin with rays of light, minimalist 3D icon, subject fills 80 percent of frame, isolated on white background, centered composition, soft lighting, subtle shadows, clean design, wealth symbol, prosperity representation, financial success icon, money management, abundance visualization, economic growth imagery, investment concept', affirmations: [
        'I am a magnet for wealth and abundance.',
        'Money flows to me easily and effortlessly.',
        'I am financially free and secure.'
    ] },
{ name: 'Health', icon: 'fa-heart-pulse', prompt: 'A vibrant red heart with a pulse line, minimalist 3D icon, subject fills 80 percent of frame, isolated on white background, centered composition, soft lighting, subtle shadows, clean design, health symbol, wellness representation, vitality icon, physical fitness, medical concept, healthcare imagery, wellbeing visualization', affirmations: [
        'My body is healthy, vibrant, and full of energy.',
        'I nourish my body with healthy food and positive thoughts.',
        'I am grateful for my strong and healthy body.'
    ] },
{ name: 'Love', icon: 'fa-heart', prompt: 'A soft pink heart with gentle glow, minimalist 3D icon, subject fills 80 percent of frame, isolated on white background, centered composition, soft lighting, subtle shadows, clean design, love symbol, relationship representation, romance icon, emotional connection, affection concept, partnership imagery, compassion visualization', affirmations: [
        'I am worthy of love and I attract it into my life.',
        'My heart is open to giving and receiving love.',
        'I am surrounded by loving and supportive relationships.'
    ] },
{ name: 'Career', icon: 'fa-briefcase', prompt: 'A professional briefcase with subtle details, minimalist 3D icon, subject fills 80 percent of frame, isolated on white background, centered composition, soft lighting, subtle shadows, clean design, career symbol, professional representation, business icon, work concept, job imagery, professional growth visualization, success indicator', affirmations: [
        'I am successful and fulfilled in my career.',
        'I attract new opportunities and promotions.',
        'I am confident in my skills and abilities.'
    ] },
{ name: 'Confidence', icon: 'fa-bolt', prompt: 'A dynamic lightning bolt with energy waves, minimalist 3D icon, subject fills 80 percent of frame, isolated on white background, centered composition, soft lighting, subtle shadows, clean design, confidence symbol, strength representation, power icon, self-assurance concept, courage imagery, personal growth visualization, empowerment indicator', affirmations: [
        'I believe in myself and my abilities.',
        'I am confident, courageous, and strong.',
        'I can achieve anything I set my mind to.'
    ] },
{ name: 'Spirituality', icon: 'fa-spa', prompt: 'A serene lotus flower with subtle glow, minimalist 3D icon, subject fills 80 percent of frame, isolated on white background, centered composition, soft lighting, subtle shadows, clean design, spirituality symbol, mindfulness representation, meditation icon, inner peace concept, zen imagery, spiritual growth visualization, enlightenment indicator', affirmations: [
        'I am connected to the universe and its infinite wisdom.',
        'I am at peace with myself and the world around me.',
        'My spiritual practice brings me joy and fulfillment.'
    ] },
{ name: 'Motivation', icon: 'fa-fire', prompt: 'A vibrant flame with dynamic movement, minimalist 3D icon, subject fills 80 percent of frame, isolated on white background, centered composition, soft lighting, subtle shadows, clean design, motivation symbol, drive representation, passion icon, determination concept, ambition imagery, goal achievement visualization, inspiration indicator', affirmations: [
        'I am motivated, focused, and determined to succeed.',
        'I am inspired to take action towards my goals.',
        'I have the power to create the life I desire.'
    ] },
];

const allTopics = [
    ...topics,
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

// Deep affirm tools
const deepAffirmTools = [
{ name: 'Writing', icon: 'fa-pen-to-square' },
{ name: 'Speaking', icon: 'fa-microphone' },
{ name: 'Mirror Work', icon: 'fa-mirror' },
{ name: 'Breathing', icon: 'fa-wind' },
{ name: 'Immersion', icon: 'fa-headphones' },
];
// Custom flows
const customFlows = [
{ name: 'Health', icon: 'fa-stethoscope' },
{ name: 'Wealth', icon: 'fa-sack-dollar' },
{ name: 'Numerology', icon: 'fa-hashtag' },
{ name: 'Sound Healing', icon: 'fa-music' },
{ name: 'Chakra Meditation', icon: 'fa-om' },
{ name: 'Planetary Tracks', icon: 'fa-planet-ringed' },
];
// Streak data
const streakData = {
current: 12,
longest: 28,
total: 145
};
// Share platforms
const sharePlatforms = [
{ name: 'WhatsApp', icon: 'fa-whatsapp', color: 'bg-green-500' },
{ name: 'Twitter', icon: 'fa-twitter', color: 'bg-blue-400' },
{ name: 'Facebook', icon: 'fa-facebook-f', color: 'bg-blue-600' },
{ name: 'Email', icon: 'fa-envelope', color: 'bg-red-500' },
{ name: 'Copy Link', icon: 'fa-link', color: 'bg-gray-600' },
];

const updateAffirmation = (affirmation: string) => {
    setDailyAffirmation(affirmation);
    localStorage.setItem('dailyAffirmation', affirmation);
};

const handleMoodSelect = (mood: string) => {
    setCurrentMood(mood);
    setSelectedTopic('');
    localStorage.setItem('currentMood', mood);
    localStorage.removeItem('selectedTopic');

    const affirmations = moodAffirmations[mood as keyof typeof moodAffirmations] || moodAffirmations['Neutral'];
    const newAffirmation = affirmations[Math.floor(Math.random() * affirmations.length)];
    updateAffirmation(newAffirmation);
    setTopicAffirmations([]);

    // Debounce the notification
    if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
    }
    debounceTimeoutRef.current = setTimeout(() => {
        applyNotificationSchedule(newAffirmation);
    }, 500); // 500ms debounce time
};

const handleTopicSelect = (topicName: string) => {
    setSelectedTopic(topicName);
    setCurrentMood('');
    localStorage.setItem('selectedTopic', topicName);
    localStorage.removeItem('currentMood');
    const topicData = allTopics.find(t => t.name === topicName);
    const affirmations = topicData?.affirmations;

    if (affirmations && affirmations.length > 0) {
        const newAffirmation = affirmations[Math.floor(Math.random() * affirmations.length)];
        updateAffirmation(newAffirmation);
        setTopicAffirmations(affirmations);

        const messageElement = document.createElement('div');
        messageElement.className = 'fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#00ffcc] text-[#1a2634] px-6 py-3 rounded-xl font-medium z-50 opacity-0 transition-opacity duration-300';
        messageElement.textContent = `New ${topicName} affirmation generated!`;
        document.body.appendChild(messageElement);
        setTimeout(() => messageElement.classList.add('opacity-100'), 100);
        setTimeout(() => {
            messageElement.classList.remove('opacity-100');
            setTimeout(() => document.body.removeChild(messageElement), 300);
        }, 2000);

        // Debounce the notification
        if (debounceTimeoutRef.current) {
            clearTimeout(debounceTimeoutRef.current);
        }
        debounceTimeoutRef.current = setTimeout(() => {
            applyNotificationSchedule(newAffirmation);
        }, 500); // 500ms debounce time
    }
};

// Handle share
const handleShare = (platform: string) => {
// In a real app, this would implement the actual sharing functionality
console.log(`Sharing via ${platform}: "${dailyAffirmation}" ${shareNote ? `- ${shareNote}` : ''}`);
setShowShareDialog(false);
setShareNote('');
};
// Toggle contact selection
const toggleContactSelection = (contactId: string) => {
setSelectedContacts(prev =>
prev.includes(contactId)
? prev.filter(id => id !== contactId)
: [...prev, contactId]
);
};
// Filter contacts based on search query
const filteredContacts = contacts.filter(contact =>
contact.name.toLowerCase().includes(contactSearchQuery.toLowerCase()) ||
contact.phone.includes(contactSearchQuery)
);
// Filter templates based on search and category
const filteredTemplates = messageTemplates
.filter(category => templateCategory === 'all' || category.category === templateCategory)
.map(category => ({
...category,
templates: category.templates.filter(template =>
template.name.toLowerCase().includes(templateSearchQuery.toLowerCase()) ||
template.description.toLowerCase().includes(templateSearchQuery.toLowerCase())
)
}))
.filter(category => category.templates.length > 0);
// Setup notification system
const setupNotifications = async () => {
    if (!('Notification' in window)) {
      alert('This browser does not support desktop notification');
      return false;
    }

    if (Notification.permission === 'granted') {
      return true;
    }

    if (Notification.permission !== 'denied') {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        return true;
      }
    }
    
    return false;
  };

const getAffirmation = () => {
    const storedTopic = localStorage.getItem('selectedTopic');
    const storedMood = localStorage.getItem('currentMood');

    let affirmations: string[] = [];
    if (storedTopic) {
        const topicData = allTopics.find(t => t.name === storedTopic);
        if (topicData && topicData.affirmations) {
            affirmations = topicData.affirmations;
        }
    } else if (storedMood) {
        affirmations = moodAffirmations[storedMood as keyof typeof moodAffirmations] || [];
    }
    
    // If we still don't have affirmations, fall back to the current state
    if (affirmations.length === 0) {
        if (selectedTopic) {
             const topicData = allTopics.find(t => t.name === selectedTopic);
             if (topicData && topicData.affirmations) {
                affirmations = topicData.affirmations;
             }
        } else if (currentMood) {
            affirmations = moodAffirmations[currentMood as keyof typeof moodAffirmations] || moodAffirmations['Neutral'];
        }
    }


    if (affirmations.length === 0) {
        // Fallback if no affirmations are found
        return "Have a wonderful day!";
    }
    return affirmations[Math.floor(Math.random() * affirmations.length)];
};

// Send notification
const sendNotification = (affirmation: string) => {
if ('Notification' in window && Notification.permission === 'granted') {
    const newAffirmation = getAffirmation();
    updateAffirmation(newAffirmation); // Update state and local storage
    new Notification('Daily Affirmation', {
        body: newAffirmation,
        icon: 'https://placehold.co/192x192.png'
    });
}
};

const scheduleNotifications = (frequency: string, firstAffirmation: string) => {
    // Clear any previously scheduled notifications
    notificationIntervalId.forEach(id => clearTimeout(id));
    notificationIntervalId.forEach(id => clearInterval(id));
    setNotificationIntervalId([]);
  
    const newTimeoutIds: NodeJS.Timeout[] = [];
  
    const recurringTask = () => {
        const newAffirmation = getAffirmation();
        updateAffirmation(newAffirmation);
        sendNotification(newAffirmation);
    };

    const schedule = (task: () => void, delay: number) => {
        const timeoutId = setTimeout(task, delay);
        newTimeoutIds.push(timeoutId);
    };

    const scheduleRecurring = (task: () => void, interval: number) => {
        const timeoutId = setInterval(task, interval);
        newTimeoutIds.push(timeoutId);
    }
  
    // First notification in 15 seconds with the specific affirmation
    schedule(() => sendNotification(firstAffirmation), 15 * 1000);
  
    if (frequency === 'random') {
        const startTime = 4 * 60 * 60 * 1000; // 4 AM
        const endTime = 23 * 60 * 60 * 1000 + 59 * 60 * 1000; // 11:59 PM
        const timeRange = endTime - startTime;
        const count = Math.floor(Math.random() * 6) + 15; // 15 to 20 notifications

        for (let i = 0; i < count; i++) {
            const randomDelay = Math.random() * timeRange;
            // Ensure first random notification is after the initial 15s one
            if (randomDelay > 15 * 1000) {
                schedule(recurringTask, randomDelay);
            }
        }
    } else if (frequency === 'morning') {
        const scheduleMorning = () => {
            const now = new Date();
            const morning = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 5, 0, 0, 0);
            let delay = morning.getTime() - now.getTime();
            if (delay < 0) { // If it's already past 5 AM today
                morning.setDate(morning.getDate() + 1);
                delay = morning.getTime() - now.getTime();
            }
             // Ensure first random notification is after the initial 15s one
            if(delay > 15 * 1000) {
                const timeoutId = setTimeout(() => {
                    recurringTask();
                    scheduleRecurring(recurringTask, 24 * 60 * 60 * 1000);
                }, delay);
                newTimeoutIds.push(timeoutId);
            }
        };
        scheduleMorning();
    } else {
        let interval = 0;
        if (frequency === 'three') {
            const scheduleThreeHours = () => {
                const now = new Date();
                const scheduleTimes = [5, 8, 11, 14, 17, 20, 23]; // 5am, 8am, 11am, 2pm, 5pm, 8pm, 11pm
                scheduleTimes.forEach(hour => {
                    const scheduleTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, 0, 0, 0);
                    if (scheduleTime.getTime() > now.getTime()) {
                        const delay = scheduleTime.getTime() - now.getTime();
                         // Ensure first random notification is after the initial 15s one
                        if (delay > 15 * 1000) {
                            const timeoutId = setTimeout(() => {
                               recurringTask();
                               const intervalId = setInterval(recurringTask, 24 * 60 * 60 * 1000);
                               newTimeoutIds.push(intervalId);
                            }, delay)
                            newTimeoutIds.push(timeoutId);
                        }
                    }
                });
            }
            scheduleThreeHours();

        } else if (frequency === 'hourly') {
            interval = 60 * 60 * 1000;
        } else if (frequency === 'half') {
            interval = 30 * 60 * 1000;
        }

        if (interval > 0) {
             // Schedule the recurring task to start after the interval, so it doesn't clash with the initial 15s notification
            setTimeout(() => {
                 recurringTask(); // send one immediately after interval
                 scheduleRecurring(recurringTask, interval);
            }, interval);
        }
    }
  
    setNotificationIntervalId(newTimeoutIds);
  };
  
const applyNotificationSchedule = async (affirmation: string) => {
    const permissionGranted = await setupNotifications();
    if (permissionGranted) {
        scheduleNotifications(scheduleType, affirmation);
    }
};


// Handle schedule settings save
const handleSaveSettings = () => {
    applyNotificationSchedule(dailyAffirmation);
};

useEffect(() => {
    const storedAffirmation = localStorage.getItem('dailyAffirmation');
    if (storedAffirmation) {
        setDailyAffirmation(storedAffirmation);
    } else {
        updateAffirmation('I am capable of achieving anything I set my mind to. My potential is limitless.');
    }

    const storedMood = localStorage.getItem('currentMood');
    if (storedMood) {
        setCurrentMood(storedMood);
    }

    const storedTopic = localStorage.getItem('selectedTopic');
    if (storedTopic) {
        setSelectedTopic(storedTopic);
        // If a topic is stored, we clear the mood
        if (storedMood) {
          setCurrentMood('');
        }
    }
    
    const handleStorageChange = (event: StorageEvent) => {
        if (event.key === 'dailyAffirmation' && event.newValue) {
            setDailyAffirmation(event.newValue);
        }
        if (event.key === 'currentMood' && event.newValue) {
            setCurrentMood(event.newValue);
            setSelectedTopic(''); // Clear topic when mood changes
        }
        if (event.key === 'selectedTopic' && event.newValue) {
            setSelectedTopic(event.newValue);
            setCurrentMood(''); // Clear mood when topic changes
        }
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Initial schedule setup on load
    const currentAffirmation = localStorage.getItem('dailyAffirmation');
    if (currentAffirmation) {
        applyNotificationSchedule(currentAffirmation);
    }

    return () => {
        notificationIntervalId.forEach(id => clearTimeout(id));
        notificationIntervalId.forEach(id => clearInterval(id));
        window.removeEventListener('storage', handleStorageChange);
    };
}, []);

useEffect(() => {
    if (dailyAffirmation) { // Ensure dailyAffirmation is set before scheduling
        handleSaveSettings();
    }
}, [scheduleType]);

const getNewAffirmation = async () => {
    let newAffirmation: string;

    if (selectedTopic) {
        const topicData = allTopics.find(t => t.name === selectedTopic);
        if (topicData && topicData.affirmations) {
            newAffirmation = topicData.affirmations[Math.floor(Math.random() * topicData.affirmations.length)];
        } else {
             const result = await generateAffirmation({topic: selectedTopic});
             newAffirmation = result.affirmation;
        }
    } else if (currentMood) {
        const affirmations = moodAffirmations[currentMood as keyof typeof moodAffirmations] || moodAffirmations['Neutral'];
        newAffirmation = affirmations[Math.floor(Math.random() * affirmations.length)];
    } else {
        newAffirmation = "Select a mood or topic to get an affirmation.";
    }

    updateAffirmation(newAffirmation);
};

return (
<div className="relative bg-[#1a2634] min-h-screen pb-16 text-white">
{/* Nav Bar */}
<div className="fixed w-full top-0 z-50 bg-[#1a2634]/80 backdrop-blur-sm border-b border-[#2a3844]">
<div className="flex justify-between items-center px-4 py-3 mt-8">
<div className="flex items-center">
<img
src="https://placehold.co/32x32.png"
alt="I am Life Logo"
className="h-8 w-8 mr-2"
/>
<div className="text-lg font-semibold text-white">I am Life</div>
</div>
<div className="flex items-center space-x-4">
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
{/* Streak Achievement Modal */}
<div id="streak-modal" className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center px-4 hidden pt-[15vh]">
<div className="bg-[#1a2634] rounded-2xl w-full max-w-md overflow-hidden">
<div className="relative p-6 text-center">
{/* Close Button */}
<button
className="absolute top-4 right-4 text-white/60 hover:text-white"
onClick={() => {
const modal = document.getElementById('streak-modal');
if (modal) {
modal.classList.add('hidden');
}
}}
>
<i className="fas fa-times text-xl"></i>
</button>
{/* Trophy Animation */}
<div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#00ffcc]/20 flex items-center justify-center">
<i className="fas fa-trophy text-[#00ffcc] text-4xl"></i>
</div>
{/* Achievement Title */}
<h3 className="text-2xl font-bold text-white mb-2">Magnificent 7!</h3>
<p className="text-white/70 mb-6">You've completed a full week of daily affirmations!</p>
{/* Stats Display */}
<div className="grid grid-cols-3 gap-4 mb-6">
<div className="bg-[#2a3844] p-3 rounded-xl">
<div className="text-[#00ffcc] text-2xl font-bold">7</div>
<div className="text-white/50 text-sm">Days</div>
</div>
<div className="bg-[#2a3844] p-3 rounded-xl">
<div className="text-[#00ffcc] text-2xl font-bold">21</div>
<div className="text-white/50 text-sm">Affirmations</div>
</div>
<div className="bg-[#2a3844] p-3 rounded-xl">
<div className="text-[#00ffcc] text-2xl font-bold">3</div>
<div className="text-white/50 text-sm">Topics</div>
</div>
</div>
{/* Benefits */}
<div className="bg-[#2a3844] rounded-xl p-4 mb-6 text-left">
<h4 className="text-white font-medium mb-3">Benefits Unlocked</h4>
<ul className="space-y-2">
<li className="flex items-center text-white/70 text-sm">
<i className="fas fa-check-circle text-[#00ffcc] mr-2"></i>
Exclusive Sound Healing Track
</li>
<li className="flex items-center text-white/70 text-sm">
<i className="fas fa-check-circle text-[#00ffcc] mr-2"></i>
Special Affirmation Collection
</li>
<li className="flex items-center text-white/70 text-sm">
<i className="fas fa-check-circle text-[#00ffcc] mr-2"></i>
7-Day Streak Badge
</li>
</ul>
</div>
{/* Motivational Message */}
<p className="text-white/60 text-sm mb-6">
Keep going! Your next milestone awaits at 14 days with even more rewards!
</p>
{/* Action Buttons */}
<div className="flex space-x-3">
<button
className="flex-1 py-3 bg-[#2a3844] text-white rounded-xl font-medium hover:bg-[#2a3844]/80 !rounded-button"
onClick={() => {
const modal = document.getElementById('streak-modal');
if (modal) {
modal.classList.add('hidden');
}
}}
>
Maybe Later
</button>
<button
className="flex-1 py-3 bg-[#00ffcc] text-[#1a2634] rounded-xl font-medium hover:bg-[#00ffcc]/80 !rounded-button"
onClick={() => {
const modal = document.getElementById('streak-modal');
if (modal) {
modal.classList.add('hidden');
}
}}
>
Keep Going!
</button>
</div>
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
{/* Comment Dialog */}
<div id="comment-dialog" className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center px-4 hidden pt-[15vh]">
<div className="bg-[#1a2634] rounded-2xl w-full max-w-md overflow-hidden">
<div className="p-4 border-b border-[#2a3844]">
<div className="flex justify-between items-center">
<h3 className="text-xl font-medium text-white">Comment</h3>
<button
id="close-comment-dialog"
className="text-white/60 hover:text-white"
onClick={() => {
const modal = document.getElementById('comment-dialog');
if (modal) {
modal.classList.add('hidden');
}
}}
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
</div>
<div className="p-4">
{/* Original Affirmation */}
<div className="bg-[#2a3844] rounded-xl p-4 mb-4">
<p className="text-white/70 text-sm italic">"{dailyAffirmation}"</p>
</div>
{/* Comment Content */}
<div className="flex gap-3 mb-6">
<div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
<span className="text-purple-500 font-medium">S</span>
</div>
<div className="flex-1">
<div className="flex items-center gap-2 mb-1">
<h4 className="text-white font-medium">Sarah Williams</h4>
<span className="text-white/40 text-sm">•</span>
<span className="text-white/40 text-sm">Yesterday at 2:34 PM</span>
</div>
<p className="text-white/80 text-sm mb-3">
This is such a powerful affirmation! I've been using similar ones in my morning routine and they've really helped shift my mindset. Keep going! 🌟
</p>
<div className="flex items-center gap-4">
<button className="text-white/60 hover:text-[#00ffcc] text-sm flex items-center gap-1">
<i className="fas fa-heart"></i>
<span>12 Likes</span>
</button>
<button
onClick={() => {
const textarea = document.getElementById('reply-textarea');
if (textarea) {
textarea.focus();
}
}}
className="text-white/60 hover:text-[#00ffcc] text-sm flex items-center gap-1">
<i className="fas fa-reply"></i>
<span>Reply</span>
</button>
</div>
</div>
</div>
{/* Reply Input */}
<div id="comments-container">
<div className="flex gap-3 mb-6">
<div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
<span className="text-purple-500 font-medium">S</span>
</div>
<div className="flex-1">
<div className="flex items-center gap-2 mb-1">
<h4 className="text-white font-medium">Sarah Williams</h4>
<span className="text-white/40 text-sm">•</span>
<span className="text-white/40 text-sm">Yesterday at 2:34 PM</span>
</div>
<p className="text-white/80 text-sm mb-3">
This is such a powerful affirmation! I've been using similar ones in my morning routine and they've really helped shift my mindset. Keep going! 🌟
</p>
<div className="flex items-center gap-4">
<button className="text-white/60 hover:text-[#00ffcc] text-sm flex items-center gap-1">
<i className="fas fa-heart"></i>
<span>12 Likes</span>
</button>
<button
onClick={() => {
const textarea = document.getElementById('reply-textarea');
if (textarea) {
textarea.focus();
}
}}
className="text-white/60 hover:text-[#00ffcc] text-sm flex items-center gap-1">
<i className="fas fa-reply"></i>
<span>Reply</span>
</button>
</div>
</div>
</div>
<div className="flex gap-3">
<div className="w-10 h-10 rounded-full bg-[#00ffcc]/20 flex items-center justify-center flex-shrink-0">
<span className="text-[#00ffcc] font-medium">Y</span>
</div>
<div className="flex-1">
<div className="relative">
<textarea
id="reply-textarea"
placeholder="Write a reply..."
className="w-full bg-[#2a3844] text-white placeholder-white/50 rounded-xl py-3 px-4 pr-10 border-none focus:ring-2 focus:ring-[#00ffcc] resize-none"
rows={2}
></textarea>
<button
id="reply-submit-btn"
onClick={async () => {
const textarea = document.getElementById('reply-textarea') as HTMLTextAreaElement;
const replyContent = textarea?.value?.trim();
if (!replyContent) {
return;
}
const submitBtn = document.getElementById('reply-submit-btn');
if (submitBtn) {
submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
(submitBtn as HTMLButtonElement).disabled = true;
}
// Simulate API call delay
await new Promise(resolve => setTimeout(resolve, 1000));
const commentsContainer = document.getElementById('comments-container');
if (commentsContainer) {
const newReply = document.createElement('div');
newReply.className = 'flex gap-3 mb-6 opacity-0 transform translate-y-4 transition-all duration-300';
const now = new Date();
const timeString = now.toLocaleTimeString('en-US', {
hour: 'numeric',
minute: 'numeric',
hour12: true
});
newReply.innerHTML = `
<div class="w-10 h-10 rounded-full bg-[#00ffcc]/20 flex items-center justify-center flex-shrink-0">
<span class="text-[#00ffcc] font-medium">Y</span>
</div>
<div class="flex-1">
<div class="flex items-center gap-2 mb-1">
<h4 class="text-white font-medium">You</h4>
<span class="text-white/40 text-sm">•</span>
<span class="text-white/40 text-sm">Just now</span>
</div>
<p class="text-white/80 text-sm mb-3">${replyContent}</p>
<div class="flex items-center gap-4">
<button class="text-white/60 hover:text-[#00ffcc] text-sm flex items-center gap-1">
<i class="fas fa-heart"></i>
<span>Like</span>
</button>
</div>
</div>
`;
// Insert the new reply before the reply input area
const replyInput = commentsContainer.lastElementChild;
if (replyInput) {
commentsContainer.insertBefore(newReply, replyInput);
// Trigger animation after a brief delay
setTimeout(() => {
newReply.classList.remove('opacity-0', 'translate-y-4');
}, 50);
}
// Show success message
const messageElement = document.createElement('div');
messageElement.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-[#00ffcc] text-[#1a2634] px-6 py-3 rounded-xl font-medium z-50 opacity-0 transition-opacity duration-300';
messageElement.textContent = 'Reply posted successfully!';
document.body.appendChild(messageElement);
setTimeout(() => messageElement.classList.add('opacity-100'), 100);
setTimeout(() => {
messageElement.classList.remove('opacity-100');
setTimeout(() => document.body.removeChild(messageElement), 300);
}, 2000);
}
if (textarea) {
textarea.value = '';
}
if (submitBtn) {
submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
(submitBtn as HTMLButtonElement).disabled = false;
}
}}
className="absolute right-3 top-1/2 -translate-y-1/2 text-[#00ffcc] opacity-80 hover:opacity-100 disabled:opacity-50"
>
<i className="fas fa-paper-plane"></i>
</button>
</div>
</div>
</div>
</div>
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
{/* Mindfulness Badge Achievement Modal */}
<div id="mindfulness-badge-modal" className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center px-4 hidden pt-[15vh]">
<div className="bg-[#1a2634] rounded-2xl w-full max-w-md overflow-hidden">
<div className="relative p-6 text-center">
{/* Close Button */}
<button
className="absolute top-4 right-4 text-white/60 hover:text-white"
onClick={() => {
const modal = document.getElementById('mindfulness-badge-modal');
if (modal) {
modal.classList.add('hidden');
}
}}
>
<i className="fas fa-times text-xl"></i>
</button>
{/* Badge Animation */}
<div className="w-24 h-24 mx-auto mb-6 rounded-full bg-blue-500/20 flex items-center justify-center">
<i className="fas fa-medal text-blue-500 text-4xl animate-bounce"></i>
</div>
{/* Achievement Title */}
<h3 className="text-2xl font-bold text-white mb-2">Mindfulness Master</h3>
<p className="text-white/70 mb-6">You've achieved mastery in mindful meditation!</p>
{/* Achievement Stats */}
<div className="grid grid-cols-3 gap-4 mb-6">
<div className="bg-[#2a3844] p-3 rounded-xl">
<div className="text-blue-500 text-2xl font-bold">30</div>
<div className="text-white/50 text-sm">Sessions</div>
</div>
<div className="bg-[#2a3844] p-3 rounded-xl">
<div className="text-blue-500 text-2xl font-bold">450</div>
<div className="text-white/50 text-sm">Minutes</div>
</div>
<div className="bg-[#2a3844] p-3 rounded-xl">
<div className="text-blue-500 text-2xl font-bold">15</div>
<div className="text-white/50 text-sm">Days</div>
</div>
</div>
{/* Achievement Criteria */}
<div className="bg-[#2a3844] rounded-xl p-4 mb-6 text-left">
<h4 className="text-white font-medium mb-3">Achievement Criteria Met</h4>
<ul className="space-y-2">
<li className="flex items-center text-white/70 text-sm">
<i className="fas fa-check-circle text-blue-500 mr-2"></i>
Completed 30 mindfulness sessions
</li>
<li className="flex items-center text-white/70 text-sm">
<i className="fas fa-check-circle text-blue-500 mr-2"></i>
Maintained 15-day practice streak
</li>
<li className="flex items-center text-white/70 text-sm">
<i className="fas fa-check-circle text-blue-500 mr-2"></i>
Explored 5 different meditation techniques
</li>
</ul>
</div>
{/* Benefits Unlocked */}
<div className="bg-[#2a3844] rounded-xl p-4 mb-6 text-left">
<h4 className="text-white font-medium mb-3">Benefits Unlocked</h4>
<ul className="space-y-2">
<li className="flex items-center text-white/70 text-sm">
<i className="fas fa-gift text-blue-500 mr-2"></i>
Access to advanced meditation tracks
</li>
<li className="flex items-center text-white/70 text-sm">
<i className="fas fa-gift text-blue-500 mr-2"></i>
Exclusive mindfulness workshop invitation
</li>
<li className="flex items-center text-white/70 text-sm">
<i className="fas fa-gift text-blue-500 mr-2"></i>
Special profile badge and recognition
</li>
</ul>
</div>
{/* Next Steps */}
<p className="text-white/60 text-sm mb-6">
Ready for your next challenge? Aim for the "Zen Master" badge by completing 50 sessions and maintaining a 30-day streak!
</p>
{/* Action Buttons */}
<div className="flex space-x-3">
<button
className="flex-1 py-3 bg-[#2a3844] text-white rounded-xl font-medium hover:bg-[#2a3844]/80 !rounded-button"
onClick={() => {
const modal = document.getElementById('mindfulness-badge-modal');
if (modal) {
modal.classList.add('hidden');
}
setShowShareDialog(true);
}}
>
Share Achievement
</button>
<button
className="flex-1 py-3 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 !rounded-button"
onClick={() => {
const modal = document.getElementById('mindfulness-badge-modal');
if (modal) {
modal.classList.add('hidden');
}
}}
>
Continue Practice
</button>
</div>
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
</div>
{/* Main Content */}
{showMirrorWorkSession ? (
<div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center">
<div className="w-full h-full max-w-md p-6 relative">
{/* Close Button */}
<button
onClick={() => {
if (window.confirm('Are you sure you want to end your mirror work session?')) {
setShowMirrorWorkSession(false);
endSession();
}
}}
className="absolute top-4 right-4 text-white/60 hover:text-white"
>
<i className="fas fa-times text-xl"></i>
</button>
{/* Session Header */}
<div className="mb-8 text-center">
<h2 className="text-2xl font-bold text-white mb-2" id="session-title">
{mirrorWorkSteps[currentStep].title}
</h2>
<p className="text-white/70" id="session-subtitle">
{mirrorWorkSteps[currentStep].subtitle}
</p>
<div className="mt-4 text-[#00ffcc] font-mono text-xl" id="session-timer">
{formatTime(sessionTime)}
</div>
</div>
{/* Progress Bar */}
<div className="mb-8">
<div className="h-1 bg-white/20 rounded-full overflow-hidden">
<div
className="h-full bg-[#00ffcc]"
style={{width: `${(currentStep / (mirrorWorkSteps.length - 1)) * 100}%`}}
></div>
</div>
<div className="flex justify-between mt-2 text-sm text-white/60">
<span>Step {currentStep + 1}</span>
<span>{mirrorWorkSteps.length} Steps</span>
</div>
</div>
{/* Step Content */}
<div id="step-content" className="mb-8">
<div className="bg-[#2a3844] rounded-xl p-4 mb-4">
<div className="flex items-center gap-3 mb-3">
<div className="w-10 h-10 rounded-full bg-[#00ffcc]/20 flex items-center justify-center">
<i className={`fas ${mirrorWorkSteps[currentStep].icon} text-[#00ffcc]`}></i>
</div>
<h3 className="text-white font-medium">{mirrorWorkSteps[currentStep].title}</h3>
</div>
<ul className="space-y-3 text-white/70 text-sm">
{mirrorWorkSteps[currentStep].instructions.map((instruction, index) => (
<li key={index} className="flex items-start gap-2">
<i className="fas fa-check-circle text-[#00ffcc] mt-1"></i>
<span>{instruction}</span>
</li>
))}
</ul>
</div>
</div>
{/* Navigation Buttons */}
<div className="flex space-x-4">
<button
id="prev-step-btn"
onClick={() => navigateStep('prev')}
className={`flex-1 py-3 bg-[#2a3844] text-white rounded-xl font-medium hover:bg-[#2a3844]/80 !rounded-button ${
currentStep === 0 ? 'invisible' : ''
}`}
>
Previous
</button>
<button
id="next-step-btn"
onClick={() => {
if (currentStep === mirrorWorkSteps.length - 1) {
setShowMirrorWorkSession(false);
endSession();
} else {
navigateStep('next');
}
}}
className="flex-1 py-3 bg-[#00ffcc] text-[#1a2634] rounded-xl font-medium hover:bg-[#00ffcc]/80 !rounded-button"
>
{currentStep === mirrorWorkSteps.length - 1 ? 'Complete' : 'Next'}
</button>
</div>
</div>
</div>
) : (
<div className="pt-24 pb-16 px-4">
{/* Date Display */}
<div className="mt-4 mb-2">
<p className="text-sm text-white">{formattedDate}</p>
</div>
{/* Daily Affirmation Card */}
<div className="bg-[#2a3844] rounded-xl shadow-sm overflow-hidden mb-6">
<div className="relative h-48 overflow-hidden">
<img
src="https://placehold.co/375x192.png"
alt="Daily inspiration"
className="w-full h-full object-cover object-top"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
<h3 className="text-white font-medium text-lg">Daily Affirmation</h3>
</div>
</div>
<div className="p-4">
<p className="text-white text-lg font-medium italic">"{dailyAffirmation}"</p>
<div className="flex justify-between items-center mt-4">
<button
onClick={getNewAffirmation}
className="text-white text-sm font-medium flex items-center cursor-pointer hover:text-[#00ffcc]"
>
<i className="fas fa-sync-alt mr-1"></i> New Affirmation
</button>
<div className="flex space-x-3">
<button
id="bookmark-button"
onClick={() => {
setIsBookmarked(!isBookmarked);
const messageElement = document.createElement('div');
messageElement.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-[#00ffcc] text-[#1a2634] px-6 py-3 rounded-xl font-medium z-50 opacity-0 transition-opacity duration-300';
messageElement.textContent = isBookmarked ? 'Bookmark removed' : 'Affirmation bookmarked';
document.body.appendChild(messageElement);
setTimeout(() => messageElement.classList.add('opacity-100'), 100);
setTimeout(() => {
messageElement.classList.remove('opacity-100');
setTimeout(() => document.body.removeChild(messageElement), 300);
}, 2000);
}}
className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer !rounded-button ${
isBookmarked
? 'bg-[#00ffcc] text-[#1a2634] hover:bg-[#00ffcc]/80'
: 'bg-[#1a2634] text-white hover:bg-[#2a3844]'
}`}
>
<i className="fas fa-bookmark"></i>
</button>
<button
id="share-button"
onClick={() => setShowShareDialog(true)}
className="w-8 h-8 rounded-full bg-[#1a2634] flex items-center justify-center text-white cursor-pointer hover:bg-[#2a3844] !rounded-button"
>
<i className="fas fa-share-alt"></i>
</button>
</div>
</div>
</div>
</div>
{/* Mode Switcher */}
<div className="bg-[#2a3844] p-1 rounded-lg flex mb-6">
<button
onClick={() => setActiveTab('auto')}
className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${
activeTab === 'auto'
? 'bg-[#4F46E5] text-white font-medium shadow-sm'
: 'text-white hover:bg-[#1a2634]/50'
}`}
>
Auto Affirm
</button>
<button
onClick={() => setActiveTab('deep')}
className={`flex-1 py-2 text-center rounded-lg cursor-pointer !rounded-button ${
activeTab === 'deep'
? 'bg-[#4F46E5] text-white font-medium shadow-sm'
: 'text-white hover:bg-[#1a2634]/50'
}`}
>
Deep Affirm
</button>
</div>
{/* Content based on active tab */}
{activeTab === 'auto' ? (
<>
{/* Active Notification Theme */}
<div className="bg-[#2a3844] rounded-xl p-4 shadow-sm mb-6">
<div className="flex items-center justify-between mb-3">
<h3 className="text-white font-medium">Active Notification Theme</h3>
<span className="text-[#00ffcc] text-sm px-2 py-0.5 rounded-full bg-[#00ffcc]/10">Active</span>
</div>
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-full bg-[#00ffcc]/20 flex items-center justify-center">
{selectedTopic ? (
<i className={`fas ${topics.find(t => t.name === selectedTopic)?.icon || 'fa-star'} text-[#00ffcc] text-xl`}></i>
) : (
<span className="text-2xl">{moods.find(m => m.name === currentMood)?.emoji}</span>
)}
</div>
<div className="flex-1">
<div className="flex items-center gap-2">
<h4 className="text-white font-medium">
{selectedTopic || currentMood}
</h4>
{selectedTopic && (
<span className="text-xs text-white/40">•</span>
)}
{selectedTopic && (
<span className="text-xs text-white/40">Focus</span>
)}
</div>
<p className="text-white/60 text-sm">
{selectedTopic ? 'Receiving focus-based affirmations' : 'Receiving mood-based affirmations'}
</p>
</div>
</div>
</div>
{/* Topics Grid */}
<h3 className="text-white/90 font-medium mb-3">Choose Your Focus</h3>
<div className="grid grid-cols-4 gap-3 mb-6">
{[...topics, {
name: 'More',
icon: 'fa-ellipsis-h',
prompt: 'A minimalist plus icon with subtle glow, clean design icon, subject fills 80 percent of frame, isolated on white background, centered composition, soft lighting, subtle shadows, modern style'
}].map((topic) => (
<button
key={topic.name}
onClick={() => {
if (topic.name === 'More') {
setShowMoreTopics(prev => !prev);
} else {
handleTopicSelect(topic.name);
}
}}
className="flex flex-col items-center cursor-pointer !rounded-button"
>
<div className={`w-14 h-14 rounded-full mb-1 flex items-center justify-center ${
selectedTopic === topic.name
? 'bg-[#00ffcc] text-[#1a2634] border-2 border-[#00ffcc]/30'
: 'bg-[#2a3844] text-white/70 hover:bg-[#2a3844]/80'
}`}>
<i className={`fas ${topic.icon} text-lg`}></i>
</div>
<p className="text-xs text-white whitespace-nowrap overflow-hidden text-overflow-ellipsis">{topic.name}</p>
</button>
))}
</div>
{showMoreTopics && (
<div className="grid grid-cols-4 gap-3 mb-6">
{allTopics.filter(t => !topics.map(t2 => t2.name).includes(t.name)).map((topic) => (
<button
key={topic.name}
onClick={() => handleTopicSelect(topic.name)}
className="flex flex-col items-center cursor-pointer !rounded-button"
>
<div className={`w-14 h-14 rounded-full mb-1 flex items-center justify-center ${
selectedTopic === topic.name
? 'bg-[#00ffcc] text-[#1a2634] border-2 border-[#00ffcc]/30'
: 'bg-[#2a3844] text-white/70 hover:bg-[#2a3844]/80'
}`}>
<i className={`fas ${topic.icon} text-lg`}></i>
</div>
<p className="text-xs text-white whitespace-nowrap overflow-hidden text-overflow-ellipsis">{topic.name}</p>
</button>
))}
</div>
)}
{/* Schedule Settings */}
<div className="bg-[#2a3844] rounded-xl p-4 shadow-sm mb-6">
<h3 className="text-white font-medium mb-3">Schedule Settings</h3>
<div className="mb-4">
<label className="block text-sm text-white font-bold mb-1">Frequency</label>
<div className="relative">
<select
className="w-full bg-[#1a2634] border-none rounded-lg py-2 px-3 appearance-none text-white focus:outline-none focus:ring-2 focus:ring-[#00ffcc]"
onChange={(e) => setScheduleType(e.target.value)}
value={scheduleType}
>
<option value="random">Randomly (Recommended)</option>
<option value="morning">Every Morning (5:00 AM)</option>
<option value="three">Every 3 Hours (5 AM, 8 AM, 11 AM, etc.)</option>
<option value="hourly">Hourly</option>
<option value="half">Every 30 Minutes</option>
</select>
<div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
<i className="fas fa-chevron-down text-white"></i>
</div>
</div>
</div>
<div className="mb-4">
<label className="block text-sm text-white font-bold mb-1">Delivery Method</label>
<div className="flex space-x-3">
<div className="flex items-center">
<div 
onClick={() => setDeliveryMethod('push')}
className={`w-5 h-5 rounded-full flex items-center justify-center cursor-pointer ${
deliveryMethod === 'push' ? 'bg-[#00ffcc] text-[#1a2634]' : 'bg-[#2a3844] text-white/60'
}`}
>
<i className="fas fa-check text-xs"></i>
</div>
<label htmlFor="push" className="ml-2 text-sm text-white font-bold cursor-pointer">Push</label>
</div>
</div>
</div>
<button
id="save-settings-btn"
onClick={handleSaveSettings}
className="w-full bg-purple-700 text-white py-2 rounded-lg font-medium cursor-pointer hover:bg-purple-800 !rounded-button"
>
Save Settings
</button>
</div>
{/* Numerology Prediction Card */}
<div className="bg-[#2a3844] rounded-xl overflow-hidden shadow-sm mb-6">
<div className="relative h-40">
<img
src="https://placehold.co/375x160.png"
alt="Numerology"
className="w-full h-full object-cover"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
<h3 className="text-white font-medium text-lg">Daily Numerology</h3>
</div>
</div>
<div className="p-4">
<div className="flex items-center justify-between mb-4">
<div>
<h4 className="text-white font-medium">Aditya Sharma</h4>
<p className="text-white/60 text-sm">{formattedDate}</p>
</div>
<div className="flex items-center gap-2">
<div className="flex flex-col items-center">
<span className="text-xs text-white/60">Life Path</span>
<div className="w-10 h-10 rounded-full bg-[#00ffcc]/20 flex items-center justify-center">
<span className="text-[#00ffcc] text-lg font-bold">7</span>
</div>
</div>
<div className="flex flex-col items-center">
<span className="text-xs text-white/60">Destiny</span>
<div className="w-10 h-10 rounded-full bg-[#00ffcc]/20 flex items-center justify-center">
<span className="text-[#00ffcc] text-lg font-bold">4</span>
</div>
</div>
</div>
</div>
<div className="space-y-3">
<div className="bg-[#1a2634] rounded-lg p-3">
<div className="flex items-center gap-2 mb-1">
<i className="fas fa-dice text-[#00ffcc]"></i>
<h5 className="text-white font-medium">Lucky Numbers</h5>
</div>
<p className="text-white/70 text-sm">Today's lucky numbers are 3, 7, and 9. Use these numbers for important decisions or activities.</p>
</div>
<div className="bg-[#1a2634] rounded-lg p-3">
<div className="flex items-center gap-2 mb-1">
<i className="fas fa-palette text-[#00ffcc]"></i>
<h5 className="text-white font-medium">Lucky Colors</h5>
</div>
<p className="text-white/70 text-sm">Wear or surround yourself with Purple and Gold today for enhanced positive energy and success.</p>
</div>
<div className="bg-[#1a2634] rounded-lg p-3">
<div className="flex items-center gap-2 mb-1">
<i className="fas fa-calendar-check text-[#00ffcc]"></i>
<h5 className="text-white font-medium">Favorable Activities</h5>
</div>
<p className="text-white/70 text-sm">Perfect day for creative work, important meetings, and starting new projects. Avoid major financial decisions.</p>
</div>
<div className="bg-[#1a2634] rounded-lg p-3">
<div className="flex items-center gap-2 mb-1">
<i className="fas fa-clock text-[#00ffcc]"></i>
<h5 className="text-white font-medium">Auspicious Timing</h5>
</div>
<p className="text-white/70 text-sm">Most favorable hours: 10 AM - 12 PM and 3 PM - 5 PM. Plan important tasks during these times.</p>
</div>
</div>
<button
onClick={() => {
const numerologyModal = document.createElement('div');
numerologyModal.className = 'fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4';
numerologyModal.innerHTML = `
<div class="bg-[#1a2634] rounded-2xl w-full max-w-md max-h-[90vh] overflow-hidden">
<div class="p-4 border-b border-[#2a3844] flex justify-between items-center">
<h3 class="text-xl font-medium text-white">Your Numerology Report</h3>
<button id="close-numerology-modal" class="text-white/60 hover:text-white">
<i class="fas fa-times text-xl"></i>
</button>
</div>
<div class="p-4 overflow-y-auto max-h-[70vh]">
<!-- Birth Date Analysis -->
<div class="bg-[#2a3844] rounded-xl p-4 mb-6">
<div class="flex items-center gap-3 mb-4">
<div class="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
<i class="fas fa-calendar-alt text-purple-500"></i>
</div>
<div>
<h4 class="text-white font-medium">Birth Date Analysis</h4>
<p class="text-white/60 text-sm">June 2, 2025</p>
</div>
</div>
<div class="space-y-3">
<div class="flex items-center justify-between">
<span class="text-white/70">Life Path Number</span>
<span class="text-purple-400 font-medium">7</span>
</div>
<div class="flex items-center justify-between">
<span class="text-white/70">Expression Number</span>
<span class="text-purple-400 font-medium">4</span>
</div>
<div class="flex items-center justify-between">
<span class="text-white/70">Soul Urge Number</span>
<span class="text-purple-400 font-medium">9</span>
</div>
<div class="flex items-center justify-between">
<span class="text-white/70">Personality Number</span>
<span class="text-purple-400 font-medium">5</span>
</div>
</div>
</div>
<!-- Life Path Number -->
<div class="bg-[#2a3844] rounded-xl p-4 mb-6">
<h4 class="text-white font-medium mb-3">Life Path Number 7</h4>
<p class="text-white/70 text-sm mb-4">
As a Life Path 7, you are the seeker of truth and wisdom. Your analytical mind and spiritual inclination make you an excellent researcher and philosopher.
</p>
<div class="space-y-2">
<div class="bg-[#1a2634] rounded-lg p-3">
<h5 class="text-purple-400 text-sm font-medium mb-2">Strengths</h5>
<ul class="text-white/70 text-sm space-y-1">
<li>• Deep analytical thinking</li>
<li>• Strong intuition</li>
<li>• Spiritual awareness</li>
<li>• Technical expertise</li>
</ul>
</div>
<div class="bg-[#1a2634] rounded-lg p-3">
<h5 class="text-purple-400 text-sm font-medium mb-2">Challenges</h5>
<ul class="text-white/70 text-sm space-y-1">
<li>• Can be too perfectionist</li>
<li>• May appear distant</li>
<li>• Difficulty trusting others</li>
</ul>
</div>
</div>
</div>
<!-- Expression Number -->
<div class="bg-[#2a3844] rounded-xl p-4 mb-6">
<h4 class="text-white font-medium mb-3">Expression Number 4</h4>
<p class="text-white/70 text-sm mb-4">
Your Expression Number 4 reveals your natural abilities in organization and building solid foundations. You are practical, reliable, and have a strong work ethic.
</p>
<div class="space-y-2">
<div class="bg-[#1a2634] rounded-lg p-3">
<h5 class="text-purple-400 text-sm font-medium mb-2">Career Paths</h5>
<ul class="text-white/70 text-sm space-y-1">
<li>• Project Management</li>
<li>• Engineering</li>
<li>• Architecture</li>
<li>• Financial Planning</li>
</ul>
</div>
</div>
</div>
<!-- Soul Urge Number -->
<div class="bg-[#2a3844] rounded-xl p-4 mb-6">
<h4 class="text-white font-medium mb-3">Soul Urge Number 9</h4>
<p class="text-white/70 text-sm mb-4">
With Soul Urge Number 9, you have a deep desire to serve humanity. You are compassionate, selfless, and naturally drawn to humanitarian causes.
</p>
<div class="bg-[#1a2634] rounded-lg p-3">
<h5 class="text-purple-400 text-sm font-medium mb-2">Inner Desires</h5>
<ul class="text-white/70 text-sm space-y-1">
<li>• Making a difference in the world</li>
<li>• Helping others grow</li>
<li>• Creative expression</li>
<li>• Universal love and acceptance</li>
</ul>
</div>
</div>
<!-- Personality Number -->
<div class="bg-[#2a3844] rounded-xl p-4 mb-6">
<h4 class="text-white font-medium mb-3">Personality Number 5</h4>
<p class="text-white/70 text-sm mb-4">
Your Personality Number 5 shows that you appear adventurous and adaptable to others. You have a magnetic personality that attracts diverse experiences and people.
</p>
<div class="space-y-2">
<div class="bg-[#1a2634] rounded-lg p-3">
<h5 class="text-purple-400 text-sm font-medium mb-2">Social Traits</h5>
<ul class="text-white/70 text-sm space-y-1">
<li>• Versatile communicator</li>
<li>• Natural networker</li>
<li>• Freedom-loving</li>
<li>• Progressive thinker</li>
</ul>
</div>
</div>
</div>
<!-- Recommendations -->
<div class="bg-[#2a3844] rounded-xl p-4">
<h4 class="text-white font-medium mb-3">Personal Recommendations</h4>
<div class="space-y-3">
<div class="bg-[#1a2634] rounded-lg p-3">
<h5 class="text-purple-400 text-sm font-medium mb-2">Focus Areas</h5>
<ul class="text-white/70 text-sm space-y-1">
<li>• Balance analytical thinking with intuition</li>
<li>• Develop trust in close relationships</li>
<li>• Channel humanitarian desires into practical action</li>
<li>• Embrace change while maintaining stability</li>
</ul>
</div>
<div class="bg-[#1a2634] rounded-lg p-3">
<h5 class="text-purple-400 text-sm font-medium mb-2">Lucky Elements</h5>
<div class="grid grid-cols-2 gap-3">
<div>
<p class="text-white/40 text-xs mb-1">Colors</p>
<p class="text-white/70 text-sm">Purple, Blue</p>
</div>
<div>
<p class="text-white/40 text-xs mb-1">Numbers</p>
<p class="text-white/70 text-sm">7, 4, 9</p>
</div>
<div>
<p class="text-white/40 text-xs mb-1">Days</p>
<p class="text-white/70 text-sm">Monday, Thursday</p>
</div>
<div>
<p class="text-white/40 text-xs mb-1">Stones</p>
<p class="text-white/70 text-sm">Amethyst, Sapphire</p>
</div>
</div>
</div>
<!-- Note about results -->
<div class="bg-[#1a2634] rounded-lg p-3 border border-[#3a4854]/30">
<div class="flex items-start gap-2">
<i class="fas fa-info-circle text-purple-400 mt-1"></i>
<div class="space-y-2">
<p class="text-white/70 text-xs">
The numerological insights provided are based on traditional calculations and modern interpretations. Results may vary depending on the accuracy and completeness of your provided details.
</p>
<p class="text-white/50 text-xs">
From our end: While we strive to provide accurate readings, these interpretations should be used as guidance rather than definitive predictions. Your personal journey and free will play significant roles in shaping your path.
</p>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
`;
document.body.appendChild(numerologyModal);
// Close modal handler
const closeBtn = numerologyModal.querySelector('#close-numerology-modal');
if (closeBtn) {
closeBtn.addEventListener('click', () => {
document.body.removeChild(numerologyModal);
});
}
// Close on outside click
numerologyModal.addEventListener('click', (e) => {
if (e.target === numerologyModal) {
document.body.removeChild(numerologyModal);
}
});
}}
className="w-full mt-4 bg-purple-700 text-white py-2 rounded-lg font-medium hover:bg-purple-800 !rounded-button no-underline inline-block text-center"
>
Get Detailed Analysis
</button>
</div>
</div>
</>
) : (
<>
{/* Categories */}
<div className="space-y-6">
{/* Custom Flows */}
<div className="grid grid-cols-2 gap-4">
{/* Health Card */}
<div className="bg-[#2a3844] rounded-xl overflow-hidden">
<div className="relative h-40">
<img
src="https://placehold.co/300x160.png"
alt="Health Flow"
className="w-full h-full object-cover"
data-ai-hint="healing energy"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end">
<div className="flex items-center gap-2 mb-2">
<i className="fas fa-crown text-amber-300 text-sm"></i>
<span className="text-white/90 text-sm">I Am Infinite • ₹249/mo</span>
</div>
<h3 className="text-white text-xl font-medium mb-1">Health</h3>
<p className="text-white/80 text-sm">Enhance your physical wellbeing</p>
</div>
</div>
<div className="p-4">
<button className="w-full py-3 bg-[#00ffcc] text-[#1a2634] rounded-xl font-medium hover:bg-[#00ffcc]/80 !rounded-button">
Health Affirmation
</button>
</div>
</div>
{/* Wealth Card */}
<div className="bg-[#2a3844] rounded-xl overflow-hidden">
<div className="relative h-40">
<img
src="https://placehold.co/300x160.png"
alt="Wealth Flow"
className="w-full h-full object-cover"
data-ai-hint="golden coins"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end">
<div className="flex items-center gap-2 mb-2">
<i className="fas fa-crown text-amber-300 text-sm"></i>
<span className="text-white/90 text-sm">I Am Empowered • ₹199/mo</span>
</div>
<h3 className="text-white text-xl font-medium mb-1">Wealth</h3>
<p className="text-white/80 text-sm">Manifest abundance and prosperity</p>
</div>
</div>
<div className="p-4">
<button className="w-full py-3 bg-[#00ffcc] text-[#1a2634] rounded-xl font-medium hover:bg-[#00ffcc]/80 !rounded-button">
Wealth Affirmation
</button>
</div>
</div>
{/* Breathing Card */}
<div className="bg-[#2a3844] rounded-xl overflow-hidden">
<div className="relative h-40">
<img
src="https://placehold.co/300x160.png"
alt="Breathing Flow"
className="w-full h-full object-cover"
data-ai-hint="breathing visualization"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end">
<div className="flex items-center gap-2 mb-2">
<i className="fas fa-star text-amber-300 text-sm"></i>
<span className="text-white/90 text-sm">I Am Free</span>
</div>
<h3 className="text-white text-xl font-medium mb-1">Breathing</h3>
<p className="text-white/80 text-sm">Master mindful breathing techniques</p>
</div>
</div>
<div className="p-4">
<button className="w-full py-3 bg-[#00ffcc] text-[#1a2634] rounded-xl font-medium hover:bg-[#00ffcc]/80 !rounded-button">
Start Exercise
</button>
</div>
</div>
{/* Night Sound Card */}
<div className="bg-[#2a3844] rounded-xl overflow-hidden">
<div className="relative h-40">
<img
src="https://placehold.co/300x160.png"
alt="Night Sound Flow"
className="w-full h-full object-cover"
data-ai-hint="night sky"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end">
<div className="flex items-center gap-2 mb-2">
<i className="fas fa-crown text-amber-300 text-sm"></i>
<span className="text-white/90 text-sm">I Am Empowered • ₹199/mo</span>
</div>
<h3 className="text-white text-xl font-medium mb-1">Night Sound</h3>
<p className="text-white/80 text-sm">Peaceful night ambience</p>
</div>
</div>
<div className="p-4">
<button className="w-full py-3 bg-[#00ffcc] text-[#1a2634] rounded-xl font-medium hover:bg-[#00ffcc]/80 !rounded-button">
Browse Tracks
</button>
</div>
</div>
{/* Mirror Work Card */}
<div className="bg-[#2a3844] rounded-xl overflow-hidden">
<div className="relative h-40">
<img
src="https://placehold.co/300x160.png"
alt="Mirror Work Flow"
className="w-full h-full object-cover"
data-ai-hint="mirror reflection"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end">
<div className="flex items-center gap-2 mb-2">
<i className="fas fa-crown text-amber-300 text-sm"></i>
<span className="text-white/90 text-sm">I Am Empowered • ₹199/mo</span>
</div>
<h3 className="text-white text-xl font-medium mb-1">Mirror Work</h3>
<p className="text-white/80 text-sm">Build self-love and confidence</p>
</div>
</div>
<div className="p-4">
<button className="w-full py-3 bg-[#00ffcc] text-[#1a2634] rounded-xl font-medium hover:bg-[#00ffcc]/80 !rounded-button">
Start Exercise
</button>
</div>
</div>
{/* Sound Healing Card */}
<div className="bg-[#2a3844] rounded-xl overflow-hidden">
<div className="relative h-40">
<img
src="https://placehold.co/300x160.png"
alt="Sound Healing Flow"
className="w-full h-full object-cover"
data-ai-hint="sound waves"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end">
<div className="flex items-center gap-2 mb-2">
<i className="fas fa-crown text-amber-300 text-sm"></i>
<span className="text-white/90 text-sm">I Am Empowered • ₹199/mo</span>
</div>
<h3 className="text-white text-xl font-medium mb-1">Sound Healing</h3>
<p className="text-white/80 text-sm">Heal through vibrational therapy</p>
</div>
</div>
<div className="p-4">
<button className="w-full py-3 bg-[#00ffcc] text-[#1a2634] rounded-xl font-medium hover:bg-[#00ffcc]/80 !rounded-button">
Browse Tracks
</button>
</div>
</div>
{/* Chakra Meditation Card */}
<div className="bg-[#2a3844] rounded-xl overflow-hidden">
<div className="relative h-40">
<img
src="https://placehold.co/300x160.png"
alt="Chakra Meditation"
className="w-full h-full object-cover"
data-ai-hint="chakra meditation"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end">
<div className="flex items-center gap-2 mb-2">
<i className="fas fa-crown text-amber-300 text-sm"></i>
<span className="text-white/90 text-sm">I Am Empowered • ₹199/mo</span>
</div>
<h3 className="text-white text-xl font-medium mb-1">Chakra Meditation</h3>
<p className="text-white/80 text-sm">Balance your energy centers</p>
</div>
</div>
<div className="p-4">
<button className="w-full py-3 bg-[#00ffcc] text-[#1a2634] rounded-xl font-medium hover:bg-[#00ffcc]/80 !rounded-button">
Start Meditation
</button>
</div>
</div>
{/* Planetary Tracks Card */}
<div className="bg-[#2a3844] rounded-xl overflow-hidden">
<div className="relative h-40">
<img
src="https://placehold.co/300x160.png"
alt="Planetary Tracks"
className="w-full h-full object-cover"
data-ai-hint="planetary space"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end">
<div className="flex items-center gap-2 mb-2">
<i className="fas fa-crown text-amber-300 text-sm"></i>
<span className="text-white/90 text-sm">I Am Empowered • ₹199/mo</span>
</div>
<h3 className="text-white text-xl font-medium mb-1">Planetary Tracks</h3>
<p className="text-white/80 text-sm">Align with cosmic frequencies</p>
</div>
</div>
<div className="p-4">
<button className="w-full py-3 bg-[#00ffcc] text-[#1a2634] rounded-xl font-medium hover:bg-[#00ffcc]/80 !rounded-button">
Explore Frequencies
</button>
</div>
</div>
{/* Send Message to Universe Card */}
<div className="bg-[#2a3844] rounded-xl overflow-hidden">
<div className="relative h-40">
<img
src="https://placehold.co/300x160.png"
alt="Send Message to Universe"
className="w-full h-full object-cover"
data-ai-hint="galaxy nebula"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end">
<div className="flex items-center gap-2 mb-2">
<i className="fas fa-star text-amber-300 text-sm"></i>
<span className="text-white/90 text-sm">I Am Free</span>
</div>
<h3 className="text-white text-xl font-medium mb-1">Send Message to Universe</h3>
<p className="text-white/80 text-sm">Manifest your desires</p>
</div>
</div>
<div className="p-4">
<button className="w-full py-3 bg-[#00ffcc] text-[#1a2634] rounded-xl font-medium hover:bg-[#00ffcc]/80 !rounded-button">
Write Message
</button>
</div>
</div>
{/* Custom Affirmation Card */}
<div className="bg-[#2a3844] rounded-xl overflow-hidden">
<div className="relative h-40">
<img
src="https://placehold.co/300x160.png"
alt="Custom Affirmation"
className="w-full h-full object-cover"
data-ai-hint="pen writing"
/>
<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end">
<div className="flex items-center gap-2 mb-2">
<i className="fas fa-star text-amber-300 text-sm"></i>
<span className="text-white/90 text-sm">I Am Free</span>
</div>
<h3 className="text-white text-xl font-medium mb-1">Custom Affirmation</h3>
<p className="text-white/80 text-sm">Create your own powerful affirmations</p>
</div>
</div>
<div className="p-4">
<button className="w-full py-3 bg-[#00ffcc] text-[#1a2634] rounded-xl font-medium hover:bg-[#00ffcc]/80 !rounded-button">
Create New
</button>
</div>
</div>
</div>
</div>
</>
)}
{/* Current Mood Display */}
</div>
)}
{/* Share Dialog */}
{showShareDialog && (
<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4">
<div className="bg-[#1a2634] rounded-2xl w-full max-w-md overflow-hidden">
<div className="p-4 border-b border-[#2a3844]">
<div className="flex justify-between items-center">
<h3 className="text-xl font-medium text-white">Share Affirmation</h3>
<button
onClick={() => setShowShareDialog(false)}
className="text-white/60 hover:text-white"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
</div>
<div className="p-4">
<div className="bg-[#2a3844] rounded-xl p-4 mb-4">
<p className="text-white/70 text-sm italic">"{dailyAffirmation}"</p>
</div>
<div className="mb-4">
<label className="block text-sm font-medium text-white mb-2">Add a note (optional)</label>
<textarea
value={shareNote}
onChange={(e) => setShareNote(e.target.value)}
placeholder="Share your thoughts about this affirmation..."
className="w-full bg-[#2a3844] text-white placeholder-white/50 rounded-xl py-3 px-4 border-none focus:ring-2 focus:ring-[#00ffcc] resize-none"
rows={3}
/>
</div>
<div className="grid grid-cols-2 gap-3">
{sharePlatforms.map((platform) => (
<button
key={platform.name}
onClick={() => handleShare(platform.name)}
className={`${platform.color} text-white p-3 rounded-xl flex items-center justify-center space-x-2 hover:opacity-80 cursor-pointer !rounded-button`}
>
<i className={`fab ${platform.icon}`}></i>
<span className="font-medium">{platform.name}</span>
</button>
))}
</div>
</div>
</div>
</div>
)}
{/* Sound Healing Modal */}
{showSoundModal && (
<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4">
<div className="bg-[#1a2634] rounded-2xl w-full max-w-md max-h-[90vh] overflow-hidden">
<div className="p-4 border-b border-[#2a3844] flex justify-between items-center">
<h3 className="text-xl font-medium text-white">Sound Healing</h3>
<button
onClick={() => setShowSoundModal(false)}
className="text-white/60 hover:text-white"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
{/* Filters */}
<div className="p-4 border-b border-[#2a3844]">
<div className="flex space-x-2 mb-3">
{['all', 'Singing Bowls', 'Tibetan Bells', 'Gongs'].map((category) => (
<button
key={category}
onClick={() => setSelectedCategory(category)}
className={`px-3 py-1 text-xs rounded-full cursor-pointer !rounded-button ${
selectedCategory === category
? 'bg-[#00ffcc] text-[#1a2634] font-medium'
: 'bg-[#2a3844] text-white hover:bg-[#2a3844]/80'
}`}
>
{category === 'all' ? 'All' : category}
</button>
))}
</div>
</div>
{/* Track List */}
<div className="p-4 overflow-y-auto max-h-[60vh]">
{soundHealingTracks
.filter(category => selectedCategory === 'all' || category.category === selectedCategory)
.map((category) => (
<div key={category.category} className="mb-6">
<h4 className="text-white font-medium mb-3">{category.category}</h4>
<div className="space-y-3">
{category.tracks.map((track) => (
<div
key={track.id}
className="bg-[#2a3844] rounded-xl p-4 cursor-pointer hover:bg-[#2a3844]/80"
onClick={() => {
setCurrentTrack(track);
setShowPlayer(true);
setShowSoundModal(false);
}}
>
<div className="flex items-start gap-3">
<img
src={track.image}
alt={track.name}
className="w-16 h-16 rounded-lg object-cover"
/>
<div className="flex-1">
<h5 className="text-white font-medium mb-1">{track.name}</h5>
<p className="text-white/60 text-sm mb-2">{track.benefits}</p>
<div className="flex items-center justify-between">
<span className="text-white/40 text-xs">{track.duration}</span>
<div className="w-8 h-8 rounded-full bg-[#00ffcc]/20 flex items-center justify-center">
<i className="fas fa-play text-[#00ffcc] text-sm"></i>
</div>
</div>
</div>
</div>
</div>
))}
</div>
</div>
))}
</div>
</div>
</div>
)}
{/* Planetary Tracks Modal */}
{showPlanetaryModal && (
<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4">
<div className="bg-[#1a2634] rounded-2xl w-full max-w-md max-h-[90vh] overflow-hidden">
<div className="p-4 border-b border-[#2a3844] flex justify-between items-center">
<h3 className="text-xl font-medium text-white">Planetary Frequencies</h3>
<button
onClick={() => setShowPlanetaryModal(false)}
className="text-white/60 hover:text-white"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
<div className="p-4 overflow-y-auto max-h-[70vh]">
<div className="space-y-4">
{planetaryTracks.map((track) => (
<div
key={track.id}
className="bg-[#2a3844] rounded-xl p-4 cursor-pointer hover:bg-[#2a3844]/80"
onClick={() => {
setCurrentTrack(track);
setShowPlayer(true);
setShowPlanetaryModal(false);
}}
>
<div className="flex items-start gap-4">
<img
src={track.image}
alt={track.name}
className="w-16 h-16 rounded-lg object-cover"
/>
<div className="flex-1">
<div className="flex items-center justify-between mb-2">
<h5 className="text-white font-medium">{track.name}</h5>
<span className="text-white/40 text-sm">{track.day}</span>
</div>
<div className="grid grid-cols-2 gap-2 mb-3">
<div>
<p className="text-white/40 text-xs">Frequency</p>
<p className="text-white/70 text-sm">{track.frequency}</p>
</div>
<div>
<p className="text-white/40 text-xs">Duration</p>
<p className="text-white/70 text-sm">{track.duration}</p>
</div>
</div>
<p className="text-white/60 text-sm mb-3">{track.benefits}</p>
<div className="flex items-center justify-between">
<div className="flex items-center gap-2">
<div
className="w-4 h-4 rounded-full"
style={{ backgroundColor: track.color.toLowerCase().replace(' ', '') }}
></div>
<span className="text-white/40 text-xs">{track.color}</span>
</div>
<div className="w-8 h-8 rounded-full bg-[#00ffcc]/20 flex items-center justify-center">
<i className="fas fa-play text-[#00ffcc] text-sm"></i>
</div>
</div>
</div>
</div>
</div>
))}
</div>
</div>
</div>
</div>
)}
{/* Message Templates Modal */}
{showTemplatesModal && (
<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4">
<div className="bg-[#1a2634] rounded-2xl w-full max-w-md max-h-[90vh] overflow-hidden">
<div className="p-4 border-b border-[#2a3844] flex justify-between items-center">
<h3 className="text-xl font-medium text-white">Message Templates</h3>
<button
onClick={() => setShowTemplatesModal(false)}
className="text-white/60 hover:text-white"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
{/* Search and Filter */}
<div className="p-4 border-b border-[#2a3844]">
<div className="relative mb-3">
<input
type="text"
value={templateSearchQuery}
onChange={(e) => setTemplateSearchQuery(e.target.value)}
placeholder="Search templates..."
className="w-full bg-[#2a3844] text-white placeholder-white/50 rounded-xl py-3 pl-10 pr-4 border-none focus:ring-2 focus:ring-[#00ffcc]"
/>
<i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-white/40"></i>
</div>
<div className="flex space-x-2">
{['all', 'Business', 'Personal', 'Health & Wellness', 'Special Occasions'].map((category) => (
<button
key={category}
onClick={() => setTemplateCategory(category)}
className={`px-3 py-1 text-xs rounded-full cursor-pointer whitespace-nowrap !rounded-button ${
templateCategory === category
? 'bg-[#00ffcc] text-[#1a2634] font-medium'
: 'bg-[#2a3844] text-white hover:bg-[#2a3844]/80'
}`}
>
{category === 'all' ? 'All' : category}
</button>
))}
</div>
</div>
{/* Templates List */}
<div className="p-4 overflow-y-auto max-h-[60vh]">
{filteredTemplates.map((category) => (
<div key={category.category} className="mb-6">
<h4 className="text-white font-medium mb-3">{category.category}</h4>
<div className="space-y-3">
{category.templates.map((template) => (
<div
key={template.id}
className="bg-[#2a3844] rounded-xl p-4 cursor-pointer hover:bg-[#2a3844]/80"
onClick={() => {
setShowTemplatesModal(false);
setShowRecipientDialog(true);
}}
>
<div className="flex items-start gap-3">
<img
src={template.image}
alt={template.name}
className="w-12 h-12 rounded-lg object-cover"
/>
<div className="flex-1">
<h5 className="text-white font-medium mb-1">{template.name}</h5>
<p className="text-white/60 text-sm mb-2">{template.description}</p>
<p className="text-white/40 text-xs italic">{template.preview}</p>
</div>
</div>
</div>
))}
</div>
</div>
))}
</div>
</div>
</div>
)}
{/* Recipient Dialog */}
{showRecipientDialog && (
<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4">
<div className="bg-[#1a2634] rounded-2xl w-full max-w-md max-h-[90vh] overflow-hidden">
<div className="p-4 border-b border-[#2a3844] flex justify-between items-center">
<h3 className="text-xl font-medium text-white">Send Message</h3>
<button
onClick={() => setShowRecipientDialog(false)}
className="text-white/60 hover:text-white"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
{/* Search Contacts */}
<div className="p-4 border-b border-[#2a3844]">
<div className="relative">
<input
type="text"
value={contactSearchQuery}
onChange={(e) => setContactSearchQuery(e.target.value)}
placeholder="Search contacts..."
className="w-full bg-[#2a3844] text-white placeholder-white/50 rounded-xl py-3 pl-10 pr-4 border-none focus:ring-2 focus:ring-[#00ffcc]"
/>
<i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-white/40"></i>
</div>
</div>
{/* Selected Contacts */}
{selectedContacts.length > 0 && (
<div className="p-4 border-b border-[#2a3844]">
<h4 className="text-white font-medium mb-2">Selected ({selectedContacts.length})</h4>
<div className="flex flex-wrap gap-2">
{selectedContacts.map((contactId) => {
const contact = contacts.find(c => c.id === contactId);
return (
<div key={contactId} className="bg-[#00ffcc]/20 rounded-full px-3 py-1 flex items-center gap-2">
<span className="text-[#00ffcc] text-sm">{contact?.name}</span>
<button
onClick={() => toggleContactSelection(contactId)}
className="text-[#00ffcc] hover:text-[#00ffcc]/80"
>
<i className="fas fa-times text-xs"></i>
</button>
</div>
);
})}
</div>
</div>
)}
{/* Contacts List */}
<div className="p-4 overflow-y-auto max-h-[50vh]">
<div className="space-y-2">
{filteredContacts.map((contact) => (
<div
key={contact.id}
className={`p-3 rounded-xl cursor-pointer hover:bg-[#2a3844]/80 ${
selectedContacts.includes(contact.id) ? 'bg-[#00ffcc]/10' : 'bg-[#2a3844]'
}`}
onClick={() => toggleContactSelection(contact.id)}
>
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-full bg-[#00ffcc]/20 flex items-center justify-center">
<span className="text-[#00ffcc] font-medium text-sm">{contact.avatar}</span>
</div>
<div className="flex-1">
<h5 className="text-white font-medium">{contact.name}</h5>
<p className="text-white/60 text-sm">{contact.phone}</p>
</div>
{selectedContacts.includes(contact.id) && (
<i className="fas fa-check-circle text-[#00ffcc]"></i>
)}
</div>
</div>
))}
</div>
</div>
{/* Send Button */}
<div className="p-4 border-t border-[#2a3844]">
<button
onClick={() => {
if (selectedContacts.length > 0) {
setShowRecipientDialog(false);
setSelectedContacts([]);
// Show success message
const messageElement = document.createElement('div');
messageElement.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-[#00ffcc] text-[#1a2634] px-6 py-3 rounded-xl font-medium z-50 opacity-0 transition-opacity duration-300';
messageElement.textContent = `Message sent to ${selectedContacts.length} contact${selectedContacts.length > 1 ? 's' : ''}!`;
document.body.appendChild(messageElement);
setTimeout(() => messageElement.classList.add('opacity-100'), 100);
setTimeout(() => {
messageElement.classList.remove('opacity-100');
setTimeout(() => document.body.removeChild(messageElement), 300);
}, 3000);
}
}}
disabled={selectedContacts.length === 0}
className={`w-full py-3 rounded-xl font-medium cursor-pointer !rounded-button ${
selectedContacts.length > 0
? 'bg-[#00ffcc] text-[#1a2634] hover:bg-[#00ffcc]/80'
: 'bg-[#2a3844] text-white/40 cursor-not-allowed'
}`}
>
Send Message ({selectedContacts.length})
</button>
</div>
</div>
</div>
)}
{/* Audio Player Modal */}
{showPlayer && currentTrack && (
<div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center px-4">
<div className="bg-[#1a2634] rounded-2xl w-full max-w-md overflow-hidden">
{/* Header */}
<div className="p-4 border-b border-[#2a3844] flex justify-between items-center">
<h3 className="text-white font-medium">{currentTrack.name}</h3>
<button
onClick={() => {
setShowPlayer(false);
setCurrentTrack(null);
setIsPlaying(false);
}}
className="text-white/60 hover:text-white"
>
<i className="fas fa-times text-xl"></i>
</button>
</div>
{/* Track Info */}
<div className="p-6 text-center">
<img
src={currentTrack.image}
alt={currentTrack.name}
className="w-32 h-32 rounded-2xl mx-auto mb-4 object-cover"
/>
<h4 className="text-white text-xl font-medium mb-2">{currentTrack.name}</h4>
<p className="text-white/60 text-sm mb-4">{currentTrack.benefits || currentTrack.duration}</p>
{/* Progress Bar */}
<div className="mb-6">
<div className="h-1 bg-white/20 rounded-full mb-2">
<div
className="h-full bg-[#00ffcc] rounded-full"
style={{ width: `${(currentTime / duration) * 100}%` }}
></div>
</div>
<div className="flex justify-between text-white/40 text-sm">
<span>{Math.floor(currentTime / 60)}:{String(currentTime % 60).padStart(2, '0')}</span>
<span>{Math.floor(duration / 60)}:{String(duration % 60).padStart(2, '0')}</span>
</div>
</div>
{/* Controls */}
<div className="flex items-center justify-center space-x-6 mb-6">
<button
onClick={() => setIsLooping(!isLooping)}
className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer !rounded-button ${
isLooping ? 'bg-[#00ffcc] text-[#1a2634]' : 'bg-[#2a3844] text-white hover:bg-[#2a3844]/80'
}`}
>
<i className="fas fa-redo text-sm"></i>
</button>
<button
onClick={() => setIsPlaying(!isPlaying)}
className="w-16 h-16 rounded-full bg-[#00ffcc] flex items-center justify-center text-[#1a2634] cursor-pointer hover:bg-[#00ffcc]/80 !rounded-button"
>
<i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'} text-xl`}></i>
</button>
<button
onClick={() => setIsFavorite(!isFavorite)}
className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer !rounded-button ${
isFavorite ? 'bg-red-500 text-white' : 'bg-[#2a3844] text-white hover:bg-[#2a3844]/80'
}`}
>
<i className="fas fa-heart text-sm"></i>
</button>
</div>
{/* Volume */}
<div className="mb-6">
<div className="flex items-center justify-between mb-2">
<i className="fas fa-volume-down text-white/40"></i>
<input
type="range"
min="0"
max="100"
value={volume}
onChange={(e) => setVolume(parseInt(e.target.value))}
className="flex-1 mx-3 h-1 bg-white/20 rounded-full appearance-none cursor-pointer"
/>
<i className="fas fa-volume-up text-white/40"></i>
</div>
</div>
{/* Timer */}
<div className="flex items-center justify-center space-x-4">
<button
onClick={() => {
const timerModal = document.createElement('div');
timerModal.className = 'fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4';
timerModal.innerHTML = `
<div class="bg-[#1a2634] rounded-2xl w-full max-w-sm overflow-hidden">
<div class="p-6 text-center">
<h4 class="text-white text-lg font-medium mb-4">Set Timer</h4>
<div class="grid grid-cols-3 gap-3 mb-6">
${[5, 10, 15, 20, 30, 45, 60, 90].map(minutes => `
<button onclick="
this.closest('.fixed').remove();
// Set timer logic here
setTimeout(() => {
const notification = document.createElement('div');
notification.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-[#00ffcc] text-[#1a2634] px-6 py-3 rounded-xl font-medium z-50';
notification.textContent = 'Timer finished!';
document.body.appendChild(notification);
setTimeout(() => document.body.removeChild(notification), 3000);
}, ${minutes * 1000});
"
class="bg-[#2a3844] text-white py-3 rounded-xl hover:bg-[#2a3844]/80 cursor-pointer">
${minutes}min
</button>
`).join('')}
</div>
<button onclick="this.closest('.fixed').remove()" class="w-full py-3 bg-[#00ffcc] text-[#1a2634] rounded-xl font-medium">
Cancel
</button>
</div>
</div>
`;
document.body.appendChild(timerModal);
}}
className="bg-[#2a3844] text-white px-4 py-2 rounded-lg hover:bg-[#2a3844]/80 cursor-pointer !rounded-button"
>
<i className="fas fa-clock mr-2"></i>
Set Timer
</button>
</div>
</div>
</div>
</div>
)}
{/* Bottom Navigation */}
<div className="fixed bottom-0 left-0 right-0 bg-[#1a2634] border-t border-[#2a3844] px-4 py-2 z-40">
<div className="flex justify-around items-center">
<Link href="/" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
<i className="fas fa-home text-xl mb-1"></i>
<span className="text-xs font-bold">Home</span>
</Link>
<a href="#" className="flex flex-col items-center py-2 text-[#00ffcc] hover:text-[#00ffcc]/60 transition-colors duration-200 no-underline">
<i className="fas fa-chart-bar text-xl mb-1"></i>
<span className="text-xs font-bold">Dashboard</span>
</a>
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
