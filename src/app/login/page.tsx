
"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { FaGoogle, FaEnvelope, FaPhone } from 'react-icons/fa';

const LoginPage: React.FC = () => {
  const router = useRouter();

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      // User is signed in. You can get user info from result.user
      // Check if user exists in Firestore, if not, redirect to profile setup
      router.push('/profile-setup');
    } catch (error) {
      console.error("Google login error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <img src="/notification-logo.png" alt="App Logo" className="w-20 h-20 mx-auto mb-4" />
          <h1 className="text-3xl font-bold">Welcome Back</h1>
          <p className="text-slate-400">Choose your login method</p>
        </div>
        
        <div className="space-y-4">
          <button 
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
          >
            <FaGoogle />
            Continue with Google
          </button>
          
          <button 
            onClick={() => router.push('/login/phone')}
            className="w-full flex items-center justify-center gap-3 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
          >
            <FaPhone />
            Continue with Phone Number
          </button>
          
          <button 
            onClick={() => router.push('/login/email')}
            className="w-full flex items-center justify-center gap-3 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
          >
            <FaEnvelope />
            Continue with Email
          </button>
        </div>

        <div className="text-center mt-6 text-sm text-slate-500">
          By continuing, you agree to our <a href="#" className="underline">Terms of Service</a>.
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

    