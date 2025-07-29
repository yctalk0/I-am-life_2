'use client';

import { useState } from 'react';
import {
  generateAffirmation,
  type GenerateAffirmationOutput,
} from '@/ai/flows/generate-affirmation';
import AffirmationForm from '@/components/affirmation-form';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const [affirmation, setAffirmation] =
    useState<GenerateAffirmationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateAffirmation = async (topic: string) => {
    setIsLoading(true);
    setAffirmation(null);
    try {
      const result = await generateAffirmation({ topic });
      setAffirmation(result);
    } catch (e) {
      console.error(e);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate affirmation. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-8">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Affirmation Station
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Enter a topic to generate a positive affirmation just for you.
          </p>
        </div>

        <AffirmationForm
          onSubmit={handleGenerateAffirmation}
          isLoading={isLoading}
        />

        {isLoading && !affirmation && (
          <div className="flex animate-pulse items-center justify-center space-x-2 text-muted-foreground">
            <Sparkles className="h-5 w-5" />
            <span>Generating your affirmation...</span>
          </div>
        )}

        {affirmation && (
          <Card className="border-accent bg-accent/20 shadow-lg animate-in fade-in-50 duration-500">
            <CardContent className="p-6">
              <blockquote className="text-center">
                <p className="font-headline text-2xl font-semibold text-accent-foreground">
                  "{affirmation.affirmation}"
                </p>
              </blockquote>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  );
}
