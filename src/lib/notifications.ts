
import { getSetting, setSetting } from './db';
import { LocalNotifications, ScheduleOptions, LocalNotificationSchema, Schedule } from '@capacitor/local-notifications';

export const moodAffirmations: { [key: string]: string[] } = {
  Happy: [
    "I am radiating happiness and joy.",
    "My heart is full of gratitude and happiness.",
    "I choose to be happy and embrace every moment.",
  ],
  Sad: [
    "It's okay to feel sad, and I allow myself to heal.",
    "My inner strength is greater than my sadness.",
    "This feeling is temporary, and I will find peace.",
  ],
  Neutral: [
    "I am at peace with the present moment.",
    "I observe my thoughts without judgment.",
    "I am calm, centered, and in control.",
  ],
  Anxious: [
    "I release all my worries and embrace tranquility.",
    "I am safe, secure, and at peace.",
    "I breathe in calmness and breathe out anxiety.",
  ],
  Overthinking: [
    "I trust my intuition and let go of overthinking.",
    "My mind is clear, focused, and at ease.",
    "I choose to live in the present moment, free from overthinking.",
  ],
  Angry: [
    "I allow anger to flow through me without causing harm.",
    "I choose peace over anger and respond with love.",
    "I am in control of my emotions and reactions.",
  ],
  "In Love": [
    "I am open to giving and receiving love.",
    "My heart is full of love for myself and others.",
    "I attract loving and healthy relationships.",
  ],
  Tired: [
    "I allow my body and mind to rest and rejuvenate.",
    "I am grateful for the rest I am about to receive.",
    "I release all tension and embrace deep, restorative sleep.",
  ],
  Vulnerable: [
    "I embrace my vulnerability as a source of strength.",
    "It is safe for me to be open and authentic.",
    "I am supported and loved, even in my vulnerability.",
  ],
  Grateful: [
    "I am grateful for all the blessings in my life.",
    "My heart is overflowing with gratitude and appreciation.",
    "I choose to focus on the good in my life and be thankful.",
  ],
  Excited: [
    "I embrace the excitement of new opportunities.",
    "My life is full of wonderful surprises and adventures.",
    "I am open to the joy and excitement of the present moment.",
  ],
  Confused: [
    "I trust my inner wisdom to guide me through confusion.",
    "Clarity is coming to me, and I will find the answers I seek.",
    "I am patient with myself as I navigate this period of uncertainty.",
  ],
  Inspired: [
    "I am a creative being, and my inspiration flows freely.",
    "I am motivated and inspired to pursue my passions.",
    "I am open to new ideas and creative solutions.",
  ],
  Lonely: [
    "I am connected to the universe and all living things.",
    "I am worthy of love and meaningful connections.",
    "I embrace solitude as an opportunity for self-discovery.",
  ],
  Frustrated: [
    "I release frustration and embrace patience and understanding.",
    "I am capable of overcoming any challenges that come my way.",
    "I choose to respond to frustration with calmness and clarity.",
  ],
  Confident: [
    "I am confident in my abilities and talents.",
    "I believe in myself and my potential to succeed.",
    "I radiate confidence and self-assurance.",
  ],
  Joyful: [
    "I am filled with joy and laughter.",
    "I find joy in the simple pleasures of life.",
    "My heart is open to experiencing pure joy.",
  ],
  Peaceful: [
    "I am at peace with myself and the world around me.",
    "I cultivate inner peace through mindfulness and self-love.",
    "I am a beacon of peace and tranquility.",
  ],
  Hopeful: [
    "I am filled with hope and optimism for the future.",
    "I believe in the power of my dreams and aspirations.",
    "I trust that everything is working out for my highest good.",
  ],
  Energetic: [
    "I am filled with vibrant energy and vitality.",
    "My body is strong, healthy, and full of energy.",
    "I am motivated and energized to take on the day.",
  ],
  Calm: [
    "I am calm, centered, and in control of my emotions.",
    "I breathe in calmness and breathe out tension.",
    "I find peace and serenity in the present moment.",
  ],
  Stressed: [
    "I release all stress and tension from my body and mind.",
    "I am capable of handling any situation with calmness and grace.",
    "I choose to focus on solutions rather than problems.",
  ],
  Content: [
    "I am content with who I am and where I am in my journey.",
    "I find joy and fulfillment in the present moment.",
    "I am grateful for all that I have and all that I am.",
  ],
  Motivated: [
    "I am motivated and determined to achieve my goals.",
    "I am inspired to take action and make my dreams a reality.",
    "I have the drive and ambition to succeed in all that I do.",
  ],
};


