import { AuthProvider } from '@/lib/auth/AuthProvider';
import { Sidebar } from './Sidebar';

export function SidebarWrapper({
  isCollapsed,
  onToggle,
}: {
  isCollapsed?: boolean;
  onToggle?: () => void;
}) {
  return (
    <AuthProvider>
      <Sidebar isCollapsed={isCollapsed} onToggle={onToggle} />
    </AuthProvider>
  );
}
