'use client';

import React from 'react';
import { useToast } from "@/hooks/use-toast";
import { toJpeg } from 'html-to-image';

interface ShareSheetProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  affirmationText: string;
}

const ShareSheet: React.FC<ShareSheetProps> = ({ isOpen, onClose, imageUrl, affirmationText }) => {
  const { toast } = useToast();
  if (!isOpen) return null;

  const sharePlatforms = [
    { name: 'WhatsApp', icon: 'fab fa-whatsapp', color: 'text-green-500', shareUrl: `https://api.whatsapp.com/send?text=${encodeURIComponent(affirmationText + "\n\nShared from I AM LIFE App")}` },
    { name: 'Instagram', icon: 'fab fa-instagram', color: 'text-pink-500', shareUrl: 'https://www.instagram.com' },
    { name: 'Facebook', icon: 'fab fa-facebook-f', color: 'text-blue-600', shareUrl: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent("https://i-am-life-app.com")}&quote=${encodeURIComponent(affirmationText)}` },
    { name: 'LinkedIn', icon: 'fab fa-linkedin-in', color: 'text-blue-700', shareUrl: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent("https://i-am-life-app.com")}&title=My%20Daily%20Affirmation&summary=${encodeURIComponent(affirmationText)}` },
    { name: 'X', icon: 'fab fa-twitter', color: 'text-blue-400', shareUrl: `https://twitter.com/intent/tweet?text=${encodeURIComponent(affirmationText)}&url=${encodeURIComponent("https://i-am-life-app.com")}` },
    { name: 'Telegram', icon: 'fab fa-telegram-plane', color: 'text-sky-500', shareUrl: `https://t.me/share/url?url=${encodeURIComponent("https://i-am-life-app.com")}&text=${encodeURIComponent(affirmationText)}` },
    { name: 'Reddit', icon: 'fab fa-reddit-alien', color: 'text-orange-500', shareUrl: `https://www.reddit.com/submit?url=${encodeURIComponent("https://i-am-life-app.com")}&title=${encodeURIComponent(affirmationText)}` },
    { name: 'Pinterest', icon: 'fab fa-pinterest', color: 'text-red-600', shareUrl: `https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent("https://i-am-life-app.com")}&description=${encodeURIComponent(affirmationText)}` },
    { name: 'Email', icon: 'fas fa-envelope', color: 'text-gray-400', shareUrl: `mailto:?subject=My%20Daily%20Affirmation&body=${encodeURIComponent(affirmationText + "\n\nShared from I AM LIFE App")}` },
    { name: 'Copy Link', icon: 'fas fa-link', color: 'text-gray-500', shareUrl: '' }
  ];

  const generateAndShareImage = async () => {
    try {
      console.log('🖼 Step 1: Finding share preview card element...');
      const node = document.getElementById('share-preview-card');
      if (!node) throw new Error('❌ Could not find #share-preview-card');

      console.log('⏳ Step 2: Waiting for images to load...');
      const images = node.getElementsByTagName('img');
      await Promise.all(
        Array.from(images).map((img) => {
          if (!img.complete) {
            return new Promise((resolve, reject) => {
              img.onload = resolve;
              img.onerror = () => {
                console.error('🚫 Image failed to load:', img.src);
                reject(new Error(`Image failed to load: ${img.src}`));
              };
            });
          }
          return Promise.resolve();
        })
      );

      console.log('✅ Step 3: All images loaded. Generating image...');
      const dataUrl = await toJpeg(node, {
        quality: 0.95,
        cacheBust: true,
      });

      if (!dataUrl) throw new Error('❌ Failed to create dataUrl from canvas');

      console.log('📦 Step 4: Converting data URL to blob...');
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], 'affirmation.jpg', { type: 'image/jpeg' });

      console.log('📲 Step 5: Checking navigator.share capabilities...');
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'Daily Affirmation',
          text: affirmationText,
          files: [file],
        });
        console.log('✅ Image shared successfully!');
      } else if (navigator.share) {
        console.warn('⚠️ File sharing not supported, falling back to text only');
        await navigator.share({
          title: 'Daily Affirmation',
          text: affirmationText,
          url: window.location.href,
        });
        console.log('✅ Text fallback shared successfully!');
      } else {
        throw new Error('❌ This browser does not support the Web Share API.');
      }
    } catch (error) {
      console.error('❗️Image sharing failed with error:');
      
      let description = 'An unknown error occurred. Please try again.';
      if (error instanceof Error) {
        description = error.message;
        console.error('Error message:', error.message);
        if (error.stack) console.error('Stack trace:', error.stack);
      } else {
        try {
          description = JSON.stringify(error);
          console.error('Non-standard error object:', description);
        } catch {
          console.error('Un-stringifiable error object:', error);
        }
      }

      toast({
        variant: 'destructive',
        title: 'Sharing Failed',
        description,
      });
    }
  };


  const handleShare = (platform: typeof sharePlatforms[0]) => {
    if (platform.name === 'Copy Link') {
      navigator.clipboard.writeText(`${affirmationText}\n\nShared from I AM LIFE App`);
      toast({
        title: "Copied to clipboard!",
        description: "You can now paste the affirmation anywhere.",
      });
      onClose();
    } else if (['WhatsApp', 'Instagram', 'Facebook', 'LinkedIn', 'X', 'Telegram', 'Reddit', 'Pinterest'].includes(platform.name)) {
      generateAndShareImage();
    } else {
      window.open(platform.shareUrl, '_blank', 'noopener,noreferrer');
      onClose();
    }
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
          <div id="share-preview-container" className="w-full max-w-[270px] mx-auto">
            <div id="share-preview-card" className="relative w-full aspect-[9/16] rounded-xl overflow-hidden bg-gray-800">
              <img
                src={imageUrl}
                crossOrigin="anonymous"
                alt="Share preview"
                className="w-full h-full object-cover"
              />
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
          <div className="mt-4 grid grid-cols-5 gap-2 text-center">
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
