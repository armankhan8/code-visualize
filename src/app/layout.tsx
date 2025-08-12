// src/app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { Inter } from 'next/font/google';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { Bot, CodeXml, GitBranch, Home, PencilRuler, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'AlgoViz',
  description: 'Interactive code visualization tool to understand complex algorithms.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn('font-body antialiased bg-background', inter.variable)}>
        <SidebarProvider>
          <Sidebar>
            <SidebarHeader>
              <div className="flex items-center gap-2 p-2 pr-3">
                <CodeXml className="w-8 h-8 text-primary" />
                <h1 className="text-2xl font-bold tracking-tighter">
                  Algo<span className="text-primary/80">Viz</span>
                </h1>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <Link href="/" passHref>
                    <SidebarMenuButton tooltip="Home">
                      <Home />
                      <span>Home</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <Link href="/visualize" passHref>
                    <SidebarMenuButton tooltip="Visualize Code">
                      <PencilRuler />
                      <span>Visualize Code</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <Link href="/simplify" passHref>
                    <SidebarMenuButton tooltip="AI Simplifier">
                      <Bot />
                      <span>AI Simplifier</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
              {/* Footer content if needed */}
            </SidebarFooter>
          </Sidebar>
          <SidebarInset>
            <div className="flex flex-col h-screen">
              <header className="flex items-center justify-between p-2 pr-4 border-b">
                 <SidebarTrigger />
                 <div className="flex items-center gap-2">
                    {/* Header buttons can go here */}
                 </div>
              </header>
              {children}
            </div>
          </SidebarInset>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
