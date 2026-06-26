import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export function ForgotPassword() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSent(false);
    setLoading(true);
    try {
      await resetPassword(email);
      setSent(true);
    } catch (err: any) {
      console.error('sendPasswordResetEmail error:', err);
      const msg = err.code
        ? err.message.replace('Firebase: ', '').replace(/\(.*\)\.?$/, '').trim()
        : err.message || 'Failed to send reset email';
      setError(msg || 'Failed to send reset email. Check Firebase Console → Authentication → Templates → Password reset.');
    } finally {
      setLoading(false);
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
            Reset password.
          </h2>
          <p className="mt-2 text-sm text-[var(--color-body)]">
            Enter your email and we'll send you a reset link.
          </p>
        </div>

        <div className="bg-[var(--color-canvas)] rounded-xl p-8 border border-[var(--color-hairline)] shadow-lg relative">
          {sent && (
            <div className="mb-6 bg-[var(--color-success)]/10 border border-[var(--color-success)]/20 rounded-lg p-3 text-xs text-[var(--color-success)] flex items-start gap-2">
              <svg className="size-4 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
              <span>Reset link sent! Check your inbox.</span>
            </div>
          )}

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
              <label htmlFor="reset-email" className="block text-[12px] font-mono text-[var(--color-body)] uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                id="reset-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-10 bg-[var(--color-canvas)] text-[var(--color-ink)] border border-[var(--color-hairline)] rounded-lg px-3 text-sm placeholder-[var(--color-mute)] focus:outline-none focus:border-[var(--color-hairline-strong)] focus:ring-1 focus:ring-[var(--color-hairline-strong)]/30 transition-all font-sans"
                placeholder="you@example.com"
              />
            </div>

            <button
              type="submit"
              disabled={loading || sent}
              className="w-full h-10 bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:opacity-90 transition-all rounded-lg text-sm font-medium flex items-center justify-center gap-2 active:scale-[0.97] cursor-pointer disabled:opacity-50 shadow-sm"
            >
              {loading ? (
                <svg className="animate-spin size-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : (
                'Send Reset Link'
              )}
            </button>
          </form>
        </div>

        <div className="text-center text-sm text-[var(--color-body)]">
          Remember your password?{' '}
          <Link to="/login" className="text-[var(--color-ink)] hover:underline font-medium">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
export default ForgotPassword;
