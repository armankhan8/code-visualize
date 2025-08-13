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

const VariableStateSchema = z.any().describe("An object representing the current state of all variables in scope. It should be a map of variable names to their values. For example: { 'i': 2, 'current': 5 }");

const CallStackFrameSchema = z.object({
    id: z.string(),
    functionName: z.string(),
    args: z.any().describe("An object representing the arguments passed to the function. It should be a map of argument names to their values. For example: { 'n': 3 }"),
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
    type: z.enum(['array']),
    name: z.string().describe("The name of the array variable."),
    elements: z.array(ArrayElementSchema),
});

const TreeNodeSchema = z.object({
    id: z.string().describe("A unique identifier for the node."),
    value: z.union([z.string(), z.number()]).describe("The value of the node."),
    label: z.string().optional().describe("A display label for the node."),
    highlighted: z.boolean().describe("Whether this node should be visually highlighted."),
    children: z.array(z.string()).optional().describe("An array of child node IDs."),
});

const TreeDataSchema = z.object({
    type: z.enum(['tree']),
    name: z.string().describe("The name of the tree structure (e.g., 'Recursive Call Tree')."),
    nodes: z.array(TreeNodeSchema),
    edges: z.array(z.object({
        id: z.string(),
        source: z.string().describe("The ID of the source node."),
        target: z.string().describe("The ID of the target node."),
    })),
});

const LinkedListNodeSchema = z.object({
    id: z.string().describe("A unique identifier for the node."),
    value: z.union([z.string(), z.number()]).describe("The value of the node."),
    highlighted: z.boolean().describe("Whether this node should be visually highlighted."),
});

const LinkedListDataSchema = z.object({
    type: z.enum(['linked-list']),
    name: z.string().describe("The name of the linked list variable."),
    nodes: z.array(LinkedListNodeSchema),
    edges: z.array(z.object({
        id: z.string(),
        source: z.string().describe("The ID of the source node."),
        target: z.string().describe("The ID of the target node."),
    })),
});


const DataStructureSchema = z.union([ArrayDataSchema, TreeDataSchema, LinkedListDataSchema]);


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
- \`variables\`: An object representing the current state of all variables in scope. It must be a map of variable names to their values. For example: { "i": 2, "max": 10 }. If no variables are in scope, provide an empty object {}.
- \`callStack\`: An array of objects representing the call stack. Each frame must have a unique \`id\`, \`functionName\`, and \`args\`. The \`args\` must be a map of argument names to their values. For example: { "n": 3 }. Include \`returnValue\` when a function is about to return.
- \`visualization\`: An object for the UI. The \`message\` should be a short, simple, and clear explanation of what is happening in the current step, as if explaining to a complete beginner. The \`stack\` should represent the conceptual stack for the algorithm (e.g., showing operations for recursion).
- \`dataStructures\`: An array representing the state of important data structures. For recursive functions, generate a 'tree' structure representing the call tree. For arrays, linked lists, or other data structures, represent their state at each step.

For a Tree data structure (like a recursive call tree):
- \`type\`: "tree"
- \`name\`: A descriptive name like "Recursive Call Tree".
- \`nodes\`: An array of all nodes created so far. Each node has a unique \`id\`, a \`value\`, and a \`highlighted\` status.
- \`edges\`: An array of all edges created so far, connecting nodes by their IDs (\`source\` to \`target\`).

For an Array data structure:
- \`type\`: "array"
- \`name\`: The name of the array variable.
- \`elements\`: An array where each element has a unique \`id\`, its \`value\`, and a \`highlighted\` flag.

For a Linked List data structure:
- \`type\`: "linked-list"
- \`name\`: The name of the linked list variable.
- \`nodes\`: An array of nodes with \`id\`, \`value\`, and \`highlighted\` status.
- \`edges\`: An array of edges connecting the nodes.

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
