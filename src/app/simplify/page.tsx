// src/app/simplify/page.tsx
'use client';

import { AiSimplifier } from '@/components/algoviz/AiSimplifier';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function SimplifyPage() {
  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>AI Algorithm Simplifier</CardTitle>
          <CardDescription>
            Paste a complex algorithm below and let AI simplify it into
            easy-to-understand pseudocode.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AiSimplifier />
        </CardContent>
      </Card>
    </div>
  );
}
