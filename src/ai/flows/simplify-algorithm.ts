// src/ai/flows/simplify-algorithm.ts
'use server';
/**
 * @fileOverview A flow to simplify complex algorithms into understandable pseudocode.
 *
 * - simplifyAlgorithm - A function that takes a complex algorithm as input and returns simplified pseudocode.
 * - SimplifyAlgorithmInput - The input type for the simplifyAlgorithm function.
 * - SimplifyAlgorithmOutput - The return type for the simplifyAlgorithm function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimplifyAlgorithmInputSchema = z.object({
  algorithm: z.string().describe('The complex algorithm to simplify.'),
});
export type SimplifyAlgorithmInput = z.infer<typeof SimplifyAlgorithmInputSchema>;

const SimplifyAlgorithmOutputSchema = z.object({
  simplifiedPseudocode: z.string().describe('The simplified pseudocode representation of the algorithm.'),
});
export type SimplifyAlgorithmOutput = z.infer<typeof SimplifyAlgorithmOutputSchema>;

export async function simplifyAlgorithm(input: SimplifyAlgorithmInput): Promise<SimplifyAlgorithmOutput> {
  return simplifyAlgorithmFlow(input);
}

const simplifyAlgorithmPrompt = ai.definePrompt({
  name: 'simplifyAlgorithmPrompt',
  input: {schema: SimplifyAlgorithmInputSchema},
  output: {schema: SimplifyAlgorithmOutputSchema},
  prompt: `You are an expert algorithm simplifier. Your task is to take a complex algorithm and simplify it into understandable pseudocode.

Algorithm:
{{{algorithm}}}

Simplified Pseudocode:`,
});

const simplifyAlgorithmFlow = ai.defineFlow(
  {
    name: 'simplifyAlgorithmFlow',
    inputSchema: SimplifyAlgorithmInputSchema,
    outputSchema: SimplifyAlgorithmOutputSchema,
  },
  async input => {
    const {output} = await simplifyAlgorithmPrompt(input);
    return output!;
  }
);
