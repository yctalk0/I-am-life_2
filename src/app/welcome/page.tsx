
"use client";

import React from 'react';
import Link from 'next/link';

const WelcomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      <div className="text-center">
        <img src="/notification-logo.png" alt="App Logo" className="w-24 h-24 mx-auto mb-4" />
        <h1 className="text-4xl font-bold mb-2">LIFE I AM</h1>
        <p className="text-lg text-slate-300 mb-8">Empower Your Mind, Empower Your Life.</p>
        <Link href="/login">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition duration-300">
            Get Started
          </button>
        </Link>
      </div>
    </div>
  );
};

export default WelcomePage;

    