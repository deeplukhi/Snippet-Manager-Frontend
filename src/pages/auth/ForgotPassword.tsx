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
            Reset password.
          </h2>
          <p className="mt-2 text-sm text-body">
            Enter your email and we'll send you a reset link.
          </p>
        </div>

        <div className="bg-canvas rounded-lg p-8 border border-hairline shadow-level-4 relative">
          {sent && (
            <div className="mb-6 bg-green-500/10 border border-green-500/20 rounded-[8px] p-3 text-xs text-green-400 flex items-start gap-2">
              <svg className="size-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Reset link sent! Check your inbox.</span>
            </div>
          )}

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
              <label htmlFor="reset-email" className="block text-[12px] font-mono text-body uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                id="reset-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-[40px] bg-canvas text-ink border border-hairline rounded-sm px-3 text-sm placeholder-mute focus:outline-none focus:border-hairline-strong focus:ring-1 focus:ring-hairline-strong/30 transition-all font-sans"
                placeholder="you@example.com"
              />
            </div>

            <button
              type="submit"
              disabled={loading || sent}
              className="w-full h-[40px] bg-primary text-on-primary hover:opacity-90 transition-all rounded-full text-sm font-medium flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <svg className="animate-spin size-4 text-on-primary" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : (
                'Send Reset Link'
              )}
            </button>
          </form>
        </div>

        <div className="text-center text-sm text-body">
          Remember your password?{' '}
          <Link to="/login" className="text-ink hover:underline font-medium">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
export default ForgotPassword;
