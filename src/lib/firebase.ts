
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDf3eyA61vehW7lKQnU_1wPWXRCtJOR8pk",
  authDomain: "affirmation-station-tc7qu.firebaseapp.com",
  projectId: "affirmation-station-tc7qu",
  storageBucket: "affirmation-station-tc7qu.appspot.com",
  messagingSenderId: "1060188898957",
  appId: "1:1060188898957:web:a438716aa086e182c444c4",
  measurementId: "G-VGQ9JB4H5Q"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const firestore = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);

// Ensure auth state persists across reloads/redirects (client-side only)
if (typeof window !== "undefined") {
  setPersistence(auth, browserLocalPersistence).catch((e) => {
    console.error("Failed to set Firebase Auth persistence", e);
  });
}

// Conditionally initialize analytics for client-side
let analytics;
const initializeAnalytics = async () => {
    if (typeof window !== 'undefined' && await isSupported()) {
        analytics = getAnalytics(app);
    }
};
initializeAnalytics();
export { analytics };
