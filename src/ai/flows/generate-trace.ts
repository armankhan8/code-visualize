// src/ai/flows/generate-trace.ts
'use server';
/**
 * @fileOverview A flow to generate a detailed execution trace from user-provided code.
 *
 * - generateTrace - A function that takes a code snippet and returns a full execution trace.
 * - GenerateTraceInput - The input type for the generateTrace function.
 * - GenerateTraceOutput - The return type for the generateTrace function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import type { ExecutionStep } from '@/types';

const GenerateTraceInputSchema = z.object({
  code: z.string().describe('The code to visualize.'),
  language: z.enum(['javascript', 'python', 'c', 'cpp', 'java']).describe('The programming language of the code.'),
});
export type GenerateTraceInput = z.infer<typeof GenerateTraceInputSchema>;

const VariableStateSchema = z.record(z.any()).describe("An object representing the current state of all variables in scope.");

const CallStackFrameSchema = z.object({
    id: z.string(),
    functionName: z.string(),
    args: z.record(z.any()).describe("An object representing the arguments passed to the function."),
    returnValue: z.union([z.number(), z.string(), z.null()]).optional(),
});

const VisualizationStateSchema = z.object({
    stack: z.array(z.object({
        id: z.string(),
        value: z.string(),
        result: z.union([z.string(), z.number()]).optional(),
    })),
    message: z.string(),
});

const ArrayElementSchema = z.object({
    id: z.union([z.string(), z.number()]).describe("A unique identifier for the element, suitable for use as a React key."),
    value: z.number().describe("The numerical value of the element."),
    highlighted: z.boolean().describe("Whether this element should be visually highlighted in the current step."),
});

const ArrayDataSchema = z.object({
    type: z.literal('array'),
    name: z.string().describe("The name of the array variable."),
    elements: z.array(ArrayElementSchema),
});

const DataStructureSchema = ArrayDataSchema;


const ExecutionStepSchema = z.object({
    id: z.number(),
    line: z.number().describe("The 1-based line number being executed."),
    variables: VariableStateSchema,
    callStack: z.array(CallStackFrameSchema),
    visualization: VisualizationStateSchema,
    dataStructures: z.array(DataStructureSchema).describe("An array of data structures and their states at this step."),
});


const GenerateTraceOutputSchema = z.object({
  trace: z.array(ExecutionStepSchema).describe('The full, step-by-step execution trace of the provided code.'),
});
export type GenerateTraceOutput = z.infer<typeof GenerateTraceOutputSchema>;

export async function generateTrace(input: GenerateTraceInput): Promise<GenerateTraceOutput> {
  return generateTraceFlow(input);
}

const generateTracePrompt = ai.definePrompt({
  name: 'generateTracePrompt',
  input: { schema: GenerateTraceInputSchema },
  output: { schema: GenerateTraceOutputSchema },
  prompt: `You are an expert {{language}} interpreter. Your task is to take a {{language}} code snippet and generate a detailed, step-by-step execution trace in JSON format. The trace should be an array of "ExecutionStep" objects. The goal is to make the visualization so clear that a beginner can understand it.

Carefully analyze the following code:
\`\`\`{{language}}
{{{code}}}
\`\`\`

Produce a trace that captures the state at every single step of execution. This includes:
- Function calls entering a new function.
- Evaluating conditions (e.g., in \`if\`, \`for\`, \`while\`).
- Variable assignments or mutations.
- Recursive calls.
- Return statements.
- The final state after execution.

For each step, provide:
- \`id\`: A unique, sequential integer for the step.
- \`line\`: The 1-based line number from the original code that is currently executing.
- \`variables\`: An object representing the current state of all variables in scope.
- \`callStack\`: An array of objects representing the call stack. Each frame must have a unique \`id\`, \`functionName\`, and \`args\`. Include \`returnValue\` when a function is about to return.
- \`visualization\`: An object for the UI. The \`message\` should be a short, simple, and clear explanation of what is happening in the current step, as if explaining to a complete beginner. The \`stack\` should represent the conceptual stack for the algorithm (e.g., showing operations for recursion).
- \`dataStructures\`: An array representing the state of important data structures. For now, focus on arrays. If an array is being manipulated, include its state here. Each element in the array needs a unique 'id' (its value or index is a good choice), its 'value', and a 'highlighted' flag.

Follow the structure of the provided example trace for the factorial algorithm EXACTLY. Ensure the output is a valid JSON object matching the defined schema.
`,
});

const generateTraceFlow = ai.defineFlow(
  {
    name: 'generateTraceFlow',
    inputSchema: GenerateTraceInputSchema,
    outputSchema: GenerateTraceOutputSchema,
  },
  async (input) => {
    const { output } = await generateTracePrompt(input);
    if (!output) {
        throw new Error("Failed to generate a trace for the given code.");
    }
    return output;
  }
);
