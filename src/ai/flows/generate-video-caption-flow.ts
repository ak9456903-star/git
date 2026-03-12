'use server';
/**
 * @fileOverview A Genkit flow that generates catchy and engaging short-form video captions based on a given topic.
 *
 * - generateVideoCaption - A function that handles the caption generation process.
 * - GenerateVideoCaptionInput - The input type for the generateVideoCaption function.
 * - GenerateVideoCaptionOutput - The return type for the generateVideoCaption function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateVideoCaptionInputSchema = z.object({
  topic: z.string().describe('The topic or content of the video for which to generate a caption.'),
});
export type GenerateVideoCaptionInput = z.infer<typeof GenerateVideoCaptionInputSchema>;

const GenerateVideoCaptionOutputSchema = z.object({
  caption: z.string().describe('A catchy and engaging short-form video caption.'),
});
export type GenerateVideoCaptionOutput = z.infer<typeof GenerateVideoCaptionOutputSchema>;

export async function generateVideoCaption(input: GenerateVideoCaptionInput): Promise<GenerateVideoCaptionOutput> {
  return generateVideoCaptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateVideoCaptionPrompt',
  input: {schema: GenerateVideoCaptionInputSchema},
  output: {schema: GenerateVideoCaptionOutputSchema},
  prompt: `You are an expert social media manager specializing in short-form video content. Your task is to generate a catchy and engaging caption for a video.

Be concise and creative. The caption should be suitable for platforms like TikTok, Instagram Reels, or YouTube Shorts.

Video Topic: {{{topic}}}

Generate the caption based on the topic provided. Focus on hooks that grab attention and encourage views. The output should be only the caption, without any additional text or explanations.`,
});

const generateVideoCaptionFlow = ai.defineFlow(
  {
    name: 'generateVideoCaptionFlow',
    inputSchema: GenerateVideoCaptionInputSchema,
    outputSchema: GenerateVideoCaptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
