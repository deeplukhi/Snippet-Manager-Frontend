import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export function Signup() {
  const { signUpWithEmail, loginWithGoogle, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const from = (location.state as any)?.from?.pathname || '/dashboard';

  React.useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      await signUpWithEmail(email.trim(), password, name.trim() || undefined);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred during sign up');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithGoogle();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to sign up with Google');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-canvas-soft text-ink font-sans flex flex-col justify-center items-center relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8">
      <div className="pointer-events-none fixed inset-0 z-0 opacity-40"
        style={{
          backgroundImage: `linear-gradient(var(--color-hairline) 1px, transparent 1px), linear-gradient(90deg, var(--color-hairline) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-10"
          style={{ top: '20%', left: '30%', background: 'radial-gradient(circle, rgba(0,124,240,0.4) 0%, transparent 70%)' }}
        />
        <div className="absolute w-[400px] h-[400px] rounded-full blur-[100px] opacity-10"
          style={{ bottom: '25%', right: '25%', background: 'radial-gradient(circle, rgba(121,40,202,0.4) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-md w-full space-y-8 relative z-10">
        <div className="text-center">
          <div className="flex justify-center items-center gap-3 mb-6">
            <div className="size-8 rounded-md bg-primary flex items-center justify-center">
              <svg className="size-4 text-on-primary" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
              </svg>
            </div>
            <span className="text-sm font-semibold tracking-tight text-ink">SnippetVault</span>
          </div>
          <h2 className="text-3xl font-semibold leading-none tracking-[-1.28px] text-ink">
            Create your account.
          </h2>
          <p className="mt-2 text-sm text-body">
            Start collecting and sharing your code.
          </p>
        </div>

        <div className="bg-canvas rounded-lg p-8 border border-hairline shadow-level-4 relative">
          {error && (
            <div className="mb-6 bg-red-500/10 border border-red-500/20 rounded-[8px] p-3 text-xs text-red-400 flex items-start gap-2">
              <svg className="size-4 shrink-0 mt-0.5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="signup-name" className="block text-[12px] font-mono text-body uppercase tracking-wider mb-2">
                Username
              </label>
              <input
                id="signup-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-[40px] bg-canvas text-ink border border-hairline rounded-sm px-3 text-sm placeholder-mute focus:outline-none focus:border-hairline-strong focus:ring-1 focus:ring-hairline-strong/30 transition-all font-sans"
                placeholder="your_username"
              />
            </div>

            <div>
              <label htmlFor="signup-email" className="block text-[12px] font-mono text-body uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                id="signup-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-[40px] bg-canvas text-ink border border-hairline rounded-sm px-3 text-sm placeholder-mute focus:outline-none focus:border-hairline-strong focus:ring-1 focus:ring-hairline-strong/30 transition-all font-sans"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="signup-password" className="block text-[12px] font-mono text-body uppercase tracking-wider mb-2">
                Password
              </label>
              <input
                id="signup-password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-[40px] bg-canvas text-ink border border-hairline rounded-sm px-3 text-sm placeholder-mute focus:outline-none focus:border-hairline-strong focus:ring-1 focus:ring-hairline-strong/30 transition-all font-sans"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label htmlFor="signup-confirm-password" className="block text-[12px] font-mono text-body uppercase tracking-wider mb-2">
                Confirm Password
              </label>
              <input
                id="signup-confirm-password"
                name="confirmPassword"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full h-[40px] bg-canvas text-ink border border-hairline rounded-sm px-3 text-sm placeholder-mute focus:outline-none focus:border-hairline-strong focus:ring-1 focus:ring-hairline-strong/30 transition-all font-sans"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-[40px] bg-primary text-on-primary hover:opacity-90 transition-all rounded-full text-sm font-medium flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <svg className="animate-spin size-4 text-on-primary" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-hairline" />
            </div>
            <div className="relative flex justify-center text-[12px]">
              <span className="px-3 bg-canvas text-body uppercase tracking-wider font-mono">Or continue with</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full h-[40px] bg-canvas hover:bg-canvas-soft-2 border border-hairline text-ink transition-all rounded-full text-sm font-medium flex items-center justify-center gap-3 active:scale-[0.98] cursor-pointer"
          >
            <svg className="size-4 shrink-0" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582l3.51-3.51C17.642 1.09 14.99 0 12 0 7.354 0 3.307 2.67 1.296 6.547l3.97 3.218z" />
              <path fill="#4285F4" d="M23.49 12.275c0-.825-.074-1.62-.21-2.385H12v4.51h6.44c-.278 1.463-1.103 2.703-2.346 3.535l3.66 2.835c2.14-1.975 3.376-4.887 3.376-8.495z" />
              <path fill="#FBBC05" d="M5.266 14.235A7.02 7.02 0 0 1 4.909 12c0-.785.13-1.54.357-2.235L1.296 6.547A11.905 11.905 0 0 0 0 12c0 1.94.464 3.774 1.296 5.453l3.97-3.218z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.956-1.08 7.94-2.915l-3.66-2.835c-1.015.68-2.313 1.085-3.94 1.085-3.047 0-5.628-2.056-6.547-4.825L1.82 17.73A11.972 11.972 0 0 0 12 24z" />
            </svg>
            Google
          </button>
        </div>

        <div className="text-center text-sm text-body">
          Already have an account?{' '}
          <Link to="/login" className="text-ink hover:underline font-medium">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
export default Signup;
