// This file must be in the public folder.
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

// Initialize the Firebase app in the service worker by passing in
// your app's Firebase config object.
// The config object will be dynamically replaced by a script.
const firebaseConfig = {
  apiKey: "AIzaSyDf3eyA61vehW7lKQnU_1wPWXRCtJOR8pk",
  authDomain: "affirmation-station-tc7qu.firebaseapp.com",
  projectId: "affirmation-station-tc7qu",
  storageBucket: "affirmation-station-tc7qu.firebasestorage.app",
  messagingSenderId: "1060188898957",
  appId: "1:1060188898957:web:ec9ec004a1a33ee4c444c4"
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log(
    '[firebase-messaging-sw.js] Received background message ',
    payload
  );
  
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: payload.notification.icon || '/firebase-logo.png',
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
