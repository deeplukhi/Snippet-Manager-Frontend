import { type ReactNode, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Breadcrumbs } from './Breadcrumbs';
import { BreadcrumbProvider } from '@/contexts/BreadcrumbContext';
import { useAuth } from '@/contexts/AuthContext';

interface AppLayoutProps {
  children: ReactNode;
}

function getInitials(name: string | null, email: string): string {
  if (name) {
    return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
  }
  return email[0].toUpperCase();
}

export function AppLayout({ children }: AppLayoutProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    setShowProfileMenu(false);
    await logout();
    navigate('/login');
  };

  return (
    <div className="flex h-[100dvh] bg-[var(--color-canvas-soft)] text-[var(--color-ink)] font-sans">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <BreadcrumbProvider>
        <header className="sticky top-0 z-30 bg-[var(--color-canvas)]/85 backdrop-blur-lg border-b border-[var(--color-hairline)] px-4 md:px-6 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="md:hidden size-8 flex items-center justify-center rounded-md text-[var(--color-body)] hover:text-[var(--color-ink)] hover:bg-[var(--color-canvas-soft-2)] transition-colors cursor-pointer shrink-0"
              aria-label="Open sidebar"
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
              </svg>
            </button>

            <Breadcrumbs />
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <Link
              to="/snippets/new"
              className="inline-flex items-center gap-1.5 px-3 md:px-4 h-8 md:h-9 bg-[var(--color-primary)] text-[var(--color-on-primary)] rounded-lg text-xs md:text-sm font-medium hover:opacity-90 active:scale-[0.97] transition-all duration-200 cursor-pointer shadow-sm"
            >
              <svg className="size-3.5 md:size-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
              </svg>
              <span className="hidden sm:inline">New Snippet</span>
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="size-7 md:size-8 flex items-center justify-center rounded-full text-[var(--color-body)] hover:text-[var(--color-ink)] hover:bg-[var(--color-canvas-soft-2)] border border-[var(--color-hairline)] transition-all duration-200 cursor-pointer overflow-hidden"
                aria-label="Profile menu"
              >
                {user?.avatar ? (
                  <img src={user.avatar} alt="" className="size-full object-cover" />
                ) : (
                  <span className="text-xs font-medium">
                    {user ? getInitials(user.name, user.email) : '?'}
                  </span>
                )}
              </button>
              {showProfileMenu && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowProfileMenu(false)} />
                  <div className="absolute right-0 top-full mt-2 z-20 w-48 bg-[var(--color-canvas)] border border-[var(--color-hairline)] rounded-lg shadow-xl py-1.5 animate-[scale-in_0.15s_ease-out] origin-top-right">
                    <div className="px-3 py-2 border-b border-[var(--color-hairline)] mb-1">
                      <p className="text-sm font-medium text-[var(--color-ink)] truncate">{user?.name || 'User'}</p>
                      <p className="text-xs text-[var(--color-body)] truncate">{user?.email}</p>
                    </div>
                    <Link
                      to="/profile"
                      onClick={() => setShowProfileMenu(false)}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] hover:bg-[var(--color-canvas-soft-2)] transition-colors"
                    >
                      <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                      </svg>
                      Profile
                    </Link>
                    <div className="border-t border-[var(--color-hairline)] mt-1 pt-1">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm text-[var(--color-error)] hover:bg-[var(--color-error)]/10 transition-colors cursor-pointer"
                      >
                        <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
                        </svg>
                        Sign Out
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <div className="flex-1 p-4 md:p-6 overflow-y-auto">
          {children}
        </div>
        </BreadcrumbProvider>
      </main>
    </div>
  );
}
