import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const baseClass =
  'w-full bg-[var(--color-canvas)] border border-[var(--color-hairline)] rounded-lg px-3 py-2 text-sm text-[var(--color-ink)] placeholder-[var(--color-mute)] transition-all duration-200 focus:outline-none focus:border-[var(--color-hairline-strong)] focus:ring-1 focus:ring-[var(--color-hairline-strong)]/30';

export function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-[12px] font-mono text-[var(--color-body)] uppercase tracking-wider">{label}</label>}
      <input className={`${baseClass} h-10 ${error ? 'border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-[var(--color-error)]/30' : ''} ${className}`} {...props} />
      {error && <span className="text-xs text-[var(--color-error)]">{error}</span>}
    </div>
  );
}

export function Textarea({ label, error, className = '', ...props }: TextareaProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-[12px] font-mono text-[var(--color-body)] uppercase tracking-wider">{label}</label>}
      <textarea
        className={`${baseClass} resize-y min-h-[80px] ${error ? 'border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-[var(--color-error)]/30' : ''} ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-[var(--color-error)]">{error}</span>}
    </div>
  );
}
