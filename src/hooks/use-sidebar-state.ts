// A client-side hook to get the sidebar state from cookies
'use client';
import { useState, useEffect } from 'react';

export function useSidebarState(defaultState: 'expanded' | 'collapsed' = 'expanded') {
  const [sidebarState, setSidebarState] = useState<'expanded' | 'collapsed'>(defaultState);

  useEffect(() => {
    const cookieValue = document.cookie
      .split('; ')
      .find((row) => row.startsWith('sidebar_state='))
      ?.split('=')[1];
    
    if (cookieValue === 'expanded' || cookieValue === 'collapsed') {
      setSidebarState(cookieValue);
    }
  }, []);

  const toggleSidebar = () => {
    const nextState = sidebarState === 'expanded' ? 'collapsed' : 'expanded';
    setSidebarState(nextState);
    document.cookie = `sidebar_state=${nextState}; path=/; max-age=604800`;
  };

  return { sidebarState, toggleSidebar };
}

// Re-export the useSidebar hook from the UI component
// This can be useful for components outside the main layout
import { useSidebar } from '@/components/ui/sidebar';
export { useSidebar };
