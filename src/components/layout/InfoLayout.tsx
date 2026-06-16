import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { Moon, Sun } from '@phosphor-icons/react';

interface InfoLayoutProps {
  children: ReactNode;
}

export function InfoLayout({ children }: InfoLayoutProps) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-canvas-soft text-ink transition-colors duration-300">
      <header className="sticky top-0 z-50 bg-canvas/80 backdrop-blur-md border-b border-hairline h-16">
        <div className="max-w-[1400px] mx-auto px-6 h-full flex items-center justify-between">
          <button type="button" onClick={() => navigate('/dashboard')} className="flex items-center gap-3 cursor-pointer">
            <div className="size-6 rounded-md bg-primary flex items-center justify-center">
              <svg className="size-3 text-on-primary" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
              </svg>
            </div>
            <span className="text-sm font-semibold tracking-tight text-ink">SnippetVault</span>
          </button>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-1.5 text-body hover:text-ink hover:bg-canvas-soft-2 rounded-md transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun weight="bold" className="size-4" /> : <Moon weight="bold" className="size-4" />}
            </button>
            {user ? (
              <>
                <button
                  type="button"
                  onClick={() => navigate('/dashboard')}
                  className="text-sm font-medium text-body hover:text-ink transition-colors cursor-pointer"
                >
                  Dashboard
                </button>
                <div className="w-px h-4 bg-hairline" />
                <button
                  type="button"
                  onClick={logout}
                  className="text-sm text-body hover:text-ink transition-colors cursor-pointer"
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="px-3 py-1.5 text-sm font-medium text-ink hover:bg-canvas-soft-2 rounded-md transition-colors cursor-pointer"
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/signup')}
                  className="px-3 py-1.5 text-sm font-medium bg-primary text-on-primary hover:opacity-80 rounded-md transition-all active:scale-95 cursor-pointer"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {children}

      <footer className="bg-canvas border-t border-hairline pt-16 pb-8">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2">
              <div className="size-5 rounded-md bg-primary flex items-center justify-center">
                <svg className="size-2.5 text-on-primary" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-ink">SnippetVault</span>
            </div>
            <div className="flex items-center gap-6">
              <button type="button" onClick={() => navigate('/about')} className="text-sm text-body hover:text-ink transition-colors cursor-pointer">About</button>
              <button type="button" onClick={() => navigate('/privacy')} className="text-sm text-body hover:text-ink transition-colors cursor-pointer">Privacy</button>
              <button type="button" onClick={() => navigate('/terms')} className="text-sm text-body hover:text-ink transition-colors cursor-pointer">Terms</button>
              <button type="button" onClick={() => navigate('/legal')} className="text-sm text-body hover:text-ink transition-colors cursor-pointer">Legal</button>
            </div>
          </div>
          <div className="pt-6 border-t border-hairline text-center text-xs text-mute">
            &copy; {new Date().getFullYear()} SnippetVault. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
