'use client';

import { PanelHeader, PanelTitle, PanelContent } from '@/components/ui/panel';
import type { VisualizationState } from '@/types';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface VisualizationPanelProps {
  visualization: VisualizationState;
}

export function VisualizationPanel({ visualization }: VisualizationPanelProps) {
  const { stack, message } = visualization;

  return (
    <>
      <PanelHeader>
        <PanelTitle>Explanation</PanelTitle>
      </PanelHeader>
      <PanelContent className="flex-1 flex flex-col items-center justify-center p-4 min-h-[150px] overflow-hidden">
        <p className="text-center text-sm mb-4">{message}</p>
        <div className="w-full max-w-md space-y-2">
          {stack.length > 0 ? (
            [...stack].reverse().map((item, index) => (
              <div
                key={item.id}
                className="bg-card border rounded-lg p-3 shadow-sm w-full mx-auto transition-all duration-300 animate-in fade-in-50 slide-in-from-bottom-5"
                style={{ animationDelay: `${index * 50}ms`, zIndex: stack.length - index }}
              >
                <div className="flex items-center justify-between font-mono text-sm">
                  <span className="text-muted-foreground">{item.value}</span>
                  {item.result !== undefined && (
                    <div className="flex items-center gap-2 animate-in fade-in-0 slide-in-from-right-10 duration-500">
                        <ArrowRight className="w-5 h-5 text-green-500" />
                        <span className="font-bold text-lg text-green-500">{item.result}</span>
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
             <div className="text-center text-muted-foreground flex flex-col items-center gap-4 p-8 animate-in fade-in-0 zoom-in-95 duration-500">
                <CheckCircle2 className="w-12 h-12 text-green-500" />
                <p className="text-md">Execution Complete</p>
             </div>
          )}
        </div>
      </PanelContent>
    </>
  );
}
