import { AuthProvider } from '@/lib/auth/AuthProvider';
import { Sidebar } from './Sidebar';

export function SidebarWrapper({
  isCollapsed,
  onToggle,
}: {
  isCollapsed?: boolean;
  onToggle?: () => void;
}) {
  // Get current path from window.location if available (client-side)
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';

  return (
    <AuthProvider>
      <Sidebar isCollapsed={isCollapsed} onToggle={onToggle} currentPath={currentPath} />
    </AuthProvider>
  );
}
