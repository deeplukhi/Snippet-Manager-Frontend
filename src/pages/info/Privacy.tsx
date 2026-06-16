import { useNavigate } from 'react-router-dom';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { Moon, Sun } from '@phosphor-icons/react';

export function Privacy() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-[var(--color-canvas-soft)] text-[var(--color-ink)] selection:bg-[#171717] selection:text-white transition-colors duration-300">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-[var(--color-canvas)]/80 backdrop-blur-md border-b border-[var(--color-hairline)] h-16">
        <div className="max-w-[1400px] mx-auto px-6 h-full flex items-center justify-between">
          <button type="button" onClick={() => navigate('/dashboard')} className="flex items-center gap-3 cursor-pointer">
            <div className="size-6 rounded-md bg-[var(--color-primary)] flex items-center justify-center">
              <svg className="size-3 text-[var(--color-on-primary)]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
              </svg>
            </div>
            <span className="text-sm font-semibold tracking-tight text-[var(--color-ink)]">SnippetVault</span>
          </button>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-1.5 text-[var(--color-body)] hover:text-[var(--color-ink)] hover:bg-[var(--color-canvas-soft-2)] rounded-md transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun weight="bold" className="size-4" /> : <Moon weight="bold" className="size-4" />}
            </button>
            {user ? (
              <>
                <button
                  type="button"
                  onClick={() => navigate('/dashboard')}
                  className="text-sm font-medium text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
                >
                  Dashboard
                </button>
                <div className="w-px h-4 bg-[var(--color-hairline)]" />
                <button
                  type="button"
                  onClick={logout}
                  className="text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="px-3 py-1.5 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-canvas-soft-2)] rounded-md transition-colors cursor-pointer"
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/signup')}
                  className="px-3 py-1.5 text-sm font-medium bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:opacity-80 rounded-md transition-all active:scale-95 cursor-pointer"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <section className="py-24 lg:py-32">
          <div className="max-w-[720px] mx-auto px-6">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center gap-1.5 text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors mb-12 cursor-pointer"
            >
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5" /><polyline points="12 19 5 12 12 5" />
              </svg>
              Back to dashboard
            </button>

            <h1 className="text-4xl md:text-5xl font-semibold tracking-[-1.6px] text-[var(--color-ink)] leading-[1.08] mb-6">
              Privacy Policy.
            </h1>

            <p className="text-sm text-[var(--color-mute)] mb-10">Last updated: June 15, 2026</p>

            <hr className="border-[var(--color-hairline)] mb-10" />

            <div className="space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-[var(--color-ink)] mb-3">Information We Collect</h2>
                <p className="text-[var(--color-body)] leading-relaxed">
                  We collect information you provide when creating an account, such as your email address and display name. We also collect data about how you interact with the service, including snippets you save, collections you create, and feature usage patterns.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-[var(--color-ink)] mb-3">How We Use Your Information</h2>
                <p className="text-[var(--color-body)] leading-relaxed">
                  Your information is used to provide, maintain, and improve our service. This includes authenticating your account, syncing your snippets across devices, and analysing usage trends to build better features. We never sell your personal data.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-[var(--color-ink)] mb-3">Data Storage and Security</h2>
                <p className="text-[var(--color-body)] leading-relaxed">
                  Your data is encrypted at rest and in transit. We use industry-standard security measures to protect your information. You can export or delete your data at any time from your account settings.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-[var(--color-ink)] mb-3">Third-Party Services</h2>
                <p className="text-[var(--color-body)] leading-relaxed">
                  We may use third-party service providers for infrastructure and analytics. These providers are bound by data processing agreements and are not permitted to use your data for any purpose beyond what is necessary to provide their services.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-[var(--color-ink)] mb-3">Contact</h2>
                <p className="text-[var(--color-body)] leading-relaxed">
                  If you have any questions about this Privacy Policy, please contact us at privacy@snippetmanager.dev.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[var(--color-canvas)] border-t border-[var(--color-hairline)] pt-16 pb-8">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2">
              <div className="size-5 rounded-md bg-[var(--color-primary)] flex items-center justify-center">
                <svg className="size-2.5 text-[var(--color-on-primary)]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-[var(--color-ink)]">SnippetVault</span>
            </div>
            <div className="flex items-center gap-6">
              <button type="button" onClick={() => navigate('/about')} className="text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">About</button>
              <button type="button" onClick={() => navigate('/privacy')} className="text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">Privacy</button>
              <button type="button" onClick={() => navigate('/terms')} className="text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">Terms</button>
              <button type="button" onClick={() => navigate('/legal')} className="text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">Legal</button>
            </div>
          </div>
          <div className="pt-6 border-t border-[var(--color-hairline)] text-center text-xs text-[var(--color-mute)]">
            &copy; {new Date().getFullYear()} SnippetVault. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
