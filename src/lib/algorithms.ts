import type { AlgorithmData } from '@/types';

const factorialCode = [
  'function factorial(n) {', // 1
  '  if (n <= 1) {',         // 2
  '    return 1;',            // 3
  '  } else {',              // 4
  '    const result = n * factorial(n - 1);', // 5
  '    return result;',       // 6
  '  }',                     // 7
  '}',                       // 8
  'factorial(3);',           // 9
];

export const factorialAlgorithm: AlgorithmData = {
  name: 'Factorial',
  code: factorialCode,
  trace: [
    {
      id: 0,
      line: 9,
      variables: {},
      callStack: [],
      visualization: { stack: [], message: 'Start execution by calling factorial(3)' },
    },
    {
      id: 1,
      line: 1,
      variables: { n: 3 },
      callStack: [{ id: 'f3', functionName: 'factorial', args: { n: 3 } }],
      visualization: { stack: [{id: 'f3', value: 'factorial(3)'}], message: 'Entering factorial(3). n = 3.' },
    },
    {
      id: 2,
      line: 2,
      variables: { n: 3 },
      callStack: [{ id: 'f3', functionName: 'factorial', args: { n: 3 } }],
      visualization: { stack: [{id: 'f3', value: 'factorial(3)'}], message: 'Check condition: n <= 1 (3 <= 1) is false.' },
    },
    {
      id: 3,
      line: 5,
      variables: { n: 3 },
      callStack: [{ id: 'f3', functionName: 'factorial', args: { n: 3 } }],
      visualization: { stack: [{id: 'f3', value: '3 * factorial(2)'}], message: 'Recursive call: factorial(2). Waiting for result.' },
    },
    {
      id: 4,
      line: 1,
      variables: { n: 2 },
      callStack: [
        { id: 'f3', functionName: 'factorial', args: { n: 3 } },
        { id: 'f2', functionName: 'factorial', args: { n: 2 } },
      ],
      visualization: { stack: [{id: 'f3', value: '3 * factorial(2)'}, {id: 'f2', value: 'factorial(2)'}], message: 'Entering factorial(2). n = 2.' },
    },
    {
      id: 5,
      line: 2,
      variables: { n: 2 },
      callStack: [
        { id: 'f3', functionName: 'factorial', args: { n: 3 } },
        { id: 'f2', functionName: 'factorial', args: { n: 2 } },
      ],
      visualization: { stack: [{id: 'f3', value: '3 * factorial(2)'}, {id: 'f2', value: 'factorial(2)'}], message: 'Check condition: n <= 1 (2 <= 1) is false.' },
    },
    {
      id: 6,
      line: 5,
      variables: { n: 2 },
      callStack: [
        { id: 'f3', functionName: 'factorial', args: { n: 3 } },
        { id: 'f2', functionName: 'factorial', args: { n: 2 } },
      ],
      visualization: { stack: [{id: 'f3', value: '3 * factorial(2)'}, {id: 'f2', value: '2 * factorial(1)'}], message: 'Recursive call: factorial(1). Waiting for result.' },
    },
    {
      id: 7,
      line: 1,
      variables: { n: 1 },
      callStack: [
        { id: 'f3', functionName: 'factorial', args: { n: 3 } },
        { id: 'f2', functionName: 'factorial', args: { n: 2 } },
        { id: 'f1', functionName: 'factorial', args: { n: 1 } },
      ],
      visualization: { stack: [{id: 'f3', value: '3 * factorial(2)'}, {id: 'f2', value: '2 * factorial(1)'}, {id: 'f1', value: 'factorial(1)'}], message: 'Entering factorial(1). n = 1.' },
    },
    {
      id: 8,
      line: 2,
      variables: { n: 1 },
      callStack: [
        { id: 'f3', functionName: 'factorial', args: { n: 3 } },
        { id: 'f2', functionName: 'factorial', args: { n: 2 } },
        { id: 'f1', functionName: 'factorial', args: { n: 1 } },
      ],
      visualization: { stack: [{id: 'f3', value: '3 * factorial(2)'}, {id: 'f2', value: '2 * factorial(1)'}, {id: 'f1', value: 'factorial(1)'}], message: 'Check condition: n <= 1 (1 <= 1) is true. Base case reached.' },
    },
    {
      id: 9,
      line: 3,
      variables: { n: 1 },
      callStack: [
        { id: 'f3', functionName: 'factorial', args: { n: 3 } },
        { id: 'f2', functionName: 'factorial', args: { n: 2 } },
        { id: 'f1', functionName: 'factorial', args: { n: 1 }, returnValue: 1 },
      ],
      visualization: { stack: [{id: 'f3', value: '3 * factorial(2)'}, {id: 'f2', value: '2 * factorial(1)'}, {id: 'f1', value: 'factorial(1)', result: 1}], message: 'Return 1 from factorial(1).' },
    },
    {
      id: 10,
      line: 5,
      variables: { n: 2, result: 2 },
      callStack: [
        { id: 'f3', functionName: 'factorial', args: { n: 3 } },
        { id: 'f2', functionName: 'factorial', args: { n: 2 } },
      ],
      visualization: { stack: [{id: 'f3', value: '3 * factorial(2)'}, {id: 'f2', value: '2 * 1', result: 2}], message: 'factorial(1) returned 1. Calculate result = 2 * 1.' },
    },
    {
      id: 11,
      line: 6,
      variables: { n: 2, result: 2 },
      callStack: [
        { id: 'f3', functionName: 'factorial', args: { n: 3 } },
        { id: 'f2', functionName: 'factorial', args: { n: 2 }, returnValue: 2 },
      ],
      visualization: { stack: [{id: 'f3', value: '3 * factorial(2)'}, {id: 'f2', value: '2 * 1', result: 2}], message: 'Return 2 from factorial(2).' },
    },
    {
      id: 12,
      line: 5,
      variables: { n: 3, result: 6 },
      callStack: [{ id: 'f3', functionName: 'factorial', args: { n: 3 } }],
      visualization: { stack: [{id: 'f3', value: '3 * 2', result: 6}], message: 'factorial(2) returned 2. Calculate result = 3 * 2.' },
    },
    {
      id: 13,
      line: 6,
      variables: { n: 3, result: 6 },
      callStack: [{ id: 'f3', functionName: 'factorial', args: { n: 3 }, returnValue: 6 }],
      visualization: { stack: [{id: 'f3', value: '3 * 2', result: 6}], message: 'Return 6 from factorial(3).' },
    },
    {
      id: 14,
      line: 9,
      variables: { 'return value': 6 },
      callStack: [],
      visualization: { stack: [], message: 'Execution finished. Final result: 6' },
    },
  ],
};
