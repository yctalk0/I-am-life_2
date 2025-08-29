

import { doc, getDoc, setDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { firestore } from './firebase';
import { User } from 'firebase/auth';

export interface UserProfile {
  firstName: string;
  lastName: string;
  dob: string;
  email: string;
  phone: string;
  notificationSettings: {
    morning: string;
    evening: string;
  };
}

export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  const userDocRef = doc(firestore, 'users', userId);
  const userDoc = await getDoc(userDocRef);

  if (userDoc.exists()) {
    return userDoc.data() as UserProfile;
  } else {
    return null;
  }
}

export async function createUserProfile(user: User, profileData: Omit<UserProfile, 'notificationSettings' | 'email'>) {
  const userDocRef = doc(firestore, 'users', user.uid);
  
  const newUserProfile = {
    ...profileData,
    email: user.email!,
    notificationSettings: {
      morning: "07:00",
      evening: "20:00"
    }
  };
  
  await setDoc(userDocRef, newUserProfile);
  return newUserProfile;
}

export async function getOrCreateUserProfile(user: User) {
  const userDocRef = doc(firestore, 'users', user.uid);
  const userDoc = await getDoc(userDocRef);

  if (userDoc.exists()) {
    return userDoc.data() as UserProfile;
  } else {
    const { displayName, email } = user;
    const [firstName, lastName] = displayName ? displayName.split(' ') : ['', ''];
    
    const newUserProfile = {
      firstName,
      lastName,
      dob: '',
      email: email!,
      phone: '',
      notificationSettings: {
        morning: "07:00",
        evening: "20:00"
      }
    };
    
    await setDoc(userDocRef, newUserProfile);
    return newUserProfile;
  }
}

export async function updateUserProfile(userId: string, profileData: Partial<UserProfile>) {
    const userDocRef = doc(firestore, 'users', userId);
    await setDoc(userDocRef, profileData, { merge: true });
}

// Activities
export interface Activity {
  mood: string;
  focus: string;
  date: any;
}

export async function addActivity(userId: string, activityData: Omit<Activity, 'date'>) {
  const activitiesCollectionRef = collection(firestore, 'users', userId, 'activities');
  const newActivity = {
    ...activityData,
    date: serverTimestamp()
  };
  const docRef = await addDoc(activitiesCollectionRef, newActivity);
  return docRef.id;
}

// Health
export interface HealthReport {
  fileUrl: string;
  fileType: string;
  details: string;
  uploadedAt: any;
}

export async function addHealthReport(userId: string, reportData: Omit<HealthReport, 'uploadedAt'>) {
  const healthCollectionRef = collection(firestore, 'users', userId, 'health');
  const newReport = {
    ...reportData,
    uploadedAt: serverTimestamp()
  };
  const docRef = await addDoc(healthCollectionRef, newReport);
  return docRef.id;
}

// Wealth
export interface WealthItem {
  imageUrl: string;
  message: string;
  contacts: { name: string; phone: string }[];
  createdAt: any;
}

export async function addWealthItem(userId: string, wealthData: Omit<WealthItem, 'createdAt'>) {
  const wealthCollectionRef = collection(firestore, 'users', userId, 'wealth');
  const newItem = {
    ...wealthData,
    createdAt: serverTimestamp()
  };
  const docRef = await addDoc(wealthCollectionRef, newItem);
  return docRef.id;
}

// Custom Affirmations
export interface CustomAffirmation {
  imageUrl?: string;
  text: string;
  audioUrl?: string;
  createdAt: any;
}

export async function addCustomAffirmation(userId: string, affirmationData: Omit<CustomAffirmation, 'createdAt'>) {
  const affirmationsCollectionRef = collection(firestore, 'users', userId, 'customAffirmations');
  const newAffirmation = {
    ...affirmationData,
    createdAt: serverTimestamp()
  };
  const docRef = await addDoc(affirmationsCollectionRef, newAffirmation);
  return docRef.id;
}

// Universe Messages
export interface UniverseMessage {
  imageUrl?: string;
  text: string;
  audioUrl?: string;
  createdAt: any;
}

export async function addUniverseMessage(userId: string, messageData: Omit<UniverseMessage, 'createdAt'>) {
  const messagesCollectionRef = collection(firestore, 'users', userId, 'universeMessages');
  const newMessage = {
    ...messageData,
    createdAt: serverTimestamp()
  };
  const docRef = await addDoc(messagesCollectionRef, newMessage);
  return docRef.id;
}
