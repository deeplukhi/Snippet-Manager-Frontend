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
  'w-full bg-[#15151e] border border-[#2a2a3a] rounded-xl px-3 py-2.5 text-sm text-[#ededf2] placeholder-[#666673] transition-all duration-200 focus:outline-none focus:border-[#818cf8] focus:ring-1 focus:ring-[#818cf8]/30';

export function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-xs font-semibold text-[#94949e] uppercase tracking-wider">{label}</label>}
      <input className={`${baseClass} ${error ? 'border-[#f87171] focus:border-[#f87171] focus:ring-[#f87171]/30' : ''} ${className}`} {...props} />
      {error && <span className="text-xs text-[#f87171]">{error}</span>}
    </div>
  );
}

export function Textarea({ label, error, className = '', ...props }: TextareaProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-xs font-semibold text-[#94949e] uppercase tracking-wider">{label}</label>}
      <textarea
        className={`${baseClass} resize-y min-h-[80px] ${error ? 'border-[#f87171] focus:border-[#f87171] focus:ring-[#f87171]/30' : ''} ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-[#f87171]">{error}</span>}
    </div>
  );
}
