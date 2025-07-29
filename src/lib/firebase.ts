// src/lib/firebase.ts
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getMessaging, getToken } from "firebase/messaging";

const firebaseConfig = {
  projectId: "affirmation-station-tc7qu",
  appId: "1:1060188898957:web:ec9ec004a1a33ee4c444c4",
  storageBucket: "affirmation-station-tc7qu.firebasestorage.app",
  apiKey: "AIzaSyDf3eyA61vehW7lKQnU_1wPWXRCtJOR8pk",
  authDomain: "affirmation-station-tc7qu.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "1060188898957"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const messaging = (typeof window !== 'undefined') ? getMessaging(app) : null;

const VAPID_KEY = 'BCdE6nsIUWzozKZgFG8wGZ2UhAGb28bpQXNuUDoxXJ-K2Q8zl4LW7ShG8kFmdQnm-bTSPZu9oGDICrCFx9owCwg';

export const getFCMToken = async () => {
  if (!messaging) return null;
  try {
    const token = await getToken(messaging, { vapidKey: VAPID_KEY });
    return token;
  } catch (err) {
    console.error('An error occurred while retrieving token. ', err);
    return null;
  }
}

export { app, messaging };
