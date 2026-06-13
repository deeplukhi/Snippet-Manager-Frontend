interface BadgeProps {
  children: string;
  variant?: 'default' | 'language' | 'tag';
  onRemove?: () => void;
}

const variantStyles = {
  default: 'bg-[#1c1c28] text-[#94949e]',
  language: 'bg-[#15151e] text-[#818cf8] border border-[#2a2a3a]',
  tag: 'bg-[#15151e] text-[#34d399] border border-[#34d399]/20',
};

export function Badge({ children, variant = 'default', onRemove }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${variantStyles[variant]}`}
    >
      {variant === 'tag' && <span className="text-[#34d399]">#</span>}
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="ml-0.5 size-3.5 flex items-center justify-center rounded-full hover:bg-[#2a2a3a] transition-colors cursor-pointer"
        >
          <svg className="size-2.5" viewBox="0 0 16 16" fill="currentColor">
            <path d="M4.646 4.646a.5.5 0 01.708 0L8 7.293l2.646-2.647a.5.5 0 01.708.708L8.707 8l2.647 2.646a.5.5 0 01-.708.708L8 8.707l-2.646 2.647a.5.5 0 01-.708-.708L7.293 8 4.646 5.354a.5.5 0 010-.708z" />
          </svg>
        </button>
      )}
    </span>
  );
}
