
'use server';
/**
 * @fileOverview A Genkit flow that generates short videos using Google's Veo 3.0 model.
 *
 * - generateVideoVeo - A function that handles the video generation process.
 * - GenerateVideoVeoInput - The input type for the generateVideoVeo function.
 * - GenerateVideoVeoOutput - The return type for the generateVideoVeo function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

const GenerateVideoVeoInputSchema = z.object({
  prompt: z.string().describe('A detailed description of the video to generate.'),
});
export type GenerateVideoVeoInput = z.infer<typeof GenerateVideoVeoInputSchema>;

const GenerateVideoVeoOutputSchema = z.object({
  videoDataUri: z.string().describe('The generated video as a base64 encoded data URI.'),
});
export type GenerateVideoVeoOutput = z.infer<typeof GenerateVideoVeoOutputSchema>;

export async function generateVideoVeo(input: GenerateVideoVeoInput): Promise<GenerateVideoVeoOutput> {
  return generateVideoVeoFlow(input);
}

const generateVideoVeoFlow = ai.defineFlow(
  {
    name: 'generateVideoVeoFlow',
    inputSchema: GenerateVideoVeoInputSchema,
    outputSchema: GenerateVideoVeoOutputSchema,
  },
  async (input) => {
    let { operation } = await ai.generate({
      model: googleAI.model('veo-3.0-generate-preview'),
      prompt: input.prompt,
    });

    if (!operation) {
      throw new Error('Expected the model to return an operation');
    }

    // Polling for the operation to complete
    while (!operation.done) {
      operation = await ai.checkOperation(operation);
      if (!operation.done) {
        await new Promise((resolve) => setTimeout(resolve, 5000));
      }
    }

    if (operation.error) {
      throw new Error('Failed to generate video: ' + operation.error.message);
    }

    const videoPart = operation.output?.message?.content.find((p) => !!p.media);
    if (!videoPart || !videoPart.media) {
      throw new Error('Failed to find the generated video in model response');
    }

    // Download the video
    const fetch = (await import('node-fetch')).default;
    const videoDownloadResponse = await fetch(
      `${videoPart.media.url}&key=${process.env.GEMINI_API_KEY}`
    );

    if (!videoDownloadResponse.ok) {
      throw new Error('Failed to fetch generated video from model server');
    }

    const buffer = await videoDownloadResponse.buffer();
    const base64Video = buffer.toString('base64');
    
    return {
      videoDataUri: `data:video/mp4;base64,${base64Video}`,
    };
  }
);