export const allTopics = [
    {
        name: 'Wealth',
        icon: 'fa-sack-dollar',
        affirmations: [
            'I am a magnet for wealth and abundance.',
            'Money flows to me easily and effortlessly.',
            'I am worthy of financial success and prosperity.',
            'My income is constantly increasing.',
            'I am financially free and secure.',
        ],
    },
    {
        name: 'Health',
        icon: 'fa-heart-pulse',
        affirmations: [
            'My body is healthy, strong, and vibrant.',
            'I am grateful for my body and all that it does for me.',
            'I am filled with energy and vitality.',
            'I nourish my body with healthy food and positive thoughts.',
            'I am healing and getting stronger every day.',
        ],
    },
    {
        name: 'Love',
        icon: 'fa-heart',
        affirmations: [
            'I am surrounded by love and positive energy.',
            'I attract loving and healthy relationships into my life.',
            'I am open to giving and receiving love.',
            'I love myself unconditionally.',
            'My heart is open and ready to receive love.',
        ],
    },
    {
        name: 'Confidence',
        icon: 'fa-bolt',
        affirmations: [
            'I believe in myself and my abilities.',
            'I am confident, courageous, and strong.',
            'I can achieve anything I set my mind to.',
            'I am worthy of success and happiness.',
            'I radiate confidence and self-assurance.',
        ],
    },
    {
        name: 'Spirituality',
        icon: 'fa-om',
        affirmations: [
            'I am connected to the universe and its infinite wisdom.',
            'I am at peace with myself and the world around me.',
            'My spiritual practice brings me joy and fulfillment.',
            'I trust in the divine timing of my life.',
            'I am guided and protected by a higher power.',
        ],
    },
    {
        name: 'Motivation',
        icon: 'fa-fire',
        affirmations: [
            'I am motivated, focused, and determined to succeed.',
            'I am inspired to take action towards my goals.',
            'I have the power to create the life I desire.',
            'I am unstoppable and capable of achieving great things.',
            'I am filled with passion and purpose.',
        ],
    },
    {
        name: 'Career',
        icon: 'fa-briefcase',
        affirmations: [
            'I am successful and fulfilled in my career.',
            'I attract new opportunities and promotions.',
            'I am a valuable asset to my company and colleagues.',
            'I am confident in my professional abilities.',
            'I am creating the career of my dreams.',
        ],
    },
];

export const getAffirmation = (topic?: string | null, mood?: string | null): string => {
    if (topic) {
      const topicData = allTopics.find(t => t.name === topic);
      if (topicData && topicData.affirmations.length > 0) {
        return topicData.affirmations[Math.floor(Math.random() * topicData.affirmations.length)];
      }
    }
    
    if (mood) {
      const affirmations = moodAffirmations[mood];
      if (affirmations && affirmations.length > 0) {
        return affirmations[Math.floor(Math.random() * affirmations.length)];
      }
    }
  
    // Fallback affirmation
    return "I am filled with positivity and open to all the good that life has to offer.";
};
  
export const scheduleFirstNotification = (topic?: string | null, mood?: string | null) => {
    const affirmation = getAffirmation(topic, mood);
    const schedule: Schedule = {
        at: new Date(Date.now() + 5000), // 5 seconds from now
        allowWhileIdle: true
    };
    const notification: LocalNotificationSchema = {
        title: 'Your First Affirmation!',
        body: affirmation,
        id: 1,
        schedule,
        sound: 'default',
        channelId: 'affirmations'
    };
    LocalNotifications.schedule({ notifications: [notification] });
};

export const addNotification = async (notification: any) => {
    let savedNotifications = await getSetting('notifications') || [];
    const newNotification = {
        id: `notif-${Date.now()}`,
        ...notification,
        timestamp: new Date().toISOString(),
        read: false,
    };
    savedNotifications.unshift(newNotification);
    await setSetting('notifications', savedNotifications);
};

export const scheduleNotifications = (scheduleType: string, topic?: string | null, mood?: string | null, customAffirmation?: string | null) => {
    LocalNotifications.cancel({
        notifications: Array.from({ length: 50 }, (_, i) => ({ id: i + 1 }))
    });

    const notifications: LocalNotificationSchema[] = [];
    const now = new Date();

    const createNotification = (date: Date, id: number): LocalNotificationSchema => {
        const affirmationText = customAffirmation || getAffirmation(topic, mood);
        return {
            title: 'Your Daily Affirmation',
            body: affirmationText,
            id,
            schedule: { at: date, allowWhileIdle: true },
            sound: 'default',
            channelId: 'affirmations'
        };
    };

    if (scheduleType === 'random') {
        const scheduleTimes = [
            { hour: 9, minute: 0 },
            { hour: 12, minute: 0 },
            { hour: 15, minute: 0 },
            { hour: 18, minute: 0 },
            { hour: 21, minute: 0 },
        ];

        for (let i = 0; i < 5; i++) {
            const notificationDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), scheduleTimes[i].hour, scheduleTimes[i].minute);
            if (notificationDate > now) {
                notifications.push(createNotification(notificationDate, i + 1));
            }
        }
    } else if (scheduleType === 'morning') {
        const notificationDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 5, 0);
        if (notificationDate > now) {
            notifications.push(createNotification(notificationDate, 1));
        }
    } else if (scheduleType === 'three') {
        for (let i = 0; i < 8; i++) {
            const notificationDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 5 + i * 3, 0);
            if (notificationDate > now) {
                notifications.push(createNotification(notificationDate, i + 1));
            }
        }
    } else if (scheduleType === 'hourly') {
        for (let i = now.getHours() + 1; i <= 23; i++) {
            const notificationDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), i, 0);
            notifications.push(createNotification(notificationDate, i));
        }
    } else if (scheduleType === 'half') {
        for (let i = now.getHours(); i <= 23; i++) {
            for (let j = 0; j < 2; j++) {
                const minute = j * 30;
                const notificationDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), i, minute);
                if (notificationDate > now) {
                    notifications.push(createNotification(notificationDate, i * 2 + j));
                }
            }
        }
    }

    if (notifications.length > 0) {
        LocalNotifications.schedule({ notifications });
    }
};

export const getTopicIcon = (topicName: string): string => {
    const topic = allTopics.find(t => t.name === topicName);
    return topic ? topic.icon : 'fa-star';
}

    