
"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import AffirmationForm from '@/components/affirmation-form';
import { generateAffirmation, GenerateAffirmationOutput } from '@/ai/flows/generate-affirmation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const CustomAffirmationPage: React.FC = () => {
  const [affirmation, setAffirmation] = useState<GenerateAffirmationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateAffirmation = async (topic: string) => {
    setIsLoading(true);
    setError(null);
    setAffirmation(null);
    try {
      const result = await generateAffirmation({ topic });
      setAffirmation(result);
    } catch (e) {
      setError('Failed to generate affirmation. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#1a2634] min-h-screen text-white">
      <div className="fixed w-full top-0 z-50 bg-[#1a2634]/80 backdrop-blur-sm border-b border-[#2a3844]">
        <div className="flex justify-between items-center px-4 py-3 mt-9">
          <Link href="/dashboard?tab=deep" className="text-white hover:text-[#00ffcc] cursor-pointer no-underline">
            <i className="fas fa-arrow-left text-lg"></i>
          </Link>
          <div className="text-lg font-semibold text-white">Custom Affirmation</div>
          <div />
        </div>
      </div>
      <div className="pt-24 pb-16 px-4 flex flex-col items-center">
        <div className="w-full max-w-md">
            <AffirmationForm onSubmit={handleGenerateAffirmation} isLoading={isLoading} />

            {error && (
                <Card className="mt-6 bg-red-500/20 border-red-500/50">
                    <CardContent className="p-4">
                        <p className="text-red-400">{error}</p>
                    </CardContent>
                </Card>
            )}

            {affirmation && (
                <Card className="mt-6 bg-[#2a3844]">
                    <CardHeader>
                        <CardTitle>Your Affirmation</CardTitle>
                        <CardDescription>Here is your generated affirmation.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-lg italic text-white/90">"{affirmation.affirmation}"</p>
                    </CardContent>
                </Card>
            )}
        </div>
      </div>
    </div>
  );
};

export default CustomAffirmationPage;
