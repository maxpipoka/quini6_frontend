import { useState, useEffect } from 'react';
import { AuthProvider } from '@/lib/auth/AuthProvider';
import { Sidebar } from './Sidebar';

export function SidebarWrapper({
  isCollapsed,
  onToggle,
}: {
  isCollapsed?: boolean;
  onToggle?: () => void;
}) {
  const [isClient, setIsClient] = useState(false);
  const [currentPath, setCurrentPath] = useState('/');

  useEffect(() => {
    setIsClient(true);
    setCurrentPath(window.location.pathname);
  }, []);

  if (!isClient) {
    // Return empty to avoid SSR hydration mismatch
    return null;
  }

  return (
    <AuthProvider>
      <Sidebar isCollapsed={isCollapsed} onToggle={onToggle} currentPath={currentPath} />
    </AuthProvider>
  );
}
