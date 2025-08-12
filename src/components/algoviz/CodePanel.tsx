'use client';

import { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { useEffect, useRef } from 'react';

interface CodePanelProps {
  code: string[];
  activeLine: number;
}

export function CodePanel({ code, activeLine }: CodePanelProps) {
  const activeLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeLineRef.current) {
      activeLineRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [activeLine]);

  return (
    <>
      <CardHeader>
        <CardTitle>Code</CardTitle>
        <CardDescription>The code being executed</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col p-0">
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
                    isActive && 'bg-primary/10 scale-[1.02] shadow-lg'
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
      </CardContent>
    </>
  );
}
