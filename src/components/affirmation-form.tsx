'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Sparkles } from 'lucide-react';

const formSchema = z.object({
  topic: z
    .string()
    .min(2, {
      message: 'Topic must be at least 2 characters.',
    })
    .max(50, {
      message: 'Topic must not be longer than 50 characters.',
    }),
});

type AffirmationFormProps = {
  onSubmit: (topic: string) => Promise<void>;
  isLoading: boolean;
};

export default function AffirmationForm({
  onSubmit,
  isLoading,
}: AffirmationFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: '',
    },
  });

  async function handleFormSubmit(values: z.infer<typeof formSchema>) {
    await onSubmit(values.topic);
  }

  return (
    <Card className="w-full shadow-md">
      <CardHeader>
        <CardTitle className="font-headline">What's on your mind?</CardTitle>
        <CardDescription>
          Tell us a topic, and we'll craft an affirmation for you.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleFormSubmit)}>
          <CardContent>
            <FormField
              control={form.control}
              name="topic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Topic</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Confidence, new job, self-love"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Affirmation
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
