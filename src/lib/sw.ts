
import { Capacitor } from '@capacitor/core';

export const registerServiceWorker = async () => {
  if ('serviceWorker' in navigator && !Capacitor.isNativePlatform()) {
    try {
      const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
      console.log('Service Worker registered with scope:', registration.scope);

      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        console.warn('Notification permission not granted.');
        return;
      }

    } catch (error) {
      console.error('Service Worker registration failed:', error);
    }
  }
};
