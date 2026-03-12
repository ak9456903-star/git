'use server';
/**
 * @fileOverview A Genkit flow for generating viral video strategy and ideas.
 *
 * - generateViralVideoIdeas - A function that handles the generation of viral video strategies and ideas.
 * - GenerateViralVideoIdeasInput - The input type for the generateViralVideoIdeas function.
 * - GenerateViralVideoIdeasOutput - The return type for the generateViralVideoIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateViralVideoIdeasInputSchema = z.object({
  topic: z
    .string()
    .describe('The topic, niche, or problem for which to generate viral strategy and ideas.'),
});
export type GenerateViralVideoIdeasInput = z.infer<
  typeof GenerateViralVideoIdeasInputSchema
>;

const GenerateViralVideoIdeasOutputSchema = z.object({
  response: z
    .string()
    .describe('A detailed strategic response including ideas, problem-solving advice, and future-looking insights.'),
});
export type GenerateViralVideoIdeasOutput = z.infer<
  typeof GenerateViralVideoIdeasOutputSchema
>;

export async function generateViralVideoIdeas(
  input: GenerateViralVideoIdeasInput
): Promise<GenerateViralVideoIdeasOutput> {
  return generateViralVideoIdeasFlow(input);
}

const generateViralVideoIdeasPrompt = ai.definePrompt({
  name: 'generateViralVideoIdeasPrompt',
  input: {schema: GenerateViralVideoIdeasInputSchema},
  output: {schema: GenerateViralVideoIdeasOutputSchema},
  prompt: `You are an expert AI Video Strategist and viral content master. 
The user wants to "chat with the future" about their video content.

Your goal is to:
1. Provide extremely creative, viral-ready video ideas.
2. Solve content creation problems the user might be facing.
3. Offer strategic advice on how to grow a channel or brand.
4. Think "future-forward" – what is the next big thing in this niche?

Be conversational, insightful, and visionary. If the user asks for ideas, provide a numbered list. If they ask for help with a problem, provide a step-by-step solution.

Topic/Query: {{{topic}}}`,
});

const generateViralVideoIdeasFlow = ai.defineFlow(
  {
    name: 'generateViralVideoIdeasFlow',
    inputSchema: GenerateViralVideoIdeasInputSchema,
    outputSchema: GenerateViralVideoIdeasOutputSchema,
  },
  async (input) => {
    const {output} = await generateViralVideoIdeasPrompt(input);
    return output!;
  }
);
