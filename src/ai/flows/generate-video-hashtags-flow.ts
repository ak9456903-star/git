'use server';
/**
 * @fileOverview A Genkit flow for generating relevant and trending hashtags for video content.
 *
 * - generateVideoHashtags - A function that handles the hashtag generation process.
 * - GenerateVideoHashtagsInput - The input type for the generateVideoHashtags function.
 * - GenerateVideoHashtagsOutput - The return type for the generateVideoHashtags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateVideoHashtagsInputSchema = z.object({
  topic: z
    .string()
    .describe(
      'The topic of the video for which to generate hashtags, e.g., "healthy cooking tips", "latest tech gadgets", "DIY home decor".'
    ),
});
export type GenerateVideoHashtagsInput = z.infer<
  typeof GenerateVideoHashtagsInputSchema
>;

const GenerateVideoHashtagsOutputSchema = z.object({
  hashtags: z
    .array(z.string())
    .describe(
      'A list of relevant and trending hashtags for the given video topic. Ensure each hashtag is a single word or concatenated words, without spaces, and prefixed with a # symbol. The list should include both topic-specific and general viral hashtags.'
    ),
});
export type GenerateVideoHashtagsOutput = z.infer<
  typeof GenerateVideoHashtagsOutputSchema
>;

export async function generateVideoHashtags(
  input: GenerateVideoHashtagsInput
): Promise<GenerateVideoHashtagsOutput> {
  return generateVideoHashtagsFlow(input);
}

const generateVideoHashtagsPrompt = ai.definePrompt({
  name: 'generateVideoHashtagsPrompt',
  input: {schema: GenerateVideoHashtagsInputSchema},
  output: {schema: GenerateVideoHashtagsOutputSchema},
  prompt: `You are an expert social media marketer specializing in video content promotion.
Your task is to generate a list of relevant and trending hashtags for a video based on the provided topic.
Include a mix of specific, niche hashtags related to the topic, as well as broader, viral hashtags that increase discoverability.

Instructions:
- Generate at least 10 and up to 20 hashtags.
- Each hashtag must be a single word or concatenated words (no spaces), prefixed with a '#'.
- Do not include any introductory or concluding text, only the JSON output.

Video Topic: {{{topic}}}
`,
});

const generateVideoHashtagsFlow = ai.defineFlow(
  {
    name: 'generateVideoHashtagsFlow',
    inputSchema: GenerateVideoHashtagsInputSchema,
    outputSchema: GenerateVideoHashtagsOutputSchema,
  },
  async (input) => {
    const {output} = await generateVideoHashtagsPrompt(input);
    return output!;
  }
);
