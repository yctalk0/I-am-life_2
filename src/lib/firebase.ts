// src/lib/firebase.ts
import { initializeApp, getApp, getApps } from 'firebase/app';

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


export { app };
