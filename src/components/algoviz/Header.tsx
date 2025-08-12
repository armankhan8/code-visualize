'use client';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Bot, CodeXml, RefreshCw } from 'lucide-react';
import { AiSimplifier } from './AiSimplifier';

interface HeaderProps {
  onReset: () => void;
  children?: React.ReactNode;
}

export function Header({ onReset, children }: HeaderProps) {
  return (
    <header className="flex items-center justify-between p-2 pr-4 pl-4 bg-background/95 backdrop-blur-sm border-b z-10">
      <div className="flex items-center gap-2">
        <CodeXml className="w-8 h-8 text-primary" />
        <h1 className="text-2xl font-bold tracking-tighter">
          Algo<span className="text-primary/80">Viz</span>
        </h1>
      </div>
      <div className="flex items-center gap-2">
        {children}
        <Button variant="ghost" size="icon" onClick={onReset} aria-label="Reset Visualization">
          <RefreshCw className="w-5 h-5" />
        </Button>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">
              <Bot className="w-5 h-5 mr-2" />
              AI Algorithm Simplifier
            </Button>
          </SheetTrigger>
          <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
            <SheetHeader>
              <SheetTitle>AI Algorithm Simplifier</SheetTitle>
              <SheetDescription>
                Paste a complex algorithm below and let AI simplify it into
                easy-to-understand pseudocode.
              </SheetDescription>
            </SheetHeader>
            <div className="mt-4">
              <AiSimplifier />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
