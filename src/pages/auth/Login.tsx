import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export function Login() {
  const { loginWithGoogle, loginWithEmail, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const from = (location.state as any)?.from?.pathname || '/dashboard';

  React.useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await loginWithEmail(email.trim(), password);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred during sign in');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to sign in with Google');
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[var(--color-canvas-soft)] text-[var(--color-ink)] font-sans flex flex-col justify-center items-center relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8">
      <div className="pointer-events-none fixed inset-0 z-0 opacity-40"
        style={{
          backgroundImage: `linear-gradient(var(--color-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--color-hairline) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-10"
          style={{ top: '20%', left: '30%', background: 'radial-gradient(circle, rgba(0,112,243,0.4) 0%, transparent 70%)' }}
        />
        <div className="absolute w-[400px] h-[400px] rounded-full blur-[100px] opacity-10"
          style={{ bottom: '25%', right: '25%', background: 'radial-gradient(circle, rgba(121,40,202,0.4) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-md w-full space-y-8 relative z-10">
        <div className="text-center">
          <div className="flex justify-center items-center gap-3 mb-6">
            <div className="size-8 rounded-lg bg-[var(--color-primary)] flex items-center justify-center">
              <svg className="size-4 text-[var(--color-on-primary)]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
              </svg>
            </div>
            <span className="text-sm font-semibold tracking-tight text-[var(--color-ink)]">SnippetVault</span>
          </div>
          <h2 className="text-3xl font-semibold leading-none tracking-[-1.28px] text-[var(--color-ink)]">
            Welcome back.
          </h2>
          <p className="mt-2 text-sm text-[var(--color-body)]">
            Sign in to access your snippet vault.
          </p>
        </div>

        <div className="bg-[var(--color-canvas)] rounded-xl p-8 border border-[var(--color-hairline)] shadow-lg relative">
          {error && (
            <div className="mb-6 bg-[var(--color-error)]/10 border border-[var(--color-error)]/20 rounded-lg p-3 text-xs text-[var(--color-error)] flex items-start gap-2">
              <svg className="size-4 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email-address" className="block text-[12px] font-mono text-[var(--color-body)] uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-10 bg-[var(--color-canvas)] text-[var(--color-ink)] border border-[var(--color-hairline)] rounded-lg px-3 text-sm placeholder-[var(--color-mute)] focus:outline-none focus:border-[var(--color-hairline-strong)] focus:ring-1 focus:ring-[var(--color-hairline-strong)]/30 transition-all font-sans"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-[12px] font-mono text-[var(--color-body)] uppercase tracking-wider mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-10 bg-[var(--color-canvas)] text-[var(--color-ink)] border border-[var(--color-hairline)] rounded-lg px-3 text-sm placeholder-[var(--color-mute)] focus:outline-none focus:border-[var(--color-hairline-strong)] focus:ring-1 focus:ring-[var(--color-hairline-strong)]/30 transition-all font-sans"
                placeholder="••••••••"
              />
            </div>

            <div className="flex justify-end -mt-3">
              <Link to="/forgot-password" className="text-xs text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-10 bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:opacity-90 transition-all rounded-lg text-sm font-medium flex items-center justify-center gap-2 active:scale-[0.97] cursor-pointer disabled:opacity-50 shadow-sm"
            >
              {loading ? (
                <svg className="animate-spin size-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-[var(--color-hairline)]" />
            </div>
            <div className="relative flex justify-center text-[12px]">
              <span className="px-3 bg-[var(--color-canvas)] text-[var(--color-body)] uppercase tracking-wider font-mono">Or continue with</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={googleLoading}
            className="w-full h-10 bg-[var(--color-canvas)] hover:bg-[var(--color-canvas-soft-2)] border border-[var(--color-hairline)] text-[var(--color-ink)] transition-all rounded-lg text-sm font-medium flex items-center justify-center gap-3 active:scale-[0.97] cursor-pointer disabled:opacity-50"
          >
            {googleLoading ? (
              <svg className="animate-spin size-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              <>
                <svg className="size-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582l3.51-3.51C17.642 1.09 14.99 0 12 0 7.354 0 3.307 2.67 1.296 6.547l3.97 3.218z" />
                  <path fill="#4285F4" d="M23.49 12.275c0-.825-.074-1.62-.21-2.385H12v4.51h6.44c-.278 1.463-1.103 2.703-2.346 3.535l3.66 2.835c2.14-1.975 3.376-4.887 3.376-8.495z" />
                  <path fill="#FBBC05" d="M5.266 14.235A7.02 7.02 0 0 1 4.909 12c0-.785.13-1.54.357-2.235L1.296 6.547A11.905 11.905 0 0 0 0 12c0 1.94.464 3.774 1.296 5.453l3.97-3.218z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.956-1.08 7.94-2.915l-3.66-2.835c-1.015.68-2.313 1.085-3.94 1.085-3.047 0-5.628-2.056-6.547-4.825L1.82 17.73A11.972 11.972 0 0 0 12 24z" />
                </svg>
                Google
              </>
            )}
          </button>
        </div>

        <div className="text-center text-sm text-[var(--color-body)]">
          Don't have an account?{' '}
          <Link to="/signup" className="text-[var(--color-ink)] hover:underline font-medium">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
export default Login;
