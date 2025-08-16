
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { auth } from '@/lib/firebase';

const PhoneLoginPage: React.FC = () => {
  const router = useRouter();
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<any>(null);
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState('');
  const [recaptchaVerifier, setRecaptchaVerifier] = useState<RecaptchaVerifier | null>(null);
  const [loading, setLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  useEffect(() => {
    if (!auth) return;

    const verifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
      'size': 'invisible',
      'callback': (response: any) => {
        // reCAPTCHA solved, allow signInWithPhoneNumber.
        console.log("reCAPTCHA solved");
      },
      'expired-callback': () => {
        // Response expired. Ask user to solve reCAPTCHA again.
        console.log("reCAPTCHA expired");
        setError('reCAPTCHA expired. Please try sending the OTP again.');
      }
    });

    setRecaptchaVerifier(verifier);

    return () => {
      verifier.clear();
    };
  }, [auth]);


  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!recaptchaVerifier) {
      setError("reCAPTCHA not ready. Please wait a moment and try again.");
      setLoading(false);
      return;
    }

    try {
      const fullPhoneNumber = `${countryCode.startsWith('+') ? '' : '+'}${countryCode}${phoneNumber}`;
      const confirmation = await signInWithPhoneNumber(auth, fullPhoneNumber, recaptchaVerifier);
      setConfirmationResult(confirmation);
      setOtpSent(true);
      setResendCooldown(30); // Start 30-second cooldown
    } catch (error: any) {
      console.error("Error sending OTP:", error);
      setError(error.message);
    } finally {
      setLoading(false);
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
              <div className="flex justify-between">
                <label htmlFor="countryCode" className="block text-sm font-medium text-slate-400 mb-2">Country Code</label>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-400 mb-2 flex-grow text-left pl-2">Phone Number</label>
              </div>
              <div className="flex gap-2">
                  <input 
                    type="text"
                    id="countryCode"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-20 bg-slate-800 border-slate-700 rounded-md p-3 focus:ring-blue-500 focus:border-blue-500 text-center"
                  />
                  <input 
                      type="tel"
                      id="phone"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="9876543210"
                      className="w-full bg-slate-800 border-slate-700 rounded-md p-3 focus:ring-blue-500 focus:border-blue-500"
                      required
                  />
              </div>
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 disabled:bg-slate-500"
            >
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <label htmlFor="otp" className="block text-sm font-medium text-slate-400 mb-2 text-center">Enter OTP</label>
              <div className="flex justify-center gap-2 mb-4">
                {Array.from({ length: 6 }).map((_, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength={1}
                    value={otp[index] || ''}
                    onChange={(e) => {
                      const newOtp = [...otp];
                      newOtp[index] = e.target.value;
                      setOtp(newOtp.join(''));
                      if (e.target.value && index < 5) {
                        (e.target.nextElementSibling as HTMLInputElement)?.focus();
                      }
                    }}
                    className="w-12 h-12 bg-slate-800 border-slate-700 rounded-md text-center text-2xl focus:ring-blue-500 focus:border-blue-500"
                  />
                ))}
              </div>
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
            >
              Verify OTP
            </button>
            <div className="text-center mt-4">
              <button
                type="button"
                onClick={handleSendOtp}
                disabled={resendCooldown > 0 || loading}
                className="text-slate-400 hover:text-white text-sm disabled:text-slate-600"
              >
                {resendCooldown > 0 ? `Resend OTP in ${resendCooldown}s` : 'Resend OTP'}
              </button>
            </div>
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
