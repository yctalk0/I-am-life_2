
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, initializeAuth, browserLocalPersistence, browserPopupRedirectResolver, indexedDBLocalPersistence, inMemoryPersistence } from "firebase/auth";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDf3eyA61vehW7lKQnU_1wPWXRCtJOR8pk",
  authDomain: typeof window !== 'undefined' ? window.location.hostname : "affirmation-station-tc7qu.firebaseapp.com",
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

// Conditionally initialize analytics for client-side
let analytics;
const initializeAnalytics = async () => {
    if (typeof window !== 'undefined' && await isSupported()) {
        analytics = getAnalytics(app);
    }
};
initializeAnalytics();
export { analytics };

// Conditionally initialize auth for client-side
let authInstance: ReturnType<typeof getAuth>;

if (typeof window !== 'undefined') {
  authInstance = initializeAuth(app, {
    persistence: [indexedDBLocalPersistence, browserLocalPersistence, inMemoryPersistence],
    popupRedirectResolver: browserPopupRedirectResolver,
  });
} else {
  authInstance = getAuth(app);
}

export const auth = authInstance;
