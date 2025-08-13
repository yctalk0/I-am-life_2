

// --- Data ---
export const moodAffirmations: { [key: string]: string[] } = {
    'Happy': ["I am radiating happiness and joy.", "My life is filled with wonderful blessings.", "I choose to see the good in every situation."],
    'Sad': ["This feeling is temporary.", "I am allowed to feel this way.", "It's okay to not be okay."],
    'Neutral': ["I am present in this moment.", "I am at peace with what is.", "I am observing my thoughts without judgment."],
    'Anxious': ["I am calm and centered.", "I am in control of my thoughts and emotions.", "I am safe and protected."],
    'Overthinking': ["I release the need to control every outcome.", "I trust my intuition to guide me.", "My mind is calm and clear."],
    'Angry': ["I am in control of my emotions.", "I choose to respond with peace and understanding.", "I am releasing this anger and replacing it with love."],
    'In Love': ["I am worthy of love and being loved.", "I attract loving and healthy relationships.", "My heart is open to giving and receiving love."],
    'Tired': ["I give myself permission to rest.", "My body deserves rest and rejuvenation.", "I am listening to my body's needs."],
    'Vulnerable': ["My vulnerability is a sign of strength, not weakness.", "I am safe to be my authentic self.", "I am opening my heart to deeper connection."],
    'Grateful': ["I am so grateful for all the blessings in my life.", "My heart is overflowing with gratitude.", "I am thankful for the simple things in life."],
    'Excited': ["I am filled with excitement and anticipation for the good things to come.", "I am open to new and exciting opportunities.", "I am a magnet for adventure and fun."],
    'Confused': ["Clarity is coming to me.", "I trust that the right path will reveal itself.", "I am patient with myself as I navigate this confusion."],
    'Inspired': ["I am a channel for creativity and inspiration.", "My ideas are valuable and worth sharing.", "I am a source of inspiration to others."],
    'Lonely': ["I am connected to all of life, even when I feel alone.", "I am my own best friend and I enjoy my own company.", "I am open to new and meaningful connections."],
    'Frustrated': ["I release this frustration and embrace peace.", "I am a patient and understanding person.", "I am a calm and centered being."],
    'Confident': ["I am confident in my abilities.", "I am a strong and capable person.", "I am a worthy and deserving individual."],
    'Joyful': ["I am filled with joy and laughter.", "I am a source of joy and happiness to others.", "I am a magnet for joyful experiences."],
    'Peaceful': ["I am at peace with myself and the world.", "I am a calm and serene person.", "I am a source of peace and tranquility to others."],
    'Hopeful': ["I am filled with hope and optimism for the future.", "I am a magnet for positive outcomes and opportunities.", "I am a source of hope and inspiration to others."],
    'Energetic': ["I am filled with boundless energy and vitality.", "I am a magnet for energetic and enthusiastic people.", "I am a source of energy and inspiration to others."],
    'Calm': ["I am calm, centered, and at peace.", "I am a source of calm and tranquility to others.", "I am a magnet for peaceful and relaxing experiences."],
    'Stressed': ["I am releasing all stress and tension from my body and mind.", "I am a calm and relaxed person.", "I am a source of peace and serenity to others."],
    'Content': ["I am content with who I am and where I am in life.", "I am a source of contentment and peace to others.", "I am a magnet for peaceful and satisfying experiences."],
    'Motivated': ["I am motivated and driven to achieve my goals.", "I am a magnet for success and opportunities.", "I am a source of motivation and inspiration to others." ]
  };

  export const allTopics = [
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

import { Capacitor } from '@capacitor/core';
import { PushNotifications } from '@capacitor/push-notifications';
import { LocalNotifications, Schedule, ScheduleOptions, LocalNotificationSchema } from '@capacitor/local-notifications';
import { getSetting, setSetting } from './db';

// --- Private Helper Functions ---

const clearAllNotifications = async () => {
    if (Capacitor.isNativePlatform()) {
        try {
            const pending = await LocalNotifications.getPending();
            if (pending.notifications.length > 0) {
                await LocalNotifications.cancel(pending);
            }
        } catch (e) {
            console.error("Error clearing notifications", e);
        }
    }
};

export const getAffirmation = (selectedTopic: string | null, currentMood: string | null): string => {
    let affirmations: string[] = [];
    if (selectedTopic) {
        const topicData = allTopics.find(t => t.name === selectedTopic);
        if (topicData?.affirmations?.length) {
            affirmations = topicData.affirmations;
        }
    } else if (currentMood) {
        affirmations = moodAffirmations[currentMood as keyof typeof moodAffirmations] || [];
    }

    if (affirmations.length > 0) {
        return affirmations[Math.floor(Math.random() * affirmations.length)];
    }
    return "Have a wonderful and positive day!";
};

const scheduleNotification = async (notification: LocalNotificationSchema, scheduleType?: string, selectedTopic?: string | null, currentMood?: string | null) => {
    if (Capacitor.isNativePlatform()) {
        try {
            await LocalNotifications.schedule({ notifications: [notification] });
        } catch (e) {
             console.error("Error scheduling notification", e);
        }
    } else if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted' && notification.schedule?.at) {
        const timeUntilNotification = notification.schedule.at.getTime() - Date.now();
        if (timeUntilNotification > 0) {
            setTimeout(() => {
                new Notification(notification.title || 'Affirmation', {
                    body: notification.body,
                    icon: '/notification-logo.png',
                });
                if (scheduleType) {
                    // Schedule the next notification
                    scheduleNotifications(scheduleType, selectedTopic ?? null, currentMood ?? null);
                }
            }, timeUntilNotification);
        }
    }
};

