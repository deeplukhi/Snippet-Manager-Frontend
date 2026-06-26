import type { ReactNode } from 'react';
import { useEffect } from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[var(--color-canvas)] border border-[var(--color-hairline)] rounded-xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto animate-[scale-in_0.15s_ease-out]">
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-hairline)]">
            <h2 className="text-base font-semibold text-[var(--color-ink)] tracking-tight">{title}</h2>
            <button
              type="button"
              onClick={onClose}
              className="size-8 flex items-center justify-center rounded-lg hover:bg-[var(--color-canvas-soft-2)] transition-colors cursor-pointer text-[var(--color-mute)] hover:text-[var(--color-ink)]"
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
