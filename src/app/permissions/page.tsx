
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { auth, firestore } from '@/lib/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { onAuthStateChanged, User } from 'firebase/auth';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const PermissionsPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [contactsEnabled, setContactsEnabled] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setLoading(false);
      } else {
        router.push('/login');
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleContinue = async () => {
    if (!user) return;
    try {
        if (notificationsEnabled) {
             if (typeof window !== 'undefined' && 'Notification' in window) {
                await Notification.requestPermission();
             }
        }
      await updateDoc(doc(firestore, 'users', user.uid), {
        'preferences.notifications': notificationsEnabled,
        'preferences.contacts': contactsEnabled,
      });
      router.push('/prediction-preview');
    } catch (error) {
      console.error("Error saving permissions:", error);
    }
  };
  
  if (loading) {
    return <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">Permissions</h1>
          <p className="text-slate-400">Help us enhance your experience.</p>
        </div>
        
        <div className="space-y-6 bg-slate-800 p-6 rounded-lg">
            <div className="flex items-center justify-between">
                <div>
                    <Label htmlFor="notifications-toggle" className="text-lg">Enable Notifications</Label>
                    <p className="text-sm text-slate-400">Receive your daily numerology insights & life tips.</p>
                </div>
                <Switch 
                    id="notifications-toggle"
                    checked={notificationsEnabled}
                    onCheckedChange={setNotificationsEnabled}
                    className="data-[state=checked]:bg-blue-600 data-[state=unchecked]:bg-slate-700"
                />
            </div>
             <div className="flex items-center justify-between">
                <div>
                    <Label htmlFor="contacts-toggle" className="text-lg">Contact Access</Label>
                    <p className="text-sm text-slate-400">For future features like friend invites.</p>
                </div>
                <Switch 
                    id="contacts-toggle"
                    checked={contactsEnabled}
                    onCheckedChange={setContactsEnabled}
                    className="data-[state=checked]:bg-blue-600 data-[state=unchecked]:bg-slate-700"
                />
            </div>
        </div>

        <button 
          onClick={handleContinue}
          className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default PermissionsPage;