export const scheduleFirstNotification = async (selectedTopic: string | null, currentMood: string | null) => {
    const permissionGranted = await setupNotifications();
    if (!permissionGranted) return;

    const affirmationToSend = getAffirmation(selectedTopic, currentMood);

    await scheduleNotification({
        id: Math.floor(Math.random() * 1000000),
        title: "Your Daily Affirmation",
        body: affirmationToSend,
        schedule: {
          at: new Date(Date.now() + 15 * 1000), // 15 seconds from now
          allowWhileIdle: true
        },
        sound: 'default',
    });
};

// --- Public API ---

export const setupNotifications = async () => {
    if (Capacitor.isNativePlatform()) {
        try {
            let localPerms = await LocalNotifications.checkPermissions();
            if (localPerms.display === 'prompt') {
                localPerms = await LocalNotifications.requestPermissions();
            }
            return localPerms.display === 'granted';

        } catch(e) {
            console.error("Error setting up notifications", e);
            return false;
        }

    } else if (typeof window !== 'undefined' && 'Notification' in window) {
        if (Notification.permission === 'granted') {
            return true;
        }
        if (Notification.permission !== 'denied') {
            const permission = await Notification.requestPermission();
            return permission === 'granted';
        }
        return false;
    }
    return false;
};

export const scheduleNotifications = async (scheduleType: string, selectedTopic: string | null, currentMood: string | null, customAffirmation?: string) => {
    await clearAllNotifications();
    const permissionGranted = await setupNotifications();
    if (!permissionGranted) return;

    const getNewAffirmation = () => customAffirmation || getAffirmation(selectedTopic, currentMood);

    let notificationsToSchedule: LocalNotificationSchema[] = [];
    const now = new Date();

    const addNotificationWithAffirmation = (schedule: Schedule) => {
      const affirmation = getNewAffirmation();
      notificationsToSchedule.push({
        id: Math.floor(Math.random() * 1000000),
        title: "Your Daily Affirmation",
        body: affirmation,
        schedule,
        sound: 'default',
      });
      // Also add to the persistent notification list for the UI
      addNotification({
        type: 'system',
        icon: 'fa-bell',
        iconBg: 'bg-blue-500/20',
        iconColor: 'text-blue-500',
        content: affirmation,
      });
    }

    switch (scheduleType) {
        case 'random':
            const notificationCount = Math.floor(Math.random() * 6) + 15; // 15 to 20 notifications
            for (let i = 0; i < notificationCount; i++) {
                const randomHour = Math.floor(Math.random() * (23 - 4 + 1)) + 4;
                const randomMinute = Math.floor(Math.random() * 60);
                let scheduleDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), randomHour, randomMinute);
                if (scheduleDate < now) {
                    scheduleDate.setDate(scheduleDate.getDate() + 1);
                }
                addNotificationWithAffirmation({ at: scheduleDate, allowWhileIdle: true });
            }
            break;

        case 'morning':
            addNotificationWithAffirmation({
                at: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 5, 0),
                repeats: true,
                every: 'day',
                allowWhileIdle: true
            });
            break;

        case 'three':
            const threeTimes = [5, 8, 11, 14, 17, 20, 23];
            threeTimes.forEach(hour => {
                addNotificationWithAffirmation({
                    at: new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, 0),
                    repeats: true,
                    every: 'day',
                    allowWhileIdle: true
                });
            });
            break;

        case 'hourly':
             addNotificationWithAffirmation({
                on: {
                    minute: 0
                },
                repeats: true,
                allowWhileIdle: true
            });
            break;

        case 'half':
            addNotificationWithAffirmation({
                on: {
                    minute: 0
                },
                repeats: true,
                allowWhileIdle: true
            });
            addNotificationWithAffirmation({
                on: {
                    minute: 30
                },
                repeats: true,
                allowWhileIdle: true
            });
            break;
    }

    if (notificationsToSchedule.length > 0) {
      if (Capacitor.isNativePlatform()) {
        try {
            await LocalNotifications.schedule({ notifications: notificationsToSchedule });
        } catch (e) {
            console.error("Error scheduling notifications", e);
        }
      } else {
         notificationsToSchedule.forEach(notification => {
            scheduleNotification(notification, scheduleType, selectedTopic, currentMood);
         });
      }
    }
};


export const addNotification = async (notificationData: { type: string; icon: string; iconBg: string; iconColor: string; content: string; }) => {
  try {
    let savedNotifications = await getSetting('notifications') || [];
    const newNotification = {
      id: `notif-${Date.now()}-${Math.random()}`,
      ...notificationData,
      timestamp: new Date().toISOString(),
      read: false,
    };
    const updatedNotifications = [newNotification, ...savedNotifications];
    await setSetting('notifications', updatedNotifications);
  } catch (error) {
    console.error("Failed to add notification:", error);
  }
};
