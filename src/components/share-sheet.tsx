'use client';

import React from 'react';
import { useToast } from "@/hooks/use-toast"

interface ShareSheetProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  affirmationText: string;
}

const ShareSheet: React.FC<ShareSheetProps> = ({ isOpen, onClose, imageUrl, affirmationText }) => {
  if (!isOpen) return null;
  const { toast } = useToast();

  const sharePlatforms = [
    { name: 'WhatsApp', icon: 'fab fa-whatsapp', color: 'text-green-500', shareUrl: `https://api.whatsapp.com/send?text=${encodeURIComponent(affirmationText + "\n\n" + "Shared from I AM LIFE App")}`},
    { name: 'Instagram', icon: 'fab fa-instagram', color: 'text-pink-500', shareUrl: 'https://www.instagram.com' },
    { name: 'Facebook', icon: 'fab fa-facebook-f', color: 'text-blue-600', shareUrl: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent("https://i-am-life-app.com")}&quote=${encodeURIComponent(affirmationText)}`},
    { name: 'LinkedIn', icon: 'fab fa-linkedin-in', color: 'text-blue-700', shareUrl: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent("https://i-am-life-app.com")}&title=My%20Daily%20Affirmation&summary=${encodeURIComponent(affirmationText)}`},
    { name: 'X', icon: 'fab fa-twitter', color: 'text-blue-400', shareUrl: `https://twitter.com/intent/tweet?text=${encodeURIComponent(affirmationText)}&url=${encodeURIComponent("https://i-am-life-app.com")}`},
    { name: 'Copy Link', icon: 'fas fa-link', color: 'text-gray-500', shareUrl: '' }
  ];

  const handleShare = (platform: typeof sharePlatforms[0]) => {
    if (platform.name === 'Copy Link') {
        navigator.clipboard.writeText(affirmationText + "\n\n" + "Shared from I AM LIFE App");
        toast({
            title: "Copied to clipboard!",
            description: "You can now paste the affirmation anywhere.",
        });
    } else {
        window.open(platform.shareUrl, '_blank', 'noopener,noreferrer');
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4">
      <div className="bg-[#1a2634] rounded-2xl w-full max-w-md overflow-hidden">
        <div className="p-4 border-b border-[#2a3844] flex justify-between items-center">
          <h3 className="text-xl font-medium text-white">Share Preview</h3>
          <button onClick={onClose} className="text-white/60 hover:text-white">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
        <div className="p-4">
          <div className="w-full max-w-[270px] mx-auto">
            <div className="relative w-full aspect-[9/16] rounded-xl overflow-hidden mb-4 bg-gray-800">
              <img src={imageUrl} alt="Share preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-center p-4 bg-black/40">
                <p 
                  className="text-white text-center text-2xl font-bold leading-relaxed drop-shadow-md"
                  style={{
                    textShadow: 'rgb(0, 0, 0) 1px 1px 0px, rgb(0, 0, 0) -1px 1px 0px, rgb(0, 0, 0) 1px -1px 0px, rgb(0, 0, 0) -1px -1px 0px'
                  }}
                >
                  "{affirmationText}"
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            {sharePlatforms.map((platform) => (
                 <button key={platform.name} onClick={() => handleShare(platform)} className="flex flex-col items-center justify-center p-2 rounded-lg hover:bg-[#2a3844] transition-colors">
                    <i className={`${platform.icon} text-3xl ${platform.color}`}></i>
                    <span className="text-white text-xs mt-2">{platform.name}</span>
                 </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareSheet;
