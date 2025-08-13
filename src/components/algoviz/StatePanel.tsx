'use client';

import type { VariableState, CallStackFrame } from '@/types';
import { PanelHeader, PanelTitle, PanelContent } from '@/components/ui/panel';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, BotMessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';

interface StatePanelProps {
  variables: VariableState | undefined;
  callStack: CallStackFrame[] | undefined;
}

export function StatePanel({ variables, callStack }: StatePanelProps) {
  return (
    <>
      <PanelHeader>
        <PanelTitle>Execution State</PanelTitle>
      </PanelHeader>
      <PanelContent className="flex-1 flex flex-col p-0">
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-6">
            <VariableDisplay variables={variables} />
            <Separator />
            <CallStackDisplay callStack={callStack} />
          </div>
        </ScrollArea>
      </PanelContent>
    </>
  );
}

function VariableDisplay({ variables }: { variables: VariableState | undefined }) {
  const entries = variables ? Object.entries(variables) : [];
  return (
    <div>
      <h3 className="font-semibold text-lg mb-2">Variables</h3>
      {entries.length > 0 ? (
        <div className="space-y-2 text-sm font-mono bg-muted/50 p-3 rounded-md">
          <AnimatePresence>
            {entries.map(([key, value]) => (
              <motion.div
                key={key}
                layout
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="flex justify-between items-center"
              >
                <span className="text-muted-foreground">{key}:</span>
                <motion.span
                    key={JSON.stringify(value)}
                    initial={{ scale: 0.9, opacity: 0.5 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="font-bold text-primary px-2 py-0.5 bg-primary/10 rounded-md"
                >
                  {JSON.stringify(value)}
                </motion.span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground italic">No variables in scope.</p>
      )}
    </div>
  );
}

function CallStackDisplay({ callStack }: { callStack: CallStackFrame[] | undefined }) {
  return (
    <div>
      <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
        Call Stack
      </h3>
      <div className="space-y-2">
        <AnimatePresence>
        {callStack && callStack.length > 0 ? (
          [...callStack].reverse().map((frame, index) => (
            <motion.div
              key={frame.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20, transition: { duration: 0.2 } }}
              className={cn(
                  "bg-muted/50 p-3 rounded-md shadow-sm",
                  index === 0 && "border-l-4 border-primary"
                )}
            >
              <div className="flex justify-between items-center font-mono text-sm">
                <span className="font-bold text-primary">
                  {frame.functionName}(
                  <span className="text-foreground/80">{Object.values(frame.args).join(', ')}</span>)
                </span>
                {index === 0 && (
                  <span className="text-xs font-sans px-2 py-0.5 bg-primary text-primary-foreground rounded-full">
                    Current
                  </span>
                )}
              </div>
              {frame.returnValue !== undefined && (
                 <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground animate-in fade-in-0 duration-500">
                    <ArrowLeft className="w-4 h-4 text-green-500"/>
                    <span>Returning: <span className="font-bold text-green-500">{JSON.stringify(frame.returnValue)}</span></span>
                 </div>
              )}
            </motion.div>
          ))
        ) : (
          <p className="text-sm text-muted-foreground italic">Call stack is empty.</p>
        )}
        </AnimatePresence>
      </div>
    </div>
  );
}
