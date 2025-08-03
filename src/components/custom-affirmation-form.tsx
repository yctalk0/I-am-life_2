"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SparklesIcon } from "lucide-react";
import { useState } from "react";
import { generateAffirmation } from "@/ai/flows/generate-affirmation";
import { toDataURL } from "@/lib/toDataURL";
import { generateMessageFromImage } from "@/ai/flows/generate-message-from-image";

const FormSchema = z.object({
  message: z.string().min(1, "Message is required.").max(200),
  image: z.any(),
});

export function CustomAffirmationForm({
  onAddAffirmation,
}: {
  onAddAffirmation: (message: string, image?: File) => void;
}) {
  const [image, setImage] = useState<File>();
  const [loading, setLoading] = useState(false);
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      message: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    onAddAffirmation(data.message, image);
    form.reset();
    setImage(undefined);
  }

  async function onGenerate() {
    setLoading(true);
    try {
      const message = form.getValues("message");
      if (image) {
        const url = URL.createObjectURL(image);
        const dataUrl = await toDataURL(url);
        const result = await generateMessageFromImage({
          imageUrl: dataUrl,
          intention: message,
        });
        form.setValue("message", result.message);
      } else {
        const result = await generateAffirmation({ topic: message });
        form.setValue("message", result.affirmation);
      }
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Failed to generate affirmation.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>+ Add New Affirmation</Button>
      </DialogTrigger>
      <DialogContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <DialogHeader>
              <DialogTitle>New Affirmation</DialogTitle>
            </DialogHeader>
            <CardContent className="p-0">
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Affirmation Text</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Textarea
                          placeholder="I am worthy of love and success in all areas of my life"
                          className="resize-none"
                          {...field}
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute bottom-2 right-2"
                          type="button"
                          onClick={onGenerate}
                          disabled={loading}
                        >
                          <SparklesIcon className="h-4 w-4" />
                        </Button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                  <FormItem className="mt-4">
                    <FormLabel>Upload Image</FormLabel>
                    <FormControl>
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          field.onChange(e.target.files);
                          setImage(e.target.files?.[0]);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <DialogFooter>
              <Button type="submit">Save and Activate</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
