
"use client";
import React from 'react';
import Link from 'next/link';

const HealthPage: React.FC = () => {
  return (
    <div className="bg-[#1a2634] min-h-screen text-white">
      <div className="fixed w-full top-0 z-50 bg-[#1a2634]/80 backdrop-blur-sm border-b border-[#2a3844]">
        <div className="flex justify-between items-center px-4 py-3 mt-9">
          <Link href="/dashboard?tab=deep" className="text-white hover:text-[#00ffcc] cursor-pointer no-underline">
            <i className="fas fa-arrow-left text-lg"></i>
          </Link>
          <div className="text-lg font-semibold text-white">Health Affirmations</div>
          <div />
        </div>
      </div>
      <div className="pt-24 pb-16 px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Your Health Journey</h1>
          <p className="text-white/70">Focus on affirmations for your physical and mental well-being.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#2a3844] p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-[#00ffcc]">Physical Health</h2>
            <p className="text-white/80">"My body is a temple. I nourish it with healthy food and positive thoughts. Every cell in my body vibrates with energy and health."</p>
          </div>
          <div className="bg-[#2a3844] p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-[#00ffcc]">Mental Clarity</h2>
            <p className="text-white/80">"My mind is calm and clear. I release all stress and anxiety. I am focused and at peace."</p>
          </div>
          <div className="bg-[#2a3844] p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-[#00ffcc]">Emotional Well-being</h2>
            <p className="text-white/80">"I embrace all of my emotions with love and compassion. I am in control of my feelings and I choose happiness."</p>
          </div>
          <div className="bg-[#2a3844] p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 text-[#00ffcc]">Rest & Recovery</h2>
            <p className="text-white/80">"I give my body the rest it needs to heal and rejuvenate. I wake up each morning feeling refreshed and energized."</p>
          </div>
        </div>

        <div className="mt-8 text-center">
            <Link href="/dashboard?tab=deep" className="bg-[#00ffcc] text-[#1a2634] py-3 px-6 rounded-md font-medium hover:bg-[#00ffcc]/80 no-underline !rounded-button">
                Back to Dashboard
            </Link>
        </div>
      </div>
    </div>
  );
};

export default HealthPage;
