
"use client";
// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const App: React.FC = () => {
  const [selectedDuration, setSelectedDuration] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentExercise, setCurrentExercise] = useState<any>(null);
  const [timer, setTimer] = useState<number>(0);
  const [maxTime, setMaxTime] = useState<number>(0);
  const [breathPhase, setBreathPhase] = useState<string>('inhale');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showToast, setShowToast] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('');
  const [showInfoModal, setShowInfoModal] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('favoriteBreathingExercises');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const toggleFavorite = (exerciseId: string) => {
    const newFavorites = favorites.includes(exerciseId)
      ? favorites.filter(id => id !== exerciseId)
      : [...favorites, exerciseId];
    setFavorites(newFavorites);
    localStorage.setItem('favoriteBreathingExercises', JSON.stringify(newFavorites));
    const message = favorites.includes(exerciseId)
      ? 'Removed from favorites'
      : 'Added to favorites';
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const startExercise = (exercise: any) => {
    setCurrentExercise(exercise);
    setMaxTime(parseInt(exercise.duration) * 60);
    setTimer(0);
    setBreathPhase('inhale');
    setIsPlaying(true);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      setTimer(prev => {
        const newTime = prev + 1;
        if (newTime >= maxTime) {
          if (timerRef.current) clearInterval(timerRef.current);
          setIsPlaying(false);
          return maxTime;
        }
        // Update breath phase based on the pattern
        const pattern = exercise.pattern.split('-');
        const inhaleTime = parseInt(pattern[0]);
        const holdTime = pattern.length > 2 ? parseInt(pattern[1]) : 0;
        const exhaleTime = pattern.length > 2 ? parseInt(pattern[2]) : parseInt(pattern[1]);
        const holdAfterExhaleTime = pattern.length > 3 ? parseInt(pattern[3]) : 0;
        const cycleTime = inhaleTime + holdTime + exhaleTime + holdAfterExhaleTime;
        const timeInCycle = newTime % cycleTime;
        if (timeInCycle < inhaleTime) {
          setBreathPhase('inhale');
        } else if (timeInCycle < inhaleTime + holdTime) {
          setBreathPhase('hold');
        } else if (timeInCycle < inhaleTime + holdTime + exhaleTime) {
          setBreathPhase('exhale');
        } else {
          setBreathPhase('hold after exhale');
        }
        return newTime;
      });
    }, 1000);
  };

  const pauseExercise = () => {
    setIsPlaying(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const resumeExercise = () => {
    setIsPlaying(true);
    timerRef.current = setInterval(() => {
      setTimer(prev => {
        const newTime = prev + 1;
        if (newTime >= maxTime) {
          if (timerRef.current) clearInterval(timerRef.current);
          setIsPlaying(false);
          return maxTime;
        }
        // Update breath phase based on the pattern
        const pattern = currentExercise.pattern.split('-');
        const inhaleTime = parseInt(pattern[0]);
        const holdTime = pattern.length > 2 ? parseInt(pattern[1]) : 0;
        const exhaleTime = pattern.length > 2 ? parseInt(pattern[2]) : parseInt(pattern[1]);
        const holdAfterExhaleTime = pattern.length > 3 ? parseInt(pattern[3]) : 0;
        const cycleTime = inhaleTime + holdTime + exhaleTime + holdAfterExhaleTime;
        const timeInCycle = newTime % cycleTime;
        if (timeInCycle < inhaleTime) {
          setBreathPhase('inhale');
        } else if (timeInCycle < inhaleTime + holdTime) {
          setBreathPhase('hold');
        } else if (timeInCycle < inhaleTime + holdTime + exhaleTime) {
          setBreathPhase('exhale');
        } else {
          setBreathPhase('hold after exhale');
        }
        return newTime;
      });
    }, 1000);
  };

  const stopExercise = () => {
    setIsPlaying(false);
    setCurrentExercise(null);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Indian Pranayama data
  const indianPranayama = [
    {
      id: 'anulom-vilom',
      name: 'Anulom Vilom',
      category: 'Balance',
      duration: '5 min',
      pattern: '4-4-4-0',
      description: 'Alternate nostril breathing for mental balance and clarity',
      benefits: ['Balances nervous system', 'Improves concentration', 'Reduces stress', 'Enhances mental clarity'],
      image: 'https://readdy.ai/api/search-image?query=Sacred%20geometric%20mandala%20pattern%20in%20golden%20and%20orange%20hues%2C%20traditional%20Indian%20spiritual%20design%2C%20peaceful%20meditation%20atmosphere%2C%20intricate%20details%2C%20balanced%20composition%2C%20isolated%20on%20white%20background%2C%20pranayama%20visualization&width=120&height=120&seq=12&orientation=squarish'
    },
    {
      id: 'kapalabhati',
      name: 'Kapalabhati',
      category: 'Cleansing',
      duration: '1 min',
      pattern: '1-0-1',
      description: 'Skull shining breath for purification and energy',
      benefits: ['Cleanses respiratory system', 'Improves digestion', 'Increases energy', 'Purifies mind'],
      image: 'https://readdy.ai/api/search-image?query=Bright%20golden%20sunburst%20pattern%20with%20radiating%20energy%20waves%2C%20cleansing%20light%20visualization%2C%20traditional%20yoga%20symbolism%2C%20vibrant%20spiritual%20design%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20pranayama%20energy&width=120&height=120&seq=13&orientation=squarish'
    },
    {
      id: 'bhastrika',
      name: 'Bhastrika',
      category: 'Energy',
      duration: '1 min',
      pattern: '2-0-2',
      description: 'Bellows breath for generating internal heat and energy',
      benefits: ['Increases metabolic rate', 'Generates internal heat', 'Boosts energy levels', 'Improves circulation'],
      image: 'https://readdy.ai/api/search-image?query=Dynamic%20fire%20pattern%20with%20flowing%20flames%20in%20red%20and%20orange%2C%20powerful%20energy%20visualization%2C%20traditional%20bellows%20symbolism%2C%20intense%20spiritual%20design%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20pranayama%20fire%20energy&width=120&height=120&seq=14&orientation=squarish'
    },
    {
      id: 'bhramari',
      name: 'Bhramari',
      category: 'Calming',
      duration: '3 min',
      pattern: '4-0-6',
      description: 'Humming bee breath for calming the mind and reducing stress',
      benefits: ['Reduces stress and anxiety', 'Calms nervous system', 'Improves concentration', 'Enhances memory'],
      image: 'https://readdy.ai/api/search-image?query=Gentle%20honeybee%20with%20golden%20geometric%20patterns%2C%20soothing%20hexagonal%20design%2C%20peaceful%20meditation%20symbolism%2C%20soft%20yellow%20and%20amber%20colors%2C%20calming%20atmosphere%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20bee%20breath%20visualization&width=120&height=120&seq=15&orientation=squarish'
    },
    {
      id: 'ujjayi-pranayama',
      name: 'Ujjayi Pranayama',
      category: 'Focus',
      duration: '5 min',
      pattern: '5-0-5',
      description: 'Victorious breath for inner focus and strength',
      benefits: ['Builds inner strength', 'Improves focus', 'Generates internal heat', 'Calms mind'],
      image: 'https://readdy.ai/api/search-image?query=Majestic%20ocean%20wave%20pattern%20in%20deep%20blue%20with%20golden%20accents%2C%20victorious%20breath%20symbolism%2C%20powerful%20yet%20peaceful%20design%2C%20traditional%20yoga%20elements%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20ujjayi%20pranayama%20visualization&width=120&height=120&seq=16&orientation=squarish'
    },
    {
      id: 'sheetali',
      name: 'Sheetali',
      category: 'Cooling',
      duration: '2 min',
      pattern: '4-0-6',
      description: 'Cooling breath through curled tongue for reducing body heat',
      benefits: ['Cools body temperature', 'Reduces pitta dosha', 'Calms mind', 'Reduces thirst'],
      image: 'https://readdy.ai/api/search-image?query=Cool%20blue%20lotus%20flower%20with%20crystalline%20ice%20patterns%2C%20cooling%20breath%20visualization%2C%20serene%20aquatic%20elements%2C%20refreshing%20spiritual%20design%2C%20peaceful%20atmosphere%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20sheetali%20pranayama&width=120&height=120&seq=17&orientation=squarish'
    },
    {
      id: 'sheetkari',
      name: 'Sheetkari',
      category: 'Cooling',
      duration: '2 min',
      pattern: '4-0-6',
      description: 'Hissing breath for cooling and calming the system',
      benefits: ['Reduces body heat', 'Calms nervous system', 'Improves digestion', 'Reduces blood pressure'],
      image: 'https://readdy.ai/api/search-image?query=Elegant%20silver%20and%20blue%20wave%20pattern%20with%20cooling%20mist%20effects%2C%20gentle%20hissing%20visualization%2C%20tranquil%20water%20elements%2C%20soothing%20spiritual%20design%2C%20peaceful%20atmosphere%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20sheetkari%20pranayama&width=120&height=120&seq=18&orientation=squarish'
    },
    {
      id: 'surya-bhedana',
      name: 'Surya Bhedana',
      category: 'Energizing',
      duration: '2 min',
      pattern: '4-4-4-0',
      description: 'Right nostril breathing for increasing solar energy',
      benefits: ['Increases body heat', 'Boosts energy', 'Improves digestion', 'Enhances focus'],
      image: 'https://readdy.ai/api/search-image?query=Radiant%20sun%20mandala%20with%20golden%20rays%20and%20warm%20orange%20gradients%2C%20solar%20energy%20visualization%2C%20traditional%20Hindu%20sun%20symbolism%2C%20energizing%20spiritual%20design%2C%20powerful%20atmosphere%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20surya%20bhedana%20pranayama&width=120&height=120&seq=19&orientation=squarish'
    },
    {
      id: 'chandra-bhedana',
      name: 'Chandra Bhedana',
      category: 'Cooling',
      duration: '2 min',
      pattern: '4-4-4-0',
      description: 'Left nostril breathing for increasing lunar energy',
      benefits: ['Cools the body', 'Calms mind', 'Reduces stress', 'Balances emotions'],
      image: 'https://readdy.ai/api/search-image?query=Serene%20crescent%20moon%20with%20silver%20and%20blue%20ethereal%20patterns%2C%20lunar%20energy%20visualization%2C%20traditional%20Hindu%20moon%20symbolism%2C%20calming%20spiritual%20design%2C%20peaceful%20atmosphere%2C%20centered%20composition%2C%20isolated%20on%20white%20background%2C%20chandra%20bhedana%20pranayama&width=120&height=120&seq=20&orientation=squarish'
    }
  ];

  // Breathing exercises data
  const breathingExercises = [
    {
      id: 'box-breathing',
      name: 'Box Breathing',
      category: 'Stress Relief',
      duration: '5 min',
      pattern: '4-4-4-4',
      description: 'Equal inhale, hold, exhale, and hold for stress relief and focus',
      benefits: ['Reduces stress', 'Improves concentration', 'Regulates blood pressure'],
      image: 'https://readdy.ai/api/search-image?query=Serene%20blue%20square%20pattern%20with%20soft%20gradient%2C%20minimalist%20geometric%20design%2C%20calming%20atmosphere%2C%20centered%20composition%2C%20professional%20illustration%2C%20isolated%20on%20white%20background%2C%20breathing%20exercise%20visualization&width=120&height=120&seq=1&orientation=squarish'
    },
    {
      id: '4-7-8',
      name: '4-7-8 Breathing',
      category: 'Sleep',
      duration: '10 min',
      pattern: '4-7-8',
      description: 'Inhale for 4, hold for 7, exhale for 8 to promote relaxation',
      benefits: ['Helps fall asleep faster', 'Reduces anxiety', 'Manages cravings'],
      image: 'https://readdy.ai/api/search-image?query=Peaceful%20blue%20and%20purple%20spiral%20pattern%2C%20gentle%20gradient%20flow%2C%20dreamy%20atmosphere%2C%20centered%20composition%2C%20professional%20illustration%2C%20isolated%20on%20white%20background%2C%20sleep%20breathing%20technique%20visualization&width=120&height=120&seq=2&orientation=squarish'
    },
    {
      id: 'diaphragmatic',
      name: 'Diaphragmatic Breathing',
      category: 'Relaxation',
      duration: '15 min',
      pattern: '4-0-6',
      description: 'Deep belly breathing to engage the diaphragm fully',
      benefits: ['Strengthens diaphragm', 'Decreases oxygen demand', 'Slows breathing rate'],
      image: 'https://readdy.ai/api/search-image?query=Gentle%20wave%20pattern%20in%20soft%20teal%2C%20flowing%20organic%20design%2C%20peaceful%20atmosphere%2C%20centered%20composition%2C%20professional%20illustration%2C%20isolated%20on%20white%20background%2C%20diaphragm%20breathing%20visualization&width=120&height=120&seq=3&orientation=squarish'
    },
    {
      id: 'alternate-nostril',
      name: 'Alternate Nostril Breathing',
      category: 'Focus',
      duration: '10 min',
      pattern: '4-4-4-0',
      description: 'Balancing breath that alternates between nostrils',
      benefits: ['Improves focus', 'Balances left and right brain', 'Calms nervous system'],
      image: 'https://readdy.ai/api/search-image?query=Balanced%20yin%20yang%20inspired%20design%20in%20soft%20orange%20and%20blue%2C%20harmonious%20pattern%2C%20centered%20composition%2C%20professional%20illustration%2C%20isolated%20on%20white%20background%2C%20nostril%20breathing%20technique%20visualization&width=120&height=120&seq=4&orientation=squarish'
    },
    {
      id: 'ujjayi',
      name: 'Ujjayi Breathing',
      category: 'Energy',
      duration: '15 min',
      pattern: '5-0-5',
      description: 'Ocean breath with slight constriction at the back of the throat',
      benefits: ['Increases oxygen', 'Builds internal heat', 'Enhances concentration'],
      image: 'https://readdy.ai/api/search-image?query=Ocean%20wave%20pattern%20in%20vibrant%20blue%2C%20flowing%20dynamic%20design%2C%20energetic%20atmosphere%2C%20centered%20composition%2C%20professional%20illustration%2C%20isolated%20on%20white%20background%2C%20ujjayi%20breath%20visualization&width=120&height=120&seq=5&orientation=squarish'
    },
    {
      id: 'wim-hof',
      name: 'Wim Hof Method',
      category: 'Energy',
      duration: '15 min',
      pattern: '2-0-2',
      description: 'Powerful breathing technique with rapid inhales and exhales',
      benefits: ['Boosts immune system', 'Increases energy', 'Improves cold tolerance'],
      image: 'https://readdy.ai/api/search-image?query=Icy%20blue%20geometric%20pattern%20with%20sharp%20peaks%2C%20dynamic%20energetic%20design%2C%20invigorating%20atmosphere%2C%20centered%20composition%2C%20professional%20illustration%2C%20isolated%20on%20white%20background%2C%20wim%20hof%20method%20visualization&width=120&height=120&seq=6&orientation=squarish'
    },
    {
      id: 'coherent',
      name: 'Coherent Breathing',
      category: 'Relaxation',
      duration: '10 min',
      pattern: '5-0-5',
      description: 'Balanced breathing at about 5 breaths per minute',
      benefits: ['Balances autonomic system', 'Reduces stress', 'Improves HRV'],
      image: 'https://readdy.ai/api/search-image?query=Harmonious%20green%20circular%20pattern%20with%20gentle%20rhythm%2C%20balanced%20design%2C%20peaceful%20atmosphere%2C%20centered%20composition%2C%20professional%20illustration%2C%20isolated%20on%20white%20background%2C%20coherent%20breathing%20visualization&width=120&height=120&seq=7&orientation=squarish'
    },
    {
      id: 'breath-of-fire',
      name: 'Breath of Fire',
      category: 'Energy',
      duration: '5 min',
      pattern: '1-0-1',
      description: 'Rapid breathing through the nose with active exhales',
      benefits: ['Energizes body and mind', 'Strengthens core', 'Clears toxins'],
      image: 'https://readdy.ai/api/search-image?query=Fiery%20orange%20and%20red%20spiral%20pattern%2C%20dynamic%20energetic%20design%2C%20vibrant%20atmosphere%2C%20centered%20composition%2C%20professional%20illustration%2C%20isolated%20on%20white%20background%2C%20breath%20of%20fire%20visualization&width=120&height=120&seq=8&orientation=squarish'
    },
    {
      id: 'sitali',
      name: 'Sitali Breath',
      category: 'Cooling',
      duration: '5 min',
      pattern: '4-0-6',
      description: 'Cooling breath with inhale through curled tongue',
      benefits: ['Cools the body', 'Reduces anxiety', 'Relieves thirst'],
      image: 'https://readdy.ai/api/search-image?query=Cool%20blue%20and%20white%20spiral%20pattern%2C%20refreshing%20design%2C%20calming%20atmosphere%2C%20centered%20composition%2C%20professional%20illustration%2C%20isolated%20on%20white%20background%2C%20cooling%20breath%20visualization&width=120&height=120&seq=9&orientation=squarish'
    }
  ];

  // Combine all exercises for filtering
  const allExercises = [...indianPranayama, ...breathingExercises];

  // Filter exercises based on duration, category, and search query
  const filteredPranayama = indianPranayama.filter(exercise => {
    // Duration filter
    if (selectedDuration !== 'all') {
      const exerciseDuration = exercise.duration.split(' ')[0];
      if (exerciseDuration !== selectedDuration) return false;
    }
    // Category filter
    if (selectedCategory !== 'all' && exercise.category !== selectedCategory) {
      return false;
    }
    // Search query filter
    if (searchQuery && !exercise.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !exercise.description.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  const filteredExercises = breathingExercises.filter(exercise => {
    // Duration filter
    if (selectedDuration !== 'all') {
      const exerciseDuration = exercise.duration.split(' ')[0];
      if (exerciseDuration !== selectedDuration) return false;
    }
    // Category filter
    if (selectedCategory !== 'all' && exercise.category !== selectedCategory) {
      return false;
    }
    // Search query filter
    if (searchQuery && !exercise.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !exercise.description.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  // Get unique categories from all exercises
  const categories = Array.from(new Set(allExercises.map(exercise => exercise.category)));

  return (
    <div className="bg-gradient-to-b from-gray-900 to-gray-800 min-h-screen text-gray-100">
      {/* Navigation Bar */}
      <div className="fixed w-full top-0 z-50 bg-gray-800/80 backdrop-blur-sm border-b border-gray-700 shadow-md">
        <div className="flex justify-between items-center px-4 md:px-6 py-3">
          <div className="flex items-center">
            <button className="text-gray-300 mr-3 cursor-pointer">
              <i className="fas fa-arrow-left text-xl"></i>
            </button>
            <div className="text-lg font-semibold text-white">Breathing Dashboard</div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowInfoModal(true)}
              className="text-gray-300 hover:text-blue-400 cursor-pointer"
            >
              <i className="fas fa-info-circle text-xl"></i>
            </button>
            <button className="text-gray-300 hover:text-blue-400 cursor-pointer">
              <i className="fas fa-ellipsis-v text-xl"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-24 md:pt-24 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Filter Section */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row md:flex-wrap md:items-center gap-4">
            <div className="flex-shrink-0">
              <h3 className="text-white/70 text-sm mb-2">Duration</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedDuration('all')}
                  className={`px-3 py-2 ${selectedDuration === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-300'} rounded-full text-sm whitespace-nowrap shadow-md !rounded-button`}
                >
                  All
                </button>
                {['1', '2', '3', '5', '10', '15'].map(duration => (
                  <button
                    key={duration}
                    onClick={() => setSelectedDuration(duration)}
                    className={`px-3 py-2 ${selectedDuration === duration ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-300'} rounded-full text-sm whitespace-nowrap shadow-sm !rounded-button`}
                  >
                    {duration} min
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-shrink-0">
              <h3 className="text-white/70 text-sm mb-2">Category</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3 py-2 ${selectedCategory === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-300'} rounded-full text-sm whitespace-nowrap shadow-sm !rounded-button`}
                >
                  All
                </button>
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-2 ${selectedCategory === category ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-300'} rounded-full text-sm whitespace-nowrap shadow-sm !rounded-button`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6 max-w-xl">
          <input
            type="text"
            placeholder="Search breathing exercises..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800 text-gray-100 placeholder-gray-400 rounded-xl py-3 px-4 pr-10 border border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-md"
          />
          <i className="fas fa-search absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">

                {/* Featured Exercise */}
                <div className="mb-8">
                  <div className="relative h-48 md:h-64 rounded-xl overflow-hidden shadow-lg">
                    <img
                      src="https://readdy.ai/api/search-image?query=Peaceful%20mountain%20landscape%20with%20person%20meditating%2C%20morning%20mist%2C%20serene%20atmosphere%2C%20soft%20sunlight%2C%20breathing%20exercise%20visualization%2C%20professional%20photography%2C%20calming%20nature%20scene%2C%20mindfulness%20practice&width=375&height=192&seq=10&orientation=landscape"
                      alt="Featured Breathing Exercise"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4 md:p-6">
                      <span className="text-xs bg-blue-500/80 text-white px-2 py-1 rounded-full inline-block mb-2 w-fit">Featured</span>
                      <h2 className="text-white text-xl md:text-2xl font-medium mb-1">Mindful Breathing</h2>
                      <p className="text-white/80 text-sm md:text-base">Reduce stress and anxiety with guided breathing</p>
                    </div>
                    <button
                      onClick={() => startExercise(breathingExercises[0])}
                      className="absolute right-4 bottom-4 w-12 h-12 md:w-14 md:h-14 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-lg !rounded-button"
                    >
                      <i className="fas fa-play text-lg"></i>
                    </button>
                  </div>
                </div>
                
                {/* Breathing Techniques Section */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-white font-medium text-xl">Breathing Techniques</h3>
                  </div>
                  {filteredExercises.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredExercises.map(exercise => (
                        <div key={exercise.id} className="bg-gray-800 p-4 rounded-xl hover:bg-gray-700 transition-colors shadow-md border border-gray-700">
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 shadow-sm">
                              <img
                                src={exercise.image}
                                alt={exercise.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-white font-medium">{exercise.name}</h4>
                              <p className="text-white/70 text-xs">{exercise.pattern} • {exercise.duration}</p>
                              <p className="text-white/60 text-xs mt-1">{exercise.description}</p>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                              <button
                                onClick={() => startExercise(exercise)}
                                className="bg-blue-500 text-white w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium shadow-sm hover:bg-blue-600 !rounded-button"
                              >
                                <i className="fas fa-play"></i>
                              </button>
                              <button
                                onClick={() => toggleFavorite(exercise.id)}
                                className={`text-xl !rounded-button ${
                                  favorites.includes(exercise.id) ? 'text-blue-500' : 'text-gray-400 hover:text-blue-500'
                                }`}
                              >
                                <i className={`${favorites.includes(exercise.id) ? 'fas' : 'far'} fa-heart`}></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-gray-800 p-6 rounded-xl text-center shadow-sm border border-gray-700">
                      <i className="fas fa-search text-4xl text-white/30 mb-3"></i>
                      <p className="text-white/70">No breathing exercises found matching your filters.</p>
                      <button
                        onClick={() => {
                          setSelectedDuration('all');
                          setSelectedCategory('all');
                          setSearchQuery('');
                        }}
                        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm hover:bg-blue-600 !rounded-button"
                      >
                        Clear Filters
                      </button>
                    </div>
                  )}
                </div>

            </div>
            
            <div className="lg:col-span-1">
                {/* Indian Pranayama Section */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-white font-medium text-xl">Indian Pranayama</h3>
                  </div>
                  {filteredPranayama.length > 0 ? (
                    <div className="space-y-4">
                      {filteredPranayama.map(exercise => (
                        <div key={exercise.id} className="bg-gray-800 p-4 rounded-xl hover:bg-gray-700 transition-colors shadow-md border border-gray-700">
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 shadow-sm">
                              <img
                                src={exercise.image}
                                alt={exercise.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-white font-medium">{exercise.name}</h4>
                              <p className="text-white/70 text-xs">{exercise.pattern} • {exercise.duration}</p>
                              <p className="text-white/60 text-xs mt-1">{exercise.description}</p>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <button
                                  onClick={() => startExercise(exercise)}
                                  className="bg-blue-500 text-white w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium shadow-sm hover:bg-blue-600 !rounded-button"
                                >
                                  <i className="fas fa-play"></i>
                                </button>
                                <button
                                  onClick={() => toggleFavorite(exercise.id)}
                                  className={`text-xl !rounded-button ${
                                    favorites.includes(exercise.id) ? 'text-blue-500' : 'text-gray-400 hover:text-blue-500'
                                  }`}
                                >
                                  <i className={`${favorites.includes(exercise.id) ? 'fas' : 'far'} fa-heart`}></i>
                                </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-gray-800 p-6 rounded-xl text-center shadow-sm border border-gray-700">
                      <i className="fas fa-search text-4xl text-white/30 mb-3"></i>
                      <p className="text-white/70">No pranayama exercises found matching your filters.</p>
                    </div>
                  )}
                </div>
            </div>
        </div>

      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#1a2634] border-t border-[#2a3844] px-4 py-2 z-40 md:hidden">
        <div className="flex justify-around items-center">
          <Link href="/" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-home text-xl mb-1"></i>
            <span className="text-xs font-bold">Home</span>
          </Link>
          <Link href="/dashboard" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-chart-bar text-xl mb-1"></i>
            <span className="text-xs font-bold">Dashboard</span>
          </Link>
          <a href="#" className="flex flex-col items-center py-2 text-amber-300 hover:text-amber-300/60 transition-colors duration-200 no-underline">
            <i className="fas fa-crown text-xl mb-1 drop-shadow-[0_0_3px_rgba(251,191,36,0.7)]"></i>
            <span className="text-xs drop-shadow-[0_0_3px_rgba(251,191,36,0.7)]">Premium</span>
          </a>
          <Link href="/journey" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-route text-xl mb-1"></i>
            <span className="text-xs font-bold">Journey</span>
          </Link>
          <a href="#" className="flex flex-col items-center py-2 text-white hover:text-white/60 transition-colors duration-200 no-underline">
            <i className="fas fa-users text-xl mb-1"></i>
            <span className="text-xs font-bold">Community</span>
          </a>
        </div>
      </div>

      {/* Breathing Exercise Modal */}
      {currentExercise && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="w-full max-w-md p-6 bg-gray-800 rounded-2xl shadow-xl relative">
            {/* Close Button */}
            <button
              onClick={stopExercise}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer !rounded-button"
            >
              <i className="fas fa-times text-xl"></i>
            </button>
            {/* Exercise Title */}
            <h2 className="text-xl font-semibold text-white mb-2 text-center mt-2">
              {currentExercise.name}
            </h2>
            <p className="text-white/70 text-sm text-center mb-6">
              {currentExercise.description}
            </p>
            {/* Breathing Animation */}
            <div className="relative w-64 h-64 mx-auto mb-8">
              <div
                className={`absolute inset-0 rounded-full border-4 border-blue-500 flex items-center justify-center transition-all duration-1000 ease-in-out ${
                  breathPhase === 'inhale'
                    ? 'scale-100 opacity-100'
                    : breathPhase === 'hold' || breathPhase === 'hold after exhale'
                    ? 'scale-100 opacity-70'
                    : 'scale-75 opacity-40'
                }`}
              >
                <div
                  className={`w-3/4 h-3/4 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium text-lg transition-all duration-1000 ease-in-out ${
                    breathPhase === 'inhale'
                      ? 'scale-100 opacity-100'
                      : breathPhase === 'hold' || breathPhase === 'hold after exhale'
                      ? 'scale-100 opacity-70'
                      : 'scale-75 opacity-40'
                  }`}
                >
                  {breathPhase === 'inhale'
                    ? 'Inhale'
                    : breathPhase === 'hold'
                    ? 'Hold'
                    : breathPhase === 'exhale'
                    ? 'Exhale'
                    : 'Hold'}
                </div>
              </div>
            </div>
            {/* Timer */}
            <div className="mb-8 text-center">
              <div className="text-3xl font-semibold text-white mb-2">
                {formatTime(timer)} / {formatTime(maxTime)}
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full bg-blue-500 transition-all duration-300"
                  style={{width: `${(timer/maxTime) * 100}%`}}
                ></div>
              </div>
              <p className="text-white/70 text-sm">
                Pattern: {currentExercise.pattern} (seconds)
              </p>
            </div>
            {/* Controls */}
            <div className="flex justify-center space-x-6 mb-6">
              <button
                onClick={stopExercise}
                className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-300 !rounded-button"
              >
                <i className="fas fa-stop"></i>
              </button>
              {isPlaying ? (
                <button
                  onClick={pauseExercise}
                  className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center text-white hover:bg-blue-600 !rounded-button"
                >
                  <i className="fas fa-pause text-xl"></i>
                </button>
              ) : (
                <button
                  onClick={resumeExercise}
                  className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center text-white hover:bg-blue-600 !rounded-button"
                >
                  <i className="fas fa-play text-xl"></i>
                </button>
              )}
              <button
                onClick={() => toggleFavorite(currentExercise.id)}
                className={`w-12 h-12 rounded-full ${
                  favorites.includes(currentExercise.id)
                    ? 'bg-pink-100 text-pink-500'
                    : 'bg-gray-200 text-gray-700'
                } flex items-center justify-center hover:bg-pink-100 hover:text-pink-500 !rounded-button`}
              >
                <i className={`${favorites.includes(currentExercise.id) ? 'fas' : 'far'} fa-heart`}></i>
              </button>
            </div>
            {/* Benefits */}
            <div className="bg-gray-700 p-4 rounded-xl">
              <h3 className="text-gray-100 font-medium mb-2">Benefits:</h3>
              <ul className="space-y-1">
                {currentExercise.benefits.map((benefit: string, index: number) => (
                  <li key={index} className="flex items-start text-gray-300 text-sm">
                    <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Info Modal */}
      {showInfoModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[70] flex items-center justify-center">
          <div className="bg-gray-800 rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto border border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-white text-xl font-medium">About Breathing Exercises</h3>
              <button
                onClick={() => setShowInfoModal(false)}
                className="text-gray-400 hover:text-gray-300 !rounded-button"
              >
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="text-blue-400 text-lg font-medium mb-3">What are Breathing Exercises?</h4>
                <p className="text-gray-300 leading-relaxed">
                  Breathing exercises are techniques that focus on controlling the breath to improve physical and mental health. These practices have been used for thousands of years in various traditions like yoga, meditation, and martial arts. By consciously changing your breathing pattern, you can influence your nervous system, reduce stress, improve focus, and enhance overall wellbeing.
                </p>
              </div>
              <div>
                <h4 className="text-blue-600 text-lg font-medium mb-3">Benefits of Regular Practice</h4>
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-700">
                    <h5 className="text-blue-400 font-medium mb-2">🧠 Mental Health</h5>
                    <ul className="text-gray-300 text-sm space-y-2">
                      <li className="flex items-start">
                        <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                        <span>Reduces anxiety and stress levels</span>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                        <span>Improves focus and concentration</span>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                        <span>Helps manage depression symptoms</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-700">
                    <h5 className="text-blue-400 font-medium mb-2">💓 Physical Health</h5>
                    <ul className="text-gray-300 text-sm space-y-2">
                      <li className="flex items-start">
                        <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                        <span>Lowers blood pressure and heart rate</span>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                        <span>Improves lung function and capacity</span>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                        <span>Strengthens immune system</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-700">
                    <h5 className="text-blue-400 font-medium mb-2">⚡ Energy & Performance</h5>
                    <ul className="text-gray-300 text-sm space-y-2">
                      <li className="flex items-start">
                        <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                        <span>Increases energy levels and reduces fatigue</span>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                        <span>Enhances athletic performance</span>
                      </li>
                      <li className="flex items-start">
                        <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                        <span>Improves recovery after physical exertion</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-blue-600 text-lg font-medium mb-3">How to Get Started</h4>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-500/20 rounded-full p-2 text-blue-400">
                      <i className="fas fa-clock"></i>
                    </div>
                    <div>
                      <h5 className="text-gray-200 font-medium">Start Small</h5>
                      <p className="text-gray-300 text-sm">Begin with just 5 minutes daily and gradually increase</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-500/20 rounded-full p-2 text-blue-400">
                      <i className="fas fa-calendar-check"></i>
                    </div>
                    <div>
                      <h5 className="text-gray-200 font-medium">Be Consistent</h5>
                      <p className="text-gray-300 text-sm">Practice at the same time each day to build a habit</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-500/20 rounded-full p-2 text-blue-400">
                      <i className="fas fa-couch"></i>
                    </div>
                    <div>
                      <h5 className="text-gray-200 font-medium">Find a Comfortable Space</h5>
                      <p className="text-gray-300 text-sm">Choose a quiet place where you won't be disturbed</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-500/20 rounded-full p-2 text-blue-400">
                      <i className="fas fa-heart"></i>
                    </div>
                    <div>
                      <h5 className="text-gray-200 font-medium">Be Patient</h5>
                      <p className="text-gray-300 text-sm">Benefits build over time with regular practice</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-700">
                  <img
                    src="https://readdy.ai/api/search-image?query=Person%20sitting%20in%20meditation%20pose%20practicing%20breathing%20exercises%2C%20peaceful%20indoor%20setting%2C%20soft%20natural%20light%2C%20mindfulness%20practice%20visualization%2C%20professional%20photography%2C%20calming%20atmosphere&width=300&height=200&seq=11&orientation=landscape"
                    alt="Breathing Practice"
                    className="w-full h-40 object-cover rounded-lg mb-4"
                  />
                  <h5 className="text-blue-400 font-medium mb-2">Proper Posture</h5>
                  <p className="text-gray-300 text-sm">
                    Sit with your spine straight but not rigid. You can sit on a chair with feet flat on the floor, or cross-legged on a cushion. Keep shoulders relaxed and hands resting comfortably on your lap or knees.
                  </p>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-700">
                <p className="text-gray-400 text-sm italic">
                  Note: While breathing exercises are generally safe for most people, if you have any respiratory conditions, heart problems, or other health concerns, please consult with a healthcare professional before starting a new breathing practice.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-lg shadow-lg z-50 flex items-center">
          <i className="fas fa-check-circle text-green-400 mr-2"></i>
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export default App;
