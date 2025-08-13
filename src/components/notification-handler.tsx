"use client";

import { useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import { PushNotifications, PushNotificationSchema } from '@capacitor/push-notifications';
import { LocalNotifications, LocalNotificationSchema } from '@capacitor/local-notifications';

const NotificationHandler = () => {
  useEffect(() => {
    const setupPushNotifications = async () => {
      let permStatus = await PushNotifications.checkPermissions();

      if (permStatus.receive === 'prompt') {
        permStatus = await PushNotifications.requestPermissions();
      }

      if (permStatus.receive !== 'granted') {
        console.error('User denied permissions!');
        return;
      }

      await LocalNotifications.createChannel({
        id: 'affirmations',
        name: 'Affirmations',
        importance: 5,
        vibration: true,
      });

      await PushNotifications.register();

      PushNotifications.addListener('registration', (token) => {
        console.info('Registration token: ', token.value);
      });

      PushNotifications.addListener('registrationError', (err) => {
        console.error('Registration error: ', err.error);
      });

      PushNotifications.addListener('pushNotificationReceived', async (notification: PushNotificationSchema) => {
        console.log('Push notification received: ', notification);

        const notif: LocalNotificationSchema = {
          title: notification.title || 'Daily Affirmation',
          body: notification.body || '',
          id: Date.now(),
          sound: 'default',
          attachments: notification.data.attachments,
          schedule: { at: new Date(Date.now() + 1000) },
          channelId: 'affirmations'
        };
        
        await LocalNotifications.schedule({ notifications: [notif] });
      });

      PushNotifications.addListener('pushNotificationActionPerformed', (notification) => {
        console.log('Push notification action performed', notification.actionId, notification.inputValue);
      });
    };

    if (Capacitor.isNativePlatform()) {
      setupPushNotifications();
    }
  }, []);

  return null;
};

export default NotificationHandler;
