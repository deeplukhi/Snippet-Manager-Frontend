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
    'bg-primary text-on-primary hover:opacity-90 active:scale-[0.98] border border-transparent',
  secondary:
    'bg-canvas text-ink border border-hairline hover:bg-canvas-soft-2 active:bg-hairline',
  ghost:
    'bg-transparent text-body hover:text-ink hover:bg-canvas-soft-2 border border-transparent',
  danger:
    'bg-error-soft/30 text-error border border-error/20 hover:bg-error-soft/50 active:bg-error-soft',
};

const sizeStyles: Record<Size, string> = {
  sm: 'px-3 h-8 text-sm rounded-sm font-medium',
  md: 'px-4 h-10 text-sm rounded-full font-medium',
  lg: 'px-6 h-12 text-base rounded-full font-medium',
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
      className={`inline-flex items-center justify-center gap-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-hairline-strong disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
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
