
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, firestore } from '@/lib/firebase';
import { calculateLifePathNumber, calculateDestinyNumber } from '@/lib/numerology';

const PredictionPreviewPage: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [numerology, setNumerology] = useState({ lifePath: 0, destiny: 0, description: '' });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        fetchUserProfile(currentUser);
      } else {
        router.push('/login');
      }
    });
    return () => unsubscribe();
  }, [router]);

  const fetchUserProfile = async (currentUser: User) => {
    const docRef = doc(firestore, 'users', currentUser.uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const userData = docSnap.data();
      const lifePath = calculateLifePathNumber(userData.dob);
      const destiny = calculateDestinyNumber(userData.firstName + ' ' + userData.lastName);
      setNumerology({
          lifePath,
          destiny,
          description: `Your Life Path number ${lifePath} and Destiny number ${destiny} suggest a journey of leadership and innovation.`
      });
    } else {
      // Handle case where user profile doesn't exist, maybe redirect
      router.push('/profile-setup');
    }
    setLoading(false);
  };
  
  if (loading) {
    return <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">Calculating your numbers...</div>
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-4">Your Instant Preview</h1>
        
        <div className="bg-slate-800 p-6 rounded-lg space-y-6">
            <div className="flex justify-around">
                <div>
                    <p className="text-slate-400">Life Path Number</p>
                    <p className="text-5xl font-bold text-blue-400">{numerology.lifePath}</p>
                </div>
                <div>
                    <p className="text-slate-400">Destiny Number</p>
                    <p className="text-5xl font-bold text-purple-400">{numerology.destiny}</p>
                </div>
            </div>
            <div>
                 <p className="text-slate-300">{numerology.description}</p>
            </div>
        </div>

        <button 
          onClick={() => router.push('/')}
          className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
        >
          See Full Prediction
        </button>
      </div>
    </div>
  );
};

export default PredictionPreviewPage;

    