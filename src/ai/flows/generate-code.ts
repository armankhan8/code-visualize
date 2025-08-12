// src/ai/flows/generate-code.ts
'use server';
/**
 * @fileOverview A flow to generate code from a user prompt.
 *
 * - generateCode - A function that takes a prompt and returns generated code.
 * - GenerateCodeInput - The input type for the generateCode function.
 * - GenerateCodeOutput - The return type for the generateCode function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const GenerateCodeInputSchema = z.object({
  prompt: z.string().describe('The user prompt describing the code to generate. e.g., "a function for bubble sort"'),
  language: z.enum(['javascript', 'python', 'c', 'cpp', 'java']).describe('The programming language for the code.'),
});
export type GenerateCodeInput = z.infer<typeof GenerateCodeInputSchema>;

const GenerateCodeOutputSchema = z.object({
  code: z.string().describe('The generated code snippet.'),
});
export type GenerateCodeOutput = z.infer<typeof GenerateCodeOutputSchema>;

export async function generateCode(input: GenerateCodeInput): Promise<GenerateCodeOutput> {
  return generateCodeFlow(input);
}

const generateCodePrompt = ai.definePrompt({
  name: 'generateCodePrompt',
  input: { schema: GenerateCodeInputSchema },
  output: { schema: GenerateCodeOutputSchema },
  prompt: `You are an expert programmer. Your task is to write a clean, correct, and complete code snippet based on the user's request.
The language for the code should be {{language}}.

The code should be a single, self-contained snippet. Do not include any explanations, comments, or markdown formatting. Only output the raw code.

User prompt: "{{prompt}}"
`,
});

const generateCodeFlow = ai.defineFlow(
  {
    name: 'generateCodeFlow',
    inputSchema: GenerateCodeInputSchema,
    outputSchema: GenerateCodeOutputSchema,
  },
  async (input) => {
    const { output } = await generateCodePrompt(input);
    if (!output) {
        throw new Error("Failed to generate code for the given prompt.");
    }
    return output;
  }
);
