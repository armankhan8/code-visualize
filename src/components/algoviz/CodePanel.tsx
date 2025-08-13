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
  const lineNumbersRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (activeLineRef.current) {
      activeLineRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [activeLine]);
  
  const handleScroll = () => {
    if (lineNumbersRef.current && textareaRef.current) {
        lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  if (editable) {
    return (
        <div className="relative h-full font-mono text-sm flex">
            <ScrollArea className="h-full" ref={lineNumbersRef}>
                <div className="p-4 pr-2 text-right text-muted-foreground select-none">
                {code.map((_, index) => (
                    <div 
                        key={index} 
                        className={cn(
                            "h-[21px] leading-[21px]",
                            (index + 1 === activeLine) && 'text-primary font-bold'
                        )}
                    >
                        {index + 1}
                    </div>
                ))}
                </div>
            </ScrollArea>
            <Textarea
                ref={textareaRef}
                value={code.join('\n')}
                onChange={(e) => onCodeChange?.(e.target.value)}
                onScroll={handleScroll}
                className="flex-1 resize-none bg-transparent border-0 rounded-none focus-visible:ring-0 p-4 pl-2"
            />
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
