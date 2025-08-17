import { db } from './firebase';
import { collection, addDoc } from 'firebase/firestore';
import { affirmationCategories } from './affirmations';

export const scheduleNotifications = async (category: string, time: string) => {
    const categoryData = affirmationCategories.find(cat => cat.name === category);
    if (!categoryData) {
        console.error('Invalid category:', category);
        return;
    }
    const affirmations = categoryData.affirmations;
    try {
        await addDoc(collection(db, 'notifications'), {
            category,
            time,
            affirmations
        });
        console.log('Notifications scheduled successfully!');
    } catch (error) {
        console.error('Error scheduling notifications:', error);
    }
};
