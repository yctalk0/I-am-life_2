
import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDf3eyA61vehW7lKQnU_1wPWXRCtJOR8pk",
  authDomain: "affirmation-station-tc7qu.firebaseapp.com",
  projectId: "affirmation-station-tc7qu",
  storageBucket: "affirmation-station-tc7qu.firebasestorage.app",
  messagingSenderId: "1060188898957",
  appId: "1:1060188898957:web:ec9ec004a1a33ee4c444c4",
  measurementId: "G-4TXNHZE4NZ"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const analytics = isSupported().then(yes => yes ? getAnalytics(app) : null);

const auth = getAuth(app);
const firestore = getFirestore(app);

// Extend the Window interface
declare global {
    interface Window {
        recaptchaVerifier: any;
        confirmationResult: any;
    }
}


export { app, analytics, auth, firestore };

    