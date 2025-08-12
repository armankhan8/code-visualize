'use client';

import type { VariableState, CallStackFrame } from '@/types';
import { CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, ChevronsDown, ChevronsUp } from 'lucide-react';

interface StatePanelProps {
  variables: VariableState;
  callStack: CallStackFrame[];
}

export function StatePanel({ variables, callStack }: StatePanelProps) {
  return (
    <>
      <CardHeader>
        <CardTitle>Execution State</CardTitle>
        <CardDescription>Variables and Call Stack</CardDescription>
      </CardHeader>
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          <VariableDisplay variables={variables} />
          <Separator />
          <CallStackDisplay callStack={callStack} />
        </div>
      </ScrollArea>
    </>
  );
}

function VariableDisplay({ variables }: { variables: VariableState }) {
  const entries = Object.entries(variables);
  return (
    <div>
      <h3 className="font-semibold text-lg mb-2">Variables</h3>
      {entries.length > 0 ? (
        <div className="space-y-2 text-sm font-mono bg-muted/50 p-3 rounded-md">
          {entries.map(([key, value]) => (
            <div key={key} className="flex justify-between">
              <span className="text-muted-foreground">{key}:</span>
              <span className="font-bold text-accent">{JSON.stringify(value)}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground italic">No variables in scope.</p>
      )}
    </div>
  );
}

function CallStackDisplay({ callStack }: { callStack: CallStackFrame[] }) {
  return (
    <div>
      <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
        Call Stack
      </h3>
      <div className="space-y-2">
        {callStack.length > 0 ? (
          [...callStack].reverse().map((frame, index) => (
            <div
              key={frame.id}
              className="bg-muted/50 p-3 rounded-md shadow-sm transition-all animate-in fade-in-50 slide-in-from-bottom-5 duration-300"
            >
              <div className="flex justify-between items-center font-mono text-sm">
                <span className="font-bold text-primary">
                  {frame.functionName}(
                  <span className="text-accent">{Object.values(frame.args).join(', ')}</span>)
                </span>
                {index === 0 && (
                  <span className="text-xs font-sans px-2 py-0.5 bg-primary/20 text-primary-foreground rounded-full">
                    Top
                  </span>
                )}
              </div>
              {frame.returnValue !== undefined && (
                 <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                    <ArrowLeft className="w-4 h-4 text-green-500"/>
                    <span>Returning: <span className="font-bold text-green-500">{JSON.stringify(frame.returnValue)}</span></span>
                 </div>
              )}
            </div>
          ))
        ) : (
          <p className="text-sm text-muted-foreground italic">Call stack is empty.</p>
        )}
      </div>
    </div>
  );
}
