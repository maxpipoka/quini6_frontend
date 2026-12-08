import { useState, useEffect, useContext } from 'react';
import {
  LayoutDashboard,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Activity,
} from 'lucide-react';
import { useAuth } from '@/lib/auth/AuthProvider';

interface SidebarProps {
  isCollapsed?: boolean;
  onToggle?: () => void;
}

const NAV_ITEMS = [
  { href: '/admin/draws', label: 'Sorteos', icon: LayoutDashboard },
  { href: '/admin/change-password', label: 'Cambiar contraseña', icon: Settings },
];

const AUTH_NAV_ITEMS = [{ href: '/admin/health', label: 'Salud del sistema', icon: Activity }];

export function Sidebar({ isCollapsed = false, onToggle }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(isCollapsed);
  const [currentPath, setCurrentPath] = useState('');
  const { user, isLoading, logout } = useAuth();
  const STORAGE_KEY = 'sidebar-collapsed';

  // Don't render anything until auth state is resolved
  if (isLoading) {
    return (
      <aside
        className="fixed inset-y-0 left-0 z-40 border-r border-border bg-surface transition-all duration-300"
        style={{ width: 'var(--sidebar-width)' }}
        aria-label="Navegación principal"
      >
        <nav className="flex-1 space-y-1 overflow-y-auto p-4" style={{ minWidth: 'var(--sidebar-w-16-width)' }}>
          <ul className="space-y-1">
            <li>
              <div className="flex items-center gap-3 rounded-lg px-3 py-2.5">
                <div className="size-5 flex-shrink-0" aria-hidden="true" />
                <div className="h-4 w-24 bg-border animate-pulse rounded" />
              </div>
            </li>
            <li>
              <div className="flex items-center gap-3 rounded-lg px-3 py-2.5">
                <div className="size-5 flex-shrink-0" aria-hidden="true" />
                <div className="h-4 w-32 bg-border animate-pulse rounded" />
              </div>
            </li>
          </ul>
        </nav>
        <div className="border-t border-border p-4">
          <div className="h-12 w-full bg-border animate-pulse rounded" />
        </div>
      </aside>
    );
  }

  const toggle = () => {
    const newCollapsed = !collapsed;
    setCollapsed(newCollapsed);
    localStorage.setItem(STORAGE_KEY, String(newCollapsed));
    onToggle?.();
  };

  const handleLogout = () => {
    logout().catch(() => {
      window.location.href = '/admin/login';
    });
  };

  // Combine nav items based on auth state
  const navItems = [...NAV_ITEMS, ...(user ? AUTH_NAV_ITEMS : [])];

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 border-r border-border bg-surface transition-all duration-300 ${collapsed ? 'w-16' : ''}`}
      style={{ width: collapsed ? 'var(--sidebar-w-16-width)' : 'var(--sidebar-width)' }}
      aria-label="Navegación principal"
    >
      <nav
        className="flex-1 space-y-1 overflow-y-auto p-4"
        style={{ minWidth: 'var(--sidebar-w-16-width)' }}
      >
        <ul className="space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <a
                href={href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-text-secondary transition-colors hover:bg-surface hover:text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 ${
                  currentPath === href ? 'bg-primary-100 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400' : ''
                }`}
                title={collapsed ? label : undefined}
              >
                <Icon className="size-5 flex-shrink-0" aria-hidden="true" />
                {!collapsed && <span className="font-medium">{label}</span>}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-border p-4">
        {!collapsed && user && (
          <button
            onClick={handleLogout}
            className="bg-error-50 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-error-600 dark:bg-error-900/20 dark:text-error-400 transition-colors hover:bg-error-100 dark:hover:bg-error-900/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-error-500 focus-visible:ring-offset-2"
          >
            <LogOut className="size-5 flex-shrink-0" aria-hidden="true" />
            <span className="font-medium">Cerrar sesión</span>
          </button>
        )}

        <button
          onClick={toggle}
          className={`flex w-full items-center justify-center rounded-lg px-3 py-2 text-text-secondary transition-colors hover:bg-surface hover:text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 ${
            collapsed ? 'ml-auto' : ''
          }`}
          aria-label={collapsed ? 'Expandir menú' : 'Colapsar menú'}
          aria-expanded={!collapsed}
        >
          {collapsed ? (
            <ChevronRight className="size-5" aria-hidden="true" />
          ) : (
            <ChevronLeft className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>
    </aside>
  );
}
