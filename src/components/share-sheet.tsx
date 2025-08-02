import React from 'react';

interface ShareSheetProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  affirmationText: string;
}

const ShareSheet: React.FC<ShareSheetProps> = ({ isOpen, onClose, imageUrl, affirmationText }) => {
  if (!isOpen) return null;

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
              <div className="absolute inset-0 flex items-center justify-center p-4 bg-black/30">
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
          <button
            onClick={() => {
              // Handle sharing logic here
              onClose();
            }}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-medium hover:opacity-90"
          >
            Share Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareSheet;
