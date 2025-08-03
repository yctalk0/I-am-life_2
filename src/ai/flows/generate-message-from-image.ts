'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMessageFromImageInputSchema = z.object({
  imageUrl: z.string().describe('The image to generate the message from.'),
  intention: z.string().optional().describe('The user\'s intention for the message.'),
  prompt: z.string().optional().describe('An additional prompt for the message.'),
});
export type GenerateMessageFromImageInput = z.infer<typeof GenerateMessageFromImageInputSchema>;

const GenerateMessageFromImageOutputSchema = z.object({
  message: z.string().describe('The generated message.'),
});
export type GenerateMessageFromImageOutput = z.infer<typeof GenerateMessageFromImageOutputSchema>;

export async function generateMessageFromImage(
  input: GenerateMessageFromImageInput
): Promise<GenerateMessageFromImageOutput> {
  return generateMessageFromImageFlow(input);
}

const messageFromImagePrompt = ai.definePrompt({
  name: 'messageFromImagePrompt',
  input: {schema: GenerateMessageFromImageInputSchema},
  output: {schema: GenerateMessageFromImageOutputSchema},
  prompt: async ({imageUrl, intention, prompt}) => {
    const mediaPart = {
      media: {
        url: imageUrl,
      },
    };

    let text = `Analyze the provided image and generate a heartfelt message to the universe.`;
    if (intention) {
      text += ` The user's intention is "${intention}".`;
    }
    if (prompt) {
      text += ` The user also provided the following prompt: "${prompt}".`;
    }
    text += ` The message should be positive, encouraging, and reflect the user's desires as depicted in the image and expressed in their intention and prompt.`;

    const textPart = {text};

    return [textPart, mediaPart];
  },
});

const generateMessageFromImageFlow = ai.defineFlow(
  {
    name: 'generateMessageFromImageFlow',
    inputSchema: GenerateMessageFromImageInputSchema,
    outputSchema: GenerateMessageFromImageOutputSchema,
  },
  async input => {
    const {output} = await messageFromImagePrompt(input);
    return output!;
  }
);
