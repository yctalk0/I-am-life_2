
'use client';

import React, { useEffect, useState } from 'react';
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
  const [isPreparing, setIsPreparing] = useState(false);
  const [preparedFile, setPreparedFile] = useState<File | null>(null);

  const sharePlatforms = [
    { name: 'WhatsApp', icon: 'fab fa-whatsapp', color: 'text-green-500' },
    { name: 'Instagram', icon: 'fab fa-instagram', color: 'text-pink-500' },
    { name: 'Facebook', icon: 'fab fa-facebook-f', color: 'text-blue-600' },
    { name: 'LinkedIn', icon: 'fab fa-linkedin-in', color: 'text-blue-700' },
    { name: 'X', icon: 'fab fa-twitter', color: 'text-blue-400' },
    { name: 'Telegram', icon: 'fab fa-telegram-plane', color: 'text-sky-500' },
    { name: 'Reddit', icon: 'fab fa-reddit-alien', color: 'text-orange-500' },
    { name: 'Pinterest', icon: 'fab fa-pinterest', color: 'text-red-600' },
    { name: 'Email', icon: 'fas fa-envelope', color: 'text-gray-400' },
    { name: 'Copy Link', icon: 'fas fa-link', color: 'text-gray-500' }
  ];

  useEffect(() => {
    if (isOpen) {
      const prepareImage = async () => {
        setIsPreparing(true);
        const node = document.getElementById('share-preview-card');
        if (!node) {
          setIsPreparing(false);
          return;
        }

        try {
          const dataUrl = await toJpeg(node, { quality: 0.95, cacheBust: true, pixelRatio: 2 });
          if (dataUrl) {
            const blob = await (await fetch(dataUrl)).blob();
            const file = new File([blob], 'affirmation.jpg', { type: 'image/jpeg' });
            setPreparedFile(file);
          }
        } catch (error) {
          console.error("Failed to prepare image for sharing:", error);
          setPreparedFile(null);
        } finally {
          setIsPreparing(false);
        }
      };
      prepareImage();
    }
  }, [isOpen, imageUrl, affirmationText]);

  const handleShare = async () => {
    const textToShare = `${affirmationText}\n\nShared from LIFE I AM App`;

    try {
      if (preparedFile && navigator.canShare && navigator.canShare({ files: [preparedFile] })) {
        await navigator.share({
          title: 'Daily Affirmation',
          text: affirmationText,
          files: [preparedFile],
        });
      } else if (navigator.share) {
        // Fallback to text-only sharing
        await navigator.share({ title: 'Daily Affirmation', text: textToShare });
      } else {
        // Fallback for browsers that don't support the Share API at all
        await navigator.clipboard.writeText(textToShare);
        toast({
            title: 'Copied to clipboard',
            description: 'The affirmation has been copied.',
        });
      }
    } catch (error: any) {
        if (error.name !== 'AbortError') { // AbortError means the user cancelled the share dialog
            console.error('Sharing failed:', error);
            // If any part of sharing fails, fall back to copying text to clipboard
            try {
                await navigator.clipboard.writeText(textToShare);
                toast({
                    title: 'Copied to clipboard',
                    description: 'Sharing failed, but the affirmation has been copied.',
                });
            } catch (copyError) {
                toast({
                    variant: 'destructive',
                    title: 'Action failed',
                    description: 'Could not share or copy the content at this time.',
                });
            }
        }
    }
  };


  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4">
      <div className="bg-[#1a2634] w-full max-w-md overflow-hidden rounded-md">
        <div className="p-4 border-b border-[#2a3844] flex justify-between items-center">
          <h3 className="text-xl font-medium text-white">Share Preview</h3>
          <button onClick={onClose} className="text-white/60 hover:text-white">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
        <div className="p-4">
          <div id="share-preview-container" className="w-full max-w-[270px] mx-auto">
            <div id="share-preview-card" className="relative w-full aspect-[9/16] overflow-hidden bg-gray-800 rounded-md">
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
              <button key={platform.name} onClick={handleShare} className="flex flex-col items-center justify-center p-2 rounded-md hover:bg-[#2a3844] transition-colors" disabled={isPreparing}>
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
