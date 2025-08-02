"use client";
import React from 'react';
import Link from 'next/link';

const NotificationsPage: React.FC = () => {
  return (
    <div className="relative bg-[#1a2634] min-h-screen pb-16 text-white">
      {/* Nav Bar */}
      <div className="fixed w-full top-0 z-50 bg-[#1a2634]/80 backdrop-blur-sm border-b border-[#2a3844]">
        <div className="flex justify-between items-center px-4 py-3 mt-9">
          <div className="flex items-center">
            <Link href="/" className="text-white hover:text-[#00ffcc] cursor-pointer no-underline">
              <i className="fas fa-arrow-left text-2xl"></i>
            </Link>
            <div className="text-lg font-semibold text-white ml-4">Notifications</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-24 pb-16 px-4">
        <p>This is the notifications page. Content will be added here soon.</p>
      </div>
    </div>
  );
};

export default NotificationsPage;
