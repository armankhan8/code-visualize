'use client';

import { CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { VisualizationState } from '@/types';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface VisualizationPanelProps {
  visualization: VisualizationState;
}

export function VisualizationPanel({ visualization }: VisualizationPanelProps) {
  const { stack, message } = visualization;

  return (
    <>
      <CardHeader>
        <CardTitle>Visualization</CardTitle>
        <CardDescription>{message}</CardDescription>
      </CardHeader>
      <div className="flex-1 flex flex-col items-center justify-center p-4 min-h-[300px]">
        <div className="w-full max-w-md space-y-2">
          {stack.length > 0 ? (
            [...stack].reverse().map((item) => (
              <div
                key={item.id}
                className="bg-card border rounded-lg p-4 shadow-md w-full mx-auto transition-all duration-300 animate-in fade-in-50 slide-in-from-bottom-5"
              >
                <div className="flex items-center justify-between font-mono text-lg">
                  <span className="text-muted-foreground">{item.value}</span>
                  {item.result !== undefined && (
                    <div className="flex items-center gap-2">
                        <ArrowRight className="w-6 h-6 text-green-500" />
                        <span className="font-bold text-2xl text-green-500">{item.result}</span>
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
             <div className="text-center text-muted-foreground flex flex-col items-center gap-4 p-8">
                <CheckCircle2 className="w-16 h-16 text-green-500" />
                <p className="text-lg">Execution Complete</p>
             </div>
          )}
        </div>
      </div>
    </>
  );
}
