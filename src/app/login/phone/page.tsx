
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { auth } from '@/lib/firebase';

const PhoneLoginPage: React.FC = () => {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<any>(null);
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState('');

  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': (response: any) => {
          // reCAPTCHA solved, allow signInWithPhoneNumber.
          console.log("reCAPTCHA solved");
        },
        'expired-callback': () => {
          // Response expired. Ask user to solve reCAPTCHA again.
          console.log("reCAPTCHA expired");
        }
      });
    }
  };
  
  useEffect(() => {
    setupRecaptcha();
  }, []);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const appVerifier = window.recaptchaVerifier;
    try {
      const result = await signInWithPhoneNumber(auth, `+91${phoneNumber}`, appVerifier);
      setConfirmationResult(result);
      setOtpSent(true);
    } catch (error: any) {
      console.error("Error sending OTP:", error);
      setError(error.message);
      // Reset reCAPTCHA if it fails
      if(window.recaptchaVerifier) {
          window.recaptchaVerifier.render().then((widgetId: any) => {
              window.grecaptcha.reset(widgetId);
          });
      }
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!confirmationResult) {
        setError("Something went wrong. Please try sending the OTP again.");
        return;
    }
    try {
      await confirmationResult.confirm(otp);
      router.push('/profile-setup');
    } catch (error: any) {
      console.error("Error verifying OTP:", error);
      setError(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      <div id="recaptcha-container"></div>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">{otpSent ? 'Verify OTP' : 'Enter Phone Number'}</h1>
        </div>
        
        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-slate-400 mb-2">Phone Number</label>
              <div className="flex">
                  <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-slate-700 bg-slate-800 text-slate-400 sm:text-sm">
                    +91
                  </span>
                  <input 
                      type="tel"
                      id="phone"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="9876543210"
                      className="w-full bg-slate-800 border-slate-700 rounded-r-md p-3 focus:ring-blue-500 focus:border-blue-500"
                      required
                  />
              </div>
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button 
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
            >
              Send OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <label htmlFor="otp" className="block text-sm font-medium text-slate-400 mb-2">Enter OTP</label>
              <input 
                type="text"
                id="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="******"
                className="w-full bg-slate-800 border-slate-700 rounded-md p-3 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
             {error && <p className="text-red-500 text-sm">{error}</p>}
            <button 
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
            >
              Verify OTP
            </button>
          </form>
        )}

        <div className="text-center mt-4">
            <button onClick={() => router.back()} className="text-slate-400 hover:text-white text-sm">Back</button>
        </div>
      </div>
    </div>
  );
};

export default PhoneLoginPage;

    