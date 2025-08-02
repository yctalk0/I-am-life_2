"use client";
import React from 'react';
import { X } from 'lucide-react';

interface ShareSheetProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  affirmationText: string;
}

const ShareSheet: React.FC<ShareSheetProps> = ({ isOpen, onClose, imageUrl, affirmationText }) => {
  if (!isOpen) return null;

  const encodedAffirmation = encodeURIComponent(affirmationText);
  const encodedUrl = encodeURIComponent(imageUrl);

  const shareOptions = [
    { name: 'Facebook', url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedAffirmation}` },
    { name: 'Twitter', url: `https://twitter.com/intent/tweet?text=${encodedAffirmation}&url=${encodedUrl}` },
    { name: 'LinkedIn', url: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=My%20Daily%20Affirmation&summary=${encodedAffirmation}` },
    { name: 'WhatsApp', url: `https://api.whatsapp.com/send?text=${encodedAffirmation}%20${encodedUrl}` },
    { name: 'Telegram', url: `https://t.me/share/url?url=${encodedUrl}&text=${encodedAffirmation}` },
  ];

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-fadeIn" onClick={onClose}>
      <div className="bg-slate-800 rounded-2xl p-6 w-full max-w-sm mx-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Share Affirmation</h3>
          <button onClick={onClose} className="p-2 rounded-full bg-slate-700 hover:bg-slate-600">
            <X size={20} />
          </button>
        </div>
        <div className="mb-4">
          <img src={imageUrl} alt="Affirmation" className="rounded-lg w-full" />
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          {shareOptions.map((option) => (
            <a
              key={option.name}
              href={option.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center p-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors"
            >
              <span>{option.name}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShareSheet;
