
"use client";
// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useEffect } from 'react';

const App: React.FC = () => {
  const [affirmations, setAffirmations] = useState([
    {
      id: 1,
      text: 'I am worthy of love and success in all areas of my life',
      image: 'https://readdy.ai/api/search-image?query=Peaceful%20sunrise%20over%20calm%20lake%20with%20golden%20light%20reflection%2C%20serene%20nature%20scene%2C%20inspirational%20landscape%2C%20soft%20warm%20colors%2C%20centered%20composition%2C%20isolated%20on%20white%20background&width=300&height=200&seq=100&orientation=landscape',
      topic: 'Self Worth',
      frequency: 'Daily',
      active: true
    }
  ]);
  const [isPlaying, setIsPlaying] = useState<number | null>(null);
  const [audioProgress, setAudioProgress] = useState(0);
  const [volume, setVolume] = useState(1);
  const [speechSynthesis, setSpeechSynthesis] = useState<SpeechSynthesis | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setSpeechSynthesis(window.speechSynthesis);
    }
  }, []);

  let utterance: SpeechSynthesisUtterance | null = null;
  
  const handlePlayPause = (id: number) => {
    if (!speechSynthesis) return;

    if (isPlaying === id) {
      speechSynthesis.pause();
      setIsPlaying(null);
    } else {
      if (isPlaying !== null) {
        speechSynthesis.cancel();
      }
      const affirmation = affirmations.find(a => a.id === id);
      if (affirmation) {
        utterance = new SpeechSynthesisUtterance(affirmation.text);
        utterance.volume = volume;
        utterance.onend = () => {
          setIsPlaying(null);
          setAudioProgress(0);
        };
        utterance.onboundary = (event) => {
          const progress = (event.charIndex / affirmation.text.length) * 100;
          setAudioProgress(progress);
        };
        speechSynthesis.speak(utterance);
        setIsPlaying(id);
      }
    }
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
    if (utterance) {
      utterance.volume = newVolume;
    }
  };

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [newAffirmation, setNewAffirmation] = useState({
    text: '',
    image: '',
    frequency: 'Daily'
  });
  const [showImageOptions, setShowImageOptions] = useState(false);
  const [currentPlan] = useState('Free'); // Free, Empowered, Infinite
  const planLimits = {
    Free: 2,
    Empowered: 5,
    Infinite: 10
  };

  const handleAddAffirmation = () => {
    if (affirmations.length >= planLimits[currentPlan as keyof typeof planLimits]) {
      return;
    }
    if (newAffirmation.text.trim()) {
      const newId = Math.max(...affirmations.map(a => a.id), 0) + 1;
      setAffirmations([...affirmations, { ...newAffirmation, id: newId, active: true }]);
      setNewAffirmation({ text: '', image: '', frequency: 'Daily' });
      setShowAddModal(false);
    }
  };

  const handleEditAffirmation = (id: number) => {
    const affirmation = affirmations.find(a => a.id === id);
    if (affirmation) {
      setNewAffirmation(affirmation);
      setEditingId(id);
      setShowAddModal(true);
    }
  };

  const handleUpdateAffirmation = () => {
    if (editingId && newAffirmation.text.trim()) {
      setAffirmations(affirmations.map(a =>
        a.id === editingId ? { ...newAffirmation, id: editingId, active: a.active } : a
      ));
      setNewAffirmation({ text: '', image: '', frequency: 'Daily' });
      setEditingId(null);
      setShowAddModal(false);
    }
  };

  const handleDeleteAffirmation = (id: number) => {
    if (window.confirm('Are you sure you want to delete this affirmation?')) {
      setAffirmations(affirmations.filter(a => a.id !== id));
    }
  };

  const handleImageUpload = (type: string) => {
    if (type === 'camera') {
      setNewAffirmation({
        ...newAffirmation,
        image: 'https://readdy.ai/api/search-image?query=Beautiful%20nature%20scene%20with%20mountains%20and%20flowing%20river%2C%20peaceful%20landscape%2C%20inspirational%20view%2C%20soft%20natural%20lighting%2C%20centered%20composition%2C%20isolated%20on%20white%20background&width=300&height=200&seq=101&orientation=landscape'
      });
    } else {
      setNewAffirmation({
        ...newAffirmation,
        image: 'https://readdy.ai/api/search-image?query=Serene%20forest%20path%20with%20sunlight%20filtering%20through%20trees%2C%20peaceful%20nature%20walk%2C%20inspirational%20journey%2C%20soft%20green%20colors%2C%20centered%20composition%2C%20isolated%20on%20white%20background&width=300&height=200&seq=102&orientation=landscape'
      });
    }
    setShowImageOptions(false);
  };

  const canAddMore = affirmations.length < planLimits[currentPlan as keyof typeof planLimits];
  return (
    <div className="relative bg-[#1a2634] min-h-screen pb-16 text-white">
      {/* Navigation Header */}
      <div className="fixed w-full top-0 z-50 bg-[#1a2634]/90 backdrop-blur-sm border-b border-[#2a3844]">
        <div className="flex items-center justify-between px-4 py-3 mt-8">
          <a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/e3af30db-a725-4df1-9761-6abb6f1887af" data-readdy="true" className="text-white hover:text-[#00ffcc] mr-3 no-underline cursor-pointer">
            <i className="fas fa-chevron-left text-xl"></i>
          </a>
          <h1 className="text-xl font-semibold text-white">Custom Affirmations</h1>
          <div className="flex items-center gap-2 bg-[#2a3844] px-3 py-1 rounded-full">
            <i className="fas fa-crown text-amber-300 text-sm"></i>
            <span className="text-white text-sm font-medium">{currentPlan}</span>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="pt-24 pb-16 px-4">
        {/* Subscription Info Banner */}
        <div className="bg-[#2a3844] rounded-xl p-4 mb-6 border border-[#3a4854]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <i className="fas fa-info-circle text-[#00ffcc]"></i>
              <h3 className="text-white font-medium">Plan Limits</h3>
            </div>
            {currentPlan === 'Free' && (
              <button className="bg-[#00ffcc] text-[#1a2634] px-3 py-1 rounded-lg text-sm font-medium hover:bg-[#00ffcc]/80 !rounded-button cursor-pointer">
                Upgrade
              </button>
            )}
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/70 text-sm">
                {affirmations.length} of {planLimits[currentPlan as keyof typeof planLimits]} affirmations used
              </p>
              <div className="w-48 h-2 bg-[#1a2634] rounded-full mt-2 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${affirmations.length >= planLimits[currentPlan as keyof typeof planLimits] ? 'bg-red-500' : 'bg-[#00ffcc]'}`}
                  style={{ width: `${(affirmations.length / planLimits[currentPlan as keyof typeof planLimits]) * 100}%` }}
                ></div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[#00ffcc] text-2xl font-bold">{planLimits[currentPlan as keyof typeof planLimits] - affirmations.length}</p>
              <p className="text-white/60 text-xs">remaining</p>
            </div>
          </div>
        </div>
        {/* Add New Affirmation Button */}
        <div className="mb-6">
          <button
            onClick={() => canAddMore ? setShowAddModal(true) : null}
            disabled={!canAddMore}
            className={`w-full py-4 rounded-xl border-2 border-dashed flex items-center justify-center gap-3 transition-all duration-200 !rounded-button cursor-pointer ${
              canAddMore
                ? 'border-[#00ffcc]/50 text-[#00ffcc] hover:border-[#00ffcc] hover:bg-[#00ffcc]/5'
                : 'border-[#3a4854] text-white/40 cursor-not-allowed'
            }`}
          >
            <i className="fas fa-plus text-xl"></i>
            <span className="font-medium">
              {canAddMore ? 'Add New Affirmation' : 'Limit Reached - Upgrade to Add More'}
            </span>
          </button>
        </div>
        {/* Affirmations List */}
        {affirmations.length > 0 ? (
          <div className="space-y-4">
            {affirmations.map((affirmation) => (
              <div key={affirmation.id} className="bg-[#2a3844] rounded-xl overflow-hidden">
                {affirmation.image && (
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src="/car.jpg"
                      alt="Affirmation visual"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                )}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <p className="text-white text-lg font-medium italic mb-2">
                        "{affirmation.text}"
                      </p>
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <i className="fas fa-clock text-[#00ffcc]"></i>
                          <span className="text-white/70">{affirmation.frequency}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEditAffirmation(affirmation.id)}
                        className="w-8 h-8 rounded-full bg-[#1a2634] flex items-center justify-center text-white hover:bg-[#00ffcc] hover:text-[#1a2634] transition-colors duration-200 !rounded-button cursor-pointer"
                      >
                        <i className="fas fa-edit text-sm"></i>
                      </button>
                      <button
                        onClick={() => handleDeleteAffirmation(affirmation.id)}
                        className="w-8 h-8 rounded-full bg-[#1a2634] flex items-center justify-center text-white hover:bg-red-500 transition-colors duration-200 !rounded-button cursor-pointer"
                      >
                        <i className="fas fa-trash text-sm"></i>
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="relative flex items-center gap-2">
                        <button
                          onClick={() => handlePlayPause(affirmation.id)}
                          className={`w-8 h-8 rounded-full bg-[#1a2634] flex items-center justify-center text-white hover:bg-[#00ffcc] hover:text-[#1a2634] transition-colors duration-200 !rounded-button cursor-pointer ${isPlaying === affirmation.id ? 'bg-[#00ffcc] text-[#1a2634] animate-pulse' : ''}`}
                        >
                          <i className={`fas ${isPlaying === affirmation.id ? 'fa-pause' : 'fa-play'} text-sm`}></i>
                        </button>
                        {isPlaying === affirmation.id && (
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-1 bg-[#2a3844] rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#00ffcc] transition-all duration-300"
                                style={{ width: `${audioProgress}%` }}
                              ></div>
                            </div>
                            <div className="relative group">
                              <button className="w-6 h-6 rounded-full bg-[#1a2634] flex items-center justify-center text-white hover:bg-[#00ffcc] hover:text-[#1a2634] transition-colors duration-200 !rounded-button">
                                <i className="fas fa-volume-up text-xs"></i>
                              </button>
                              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-[#2a3844] p-2 rounded-lg">
                                <input
                                  type="range"
                                  min="0"
                                  max="1"
                                  step="0.1"
                                  value={volume}
                                  onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                                  className="w-24 accent-[#00ffcc]"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      <button className="w-8 h-8 rounded-full bg-[#1a2634] flex items-center justify-center text-white hover:bg-[#00ffcc] hover:text-[#1a2634] transition-colors duration-200 !rounded-button cursor-pointer">
                        <i className="fas fa-share-alt text-sm"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {/* Upgrade Plan Card */}
            <div className="bg-gradient-to-r from-[#2a3844] to-[#1f2937] rounded-xl p-6 border border-[#3a4854] mb-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Upgrade to Premium</h3>
                  <p className="text-white/70 text-sm mb-4">Get unlimited affirmations and exclusive features</p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-white/70">
                      <i className="fas fa-check-circle text-[#00ffcc]"></i>
                      <span>Unlimited affirmations</span>
                    </li>
                    <li className="flex items-center gap-2 text-white/70">
                      <i className="fas fa-check-circle text-[#00ffcc]"></i>
                      <span>Custom scheduling</span>
                    </li>
                    <li className="flex items-center gap-2 text-white/70">
                      <i className="fas fa-check-circle text-[#00ffcc]"></i>
                      <span>Priority support</span>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col items-end">
                  <div className="bg-amber-300/20 rounded-full px-3 py-1 mb-2">
                    <i className="fas fa-crown text-amber-300 mr-1"></i>
                    <span className="text-amber-300 text-sm font-medium">Premium</span>
                  </div>
                </div>
              </div>
              <a
                href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/0bd46dc1-700f-40e3-9575-7eb0cf6e6d96"
                data-readdy="true"
                className="block w-full bg-gradient-to-r from-amber-400 to-amber-300 text-[#1a2634] py-3 rounded-xl font-medium text-center hover:from-amber-300 hover:to-amber-200 transition-all duration-200 !rounded-button no-underline"
              >
                Upgrade Now
                <i className="fas fa-arrow-right ml-2"></i>
              </a>
            </div>
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#2a3844] flex items-center justify-center">
              <i className="fas fa-heart text-[#00ffcc] text-3xl"></i>
            </div>
            <h3 className="text-white text-xl font-medium mb-2">Create Your First Affirmation</h3>
            <p className="text-white/60 mb-6">Start your journey with personalized affirmations that resonate with your goals and dreams.</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-[#00ffcc] text-[#1a2634] px-8 py-3 rounded-xl font-medium hover:bg-[#00ffcc]/80 !rounded-button cursor-pointer"
            >
              <i className="fas fa-plus mr-2"></i>
              Create Affirmation
            </button>
          </div>
        )}
      </div>
      {/* Add/Edit Affirmation Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center px-4 pt-16">
          <div className="bg-[#1a2634] rounded-2xl w-full max-w-md max-h-[85vh] overflow-hidden">
            <div className="p-4 border-b border-[#2a3844] flex justify-between items-center">
              <h3 className="text-xl font-medium text-white">
                {editingId ? 'Edit Affirmation' : 'Create New Affirmation'}
              </h3>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingId(null);
                  setNewAffirmation({ text: '', image: '', frequency: 'Daily' });
                }}
                className="text-white/60 hover:text-white cursor-pointer"
              >
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            <div className="p-4 overflow-y-auto max-h-[70vh]">
              {/* Text Input */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-white mb-2">
                  Affirmation Text <span className="text-red-400">*</span>
                </label>
                <textarea
                  value={newAffirmation.text}
                  onChange={(e) => setNewAffirmation({ ...newAffirmation, text: e.target.value })}
                  placeholder="I am worthy of love and success..."
                  className="w-full bg-[#2a3844] text-white placeholder-white/50 rounded-xl py-3 px-4 border-none focus:ring-2 focus:ring-[#00ffcc] resize-none"
                  rows={4}
                />
                <div className="flex items-center justify-between mt-1">
                  <p className="text-white/40 text-xs">{newAffirmation.text.length}/200 characters</p>
                  <button
                    className="flex items-center gap-2 text-xs text-[#00ffcc] hover:text-[#00ffcc]/80 transition-colors duration-200 !rounded-button cursor-pointer"
                    onClick={() => {
                      setNewAffirmation({
                        ...newAffirmation,
                        text: "I am capable of achieving great things and deserve all the success that comes my way"
                      });
                    }}
                  >
                    <i className="fas fa-magic w-5 h-5 flex items-center justify-center"></i>
                    <span>AI Suggestion</span>
                  </button>
                </div>
              </div>
              {/* Image Section */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-white mb-2">Attach Image (Optional)</label>
                {newAffirmation.image ? (
                  <div className="relative">
                    <img
                      src={newAffirmation.image}
                      alt="Preview"
                      className="w-full h-32 object-cover rounded-xl"
                    />
                    <button
                      onClick={() => setNewAffirmation({ ...newAffirmation, image: '' })}
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-red-500 flex items-center justify-center text-white text-xs hover:bg-red-600 !rounded-button cursor-pointer"
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                ) : (
                  <div className="relative">
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setNewAffirmation({ ...newAffirmation, image: reader.result as string });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      <button
                        className="w-full py-8 border-2 border-dashed border-[#3a4854] rounded-xl flex flex-col items-center justify-center text-white/60 hover:border-[#00ffcc]/50 hover:text-[#00ffcc] transition-colors duration-200 !rounded-button cursor-pointer"
                      >
                        <i className="fas fa-images text-2xl mb-2"></i>
                        <span>Upload Image</span>
                      </button>
                    </div>
                    {showImageOptions && (
                      <div className="absolute top-full left-0 right-0 mt-2 bg-[#2a3844] rounded-xl border border-[#3a4854] overflow-hidden z-10">
                        <button
                          onClick={() => handleImageUpload('camera')}
                          className="w-full p-3 text-left text-white hover:bg-[#1a2634] flex items-center gap-3 cursor-pointer"
                        >
                          <i className="fas fa-camera text-[#00ffcc]"></i>
                          <span>Take Photo</span>
                        </button>
                        <button
                          onClick={() => handleImageUpload('gallery')}
                          className="w-full p-3 text-left text-white hover:bg-[#1a2634] flex items-center gap-3 cursor-pointer"
                        >
                          <i className="fas fa-images text-[#00ffcc]"></i>
                          <span>Choose from Gallery</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
              {/* Frequency Info */}
              <div className="mb-6">
                <div className="bg-[#2a3844] rounded-xl p-4">
                  <div className="flex items-center gap-2 text-white/70">
                    <i className="fas fa-info-circle text-[#00ffcc]"></i>
                    <p className="text-sm">Frequency will follow your dashboard schedule settings</p>
                  </div>
                </div>
              </div>
              {/* Preview Section */}
              {newAffirmation.text && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-white mb-2">Preview</label>
                  <div className="bg-[#2a3844] rounded-xl p-4 border border-[#3a4854]">
                    {newAffirmation.image && (
                      <img
                        src={newAffirmation.image}
                        alt="Preview"
                        className="w-full h-24 object-cover rounded-lg mb-3"
                      />
                    )}
                    <p className="text-white italic">"{newAffirmation.text}"</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-white/60">
                      <span><i className="fas fa-clock mr-1"></i>{newAffirmation.frequency}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            {/* Action Buttons */}
            <div className="p-4 border-t border-[#2a44] flex space-x-3">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingId(null);
                  setNewAffirmation({ text: '', image: '', frequency: 'Daily' });
                }}
                className="flex-1 py-3 bg-[#2a3844] text-white rounded-xl font-medium hover:bg-[#2a3844]/80 !rounded-button cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={editingId ? handleUpdateAffirmation : handleAddAffirmation}
                disabled={!newAffirmation.text.trim()}
                className={`flex-1 py-3 rounded-xl font-medium !rounded-button cursor-pointer ${
                  newAffirmation.text.trim()
                    ? 'bg-[#00ffcc] text-[#1a2634] hover:bg-[#00ffcc]/80'
                    : 'bg-[#3a4854] text-white/40 cursor-not-allowed'
                }`}
              >
                {editingId ? 'Update' : 'Save & Activate'}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#1a2634] border-t border-[#2a44] px-4 py-2 z-40">
        <div className="flex justify-around items-center">
          <a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/2aa15a8b-11dd-4489-b816-04063eb9ee56" data-readdy="true" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-home text-xl mb-1"></i>
            <span className="text-xs font-bold">Home</span>
          </a>
          <a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/8bbc2bb1-c82f-46b7-abb5-b5f6b2e7c6b6" data-readdy="true" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-chart-bar text-xl mb-1"></i>
            <span className="text-xs font-bold">Dashboard</span>
          </a>
          <a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/0bd46dc1-700f-40e3-9575-7eb0cf6e6d96" data-readdy="true" className="flex flex-col items-center py-2 text-amber-300 hover:text-amber-300/60 transition-colors duration-200 no-underline">
            <i className="fas fa-crown text-xl mb-1 drop-shadow-[0_0_3px_rgba(251,191,36,0.7)]"></i>
            <span className="text-xs drop-shadow-[0_0_3px_rgba(251,191,36,0.7)]">Premium</span>
          </a>
          <a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/75199fcb-7e70-4b4a-af99-56265cf68735" data-readdy="true" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-route text-xl mb-1"></i>
            <span className="text-xs font-bold">Journey</span>
          </a>
          <a href="https://readdy.ai/home/0252934e-bcb1-4280-a23a-9c98d293493e/1e866a5c-f972-412f-83c3-0e1eb30f7440" data-readdy="true" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-users text-xl mb-1"></i>
            <span className="text-xs font-bold">Community</span>
          </a>
        </div>
      </div>
    </div>
  );
};
export default App;

    