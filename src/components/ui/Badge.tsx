interface BadgeProps {
  children: string;
  variant?: 'default' | 'language' | 'tag';
  color?: { bg: string; text: string; border: string };
  onRemove?: () => void;
}

const variantStyles = {
  default: 'bg-canvas-soft-2 text-body',
  language: 'bg-canvas text-primary border border-hairline',
  tag: 'bg-canvas-soft text-body border border-hairline',
};

export function Badge({ children, variant = 'default', color, onRemove }: BadgeProps) {
  const tagColor = color
    ? `${color.bg} ${color.text} ${color.border}`
    : variantStyles[variant];

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${tagColor}`}
    >
      {variant === 'tag' && <span className={color ? `${color.text} opacity-60` : 'text-mute'}>#</span>}
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="ml-0.5 size-3.5 flex items-center justify-center rounded-full hover:bg-canvas-soft transition-colors cursor-pointer text-mute hover:text-ink"
        >
          <svg className="size-2.5" viewBox="0 0 16 16" fill="currentColor">
            <path d="M4.646 4.646a.5.5 0 01.708 0L8 7.293l2.646-2.647a.5.5 0 01.708.708L8.707 8l2.647 2.646a.5.5 0 01-.708.708L8 8.707l-2.646 2.647a.5.5 0 01-.708-.708L7.293 8 4.646 5.354a.5.5 0 010-.708z" />
          </svg>
        </button>
      )}
    </span>
  );
}
