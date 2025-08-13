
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
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [isPreparing, setIsPreparing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const generateImage = async () => {
        const node = document.getElementById('share-preview-card');
        if (!node) {
          console.error("Share preview card not found");
          return;
        }
        setIsPreparing(true);
        try {
          const dataUrl = await toJpeg(node, { quality: 0.95, cacheBust: true, pixelRatio: 2 });
          if (!dataUrl) {
            throw new Error('Failed to create image.');
          }
          setImageDataUrl(dataUrl);
        } catch (e) {
          console.error("Failed to generate image for sharing:", e);
          toast({
            variant: 'destructive',
            title: 'Sharing preparation failed',
            description: 'Could not generate the image. Please try again.',
          });
        } finally {
          setIsPreparing(false);
        }
      };
      
      // Delay generation slightly to ensure the component is fully rendered
      setTimeout(generateImage, 100);
    }
  }, [isOpen, imageUrl, affirmationText, toast]);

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

  const handleShare = async () => {
    if (isPreparing || !imageDataUrl) {
      toast({
        title: 'Please wait',
        description: 'Preparing your image for sharing...',
      });
      return;
    }

    const textToShare = `${affirmationText}\n\nShared from LIFE I AM App`;
    
    try {
      const blob = await (await fetch(imageDataUrl)).blob();
      const file = new File([blob], 'affirmation.jpg', { type: 'image/jpeg' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'Daily Affirmation',
          text: affirmationText,
          files: [file],
        });
      } else if (navigator.share) {
        // Fallback to text sharing if file sharing is not supported.
        await navigator.share({ title: 'Daily Affirmation', text: textToShare });
      } else {
        // Fallback to clipboard if share API is not supported
        await navigator.clipboard.writeText(textToShare);
        toast({
            title: 'Copied to clipboard',
            description: 'The affirmation has been copied.',
        });
      }
    } catch (error: any) {
        if (error.name !== 'AbortError') {
            console.error('Sharing failed:', error);
            try {
                // Final fallback to clipboard on any error
                await navigator.clipboard.writeText(textToShare);
                toast({
                    title: 'Copied to clipboard',
                    description: 'Sharing failed, but the affirmation has been copied.',
                });
            } catch (copyError) {
                toast({
                    variant: 'destructive',
                    title: 'Sharing failed',
                    description: 'Could not share or copy at this time.',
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
