import type { ButtonHTMLAttributes, ReactElement } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  icon?: ReactElement;
}

const variantStyles: Record<Variant, string> = {
  primary:
    'bg-[#818cf8] text-[#0c0c12] hover:bg-[#939eff] active:bg-[#7370e0] border border-transparent font-semibold',
  secondary:
    'bg-transparent text-[#ededf2] border border-[#2a2a3a] hover:bg-[#1c1c28] active:bg-[#222233]',
  ghost:
    'bg-transparent text-[#94949e] hover:text-[#ededf2] hover:bg-[#1c1c28] border border-transparent',
  danger:
    'bg-[#f87171]/10 text-[#f87171] border border-[#f87171]/20 hover:bg-[#f87171]/20 active:bg-[#f87171]/30',
};

const sizeStyles: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-lg',
  md: 'px-4 py-2 text-sm rounded-xl',
  lg: 'px-6 py-3 text-base rounded-xl',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading,
  icon,
  className = '',
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#818cf8]/40 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin size-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ) : icon ? (
        <span className="size-4">{icon}</span>
      ) : null}
      {children}
    </button>
  );
}
