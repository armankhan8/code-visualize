// src/components/algoviz/CodePanel.tsx
'use client';

import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { useEffect, useRef } from 'react';
import { Textarea } from '@/components/ui/textarea';

interface CodePanelProps {
  code: string[];
  activeLine: number;
  editable?: boolean;
  onCodeChange?: (code: string) => void;
}

export function CodePanel({ code, activeLine, editable = false, onCodeChange }: CodePanelProps) {
  const activeLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeLineRef.current) {
      activeLineRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [activeLine]);

  if (editable) {
    return (
      <div className="relative h-full font-mono text-sm bg-muted/20">
        <ScrollArea className="h-full">
            <div className="flex">
                <div className="p-4 pr-2 text-right text-muted-foreground select-none sticky left-0 bg-card z-10">
                {code.map((_, index) => (
                    <div 
                        key={index} 
                        className={cn(
                            "h-[21px] leading-[21px] transition-colors",
                            (index + 1 === activeLine) && 'text-primary font-bold'
                        )}
                    >
                        {index + 1}
                    </div>
                ))}
                </div>
                <div className="relative flex-1">
                    <Textarea
                        value={code.join('\n')}
                        onChange={(e) => onCodeChange?.(e.target.value)}
                        className="absolute inset-0 resize-none bg-transparent border-0 rounded-none focus-visible:ring-0 p-4 pl-2 z-10 text-transparent caret-foreground"
                        spellCheck="false"
                    />
                    <div className="p-4 pl-2 whitespace-pre-wrap pointer-events-none">
                        {code.map((line, index) => {
                            const isActive = index + 1 === activeLine;
                            return (
                                <div
                                key={index}
                                ref={isActive ? activeLineRef : null}
                                className={cn(
                                    'rounded-md transition-all duration-200 h-[21px] leading-[21px]',
                                    isActive && 'bg-primary/10 -mx-4 px-4'
                                )}
                                >
                                    {line || ' '}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </ScrollArea>
      </div>
    );
  }

  return (
    <ScrollArea className="flex-1">
      <div className="p-4 font-mono text-sm">
        {code.map((line, index) => {
          const isActive = index + 1 === activeLine;
          return (
            <div
              key={index}
              ref={isActive ? activeLineRef : null}
              className={cn(
                'flex items-start rounded-md px-2 py-1 transition-all duration-300',
                isActive && 'bg-primary/10'
              )}
            >
              <span className="w-8 text-right pr-4 text-muted-foreground select-none">
                {index + 1}
              </span>
              <pre className="flex-1 whitespace-pre-wrap">{line}</pre>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
}
