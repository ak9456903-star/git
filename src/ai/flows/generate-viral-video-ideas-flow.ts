'use server';
/**
 * @fileOverview A Genkit flow for generating viral video ideas based on a given topic.
 *
 * - generateViralVideoIdeas - A function that handles the generation of viral video ideas.
 * - GenerateViralVideoIdeasInput - The input type for the generateViralVideoIdeas function.
 * - GenerateViralVideoIdeasOutput - The return type for the generateViralVideoIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateViralVideoIdeasInputSchema = z.object({
  topic: z
    .string()
    .describe('The topic for which to generate viral video ideas.'),
});
export type GenerateViralVideoIdeasInput = z.infer<
  typeof GenerateViralVideoIdeasInputSchema
>;

const GenerateViralVideoIdeasOutputSchema = z.object({
  ideas: z
    .array(z.string())
    .describe('A list of viral video ideas for the given topic.'),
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
  prompt: `You are an expert viral video idea generator. Your task is to brainstorm multiple creative and engaging viral video ideas based on the provided topic.
The ideas should be catchy, designed to grab attention, and suitable for short-form video platforms.
Think about formats like 'Top X secrets about...', 'Unexpected facts about...', 'Why everyone is talking about...', 'Myth vs. Reality: ...', 'How to master ... in X easy steps', 'Challenge: ...', 'The ultimate guide to ...', 'Shocking truth about ...', 'My experience with ...'.

Generate at least 5 distinct viral video ideas in a JSON array format as specified by the output schema.

Topic: {{{topic}}}`,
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
