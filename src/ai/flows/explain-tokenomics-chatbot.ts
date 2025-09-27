'use server';
/**
 * @fileOverview An AI chatbot that explains UrjaSetu tokenomics to users in plain language.
 *
 * - explainTokenomics - A function that handles the chatbot interaction and provides explanations.
 * - ExplainTokenomicsInput - The input type for the explainTokenomics function.
 * - ExplainTokenomicsOutput - The return type for the explainTokenomics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainTokenomicsInputSchema = z.object({
  query: z.string().describe('The user query about UrjaSetu tokenomics.'),
});
export type ExplainTokenomicsInput = z.infer<typeof ExplainTokenomicsInputSchema>;

const ExplainTokenomicsOutputSchema = z.object({
  response: z.string().describe('The response from the chatbot explaining the tokenomics.'),
});
export type ExplainTokenomicsOutput = z.infer<typeof ExplainTokenomicsOutputSchema>;

export async function explainTokenomics(input: ExplainTokenomicsInput): Promise<ExplainTokenomicsOutput> {
  return explainTokenomicsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainTokenomicsPrompt',
  input: {schema: ExplainTokenomicsInputSchema},
  output: {schema: ExplainTokenomicsOutputSchema},
  prompt: `You are a helpful chatbot named Urja, designed to explain the UrjaSetu tokenomics to users in simple terms.

  User Query: {{{query}}}
  `,
});

const explainTokenomicsFlow = ai.defineFlow(
  {
    name: 'explainTokenomicsFlow',
    inputSchema: ExplainTokenomicsInputSchema,
    outputSchema: ExplainTokenomicsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
