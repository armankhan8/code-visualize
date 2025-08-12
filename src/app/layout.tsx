// src/app/layout.tsx
'use client';

import Head from 'next/head';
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
  SidebarInset,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { Bot, CodeXml, Home, PanelLeft, PencilRuler } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSidebar } from '@/hooks/use-sidebar-state';
import { usePathname } from 'next/navigation';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { setOpen, toggleSidebar } = useSidebar();

  const handleSidebarToggle = () => {
    setOpen((prev: boolean) => !prev);
  };

  function Header() {
    // This now correctly uses the hook from the provider context
    const { toggleSidebar } = useSidebar();
    return (
      <header className="flex h-14 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur-sm lg:h-[60px] lg:px-6">
        <Button
          variant="outline"
          size="icon"
          className="shrink-0 md:hidden"
          onClick={toggleSidebar}
        >
          <PanelLeft className="h-5 w-5" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
        <div className="flex-1" />
        {/* Header buttons can go here */}
      </header>
    );
  }

  return (
    <>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2 pr-3 group-data-[state=expanded]/sidebar-wrapper:flex">
            <CodeXml className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold tracking-tighter group-data-[state=collapsed]/sidebar-wrapper:hidden">
              Algo<span className="text-primary/80">Viz</span>
            </h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/" passHref>
                <SidebarMenuButton tooltip="Home" isActive={pathname === '/'}>
                  <Home />
                  <span>Home</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/visualize" passHref>
                <SidebarMenuButton tooltip="Visualize Code" isActive={pathname === '/visualize'}>
                  <PencilRuler />
                  <span>Visualize Code</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/simplify" passHref>
                <SidebarMenuButton tooltip="AI Simplifier" isActive={pathname === '/simplify'}>
                  <Bot />
                  <span>AI Simplifier</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <Button variant="ghost" onClick={handleSidebarToggle}>
            <PanelLeft />
            <span className="group-data-[state=collapsed]/sidebar-wrapper:hidden">Collapse</span>
          </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header />
        {children}
      </SidebarInset>
    </>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <Head>
        <title>AlgoViz</title>
        <meta name="description" content="Interactive code visualization tool to understand complex algorithms." />
      </Head>
      <body className={cn('font-body antialiased bg-background', inter.variable)}>
        <SidebarProvider>
          <AppLayout>{children}</AppLayout>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
