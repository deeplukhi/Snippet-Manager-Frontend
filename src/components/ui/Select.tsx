import React, { useState, useRef, useEffect } from 'react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  error?: boolean;
  variant?: 'default' | 'pill';
}

export function Select({ value, onChange, options, placeholder = 'Select...', className = '', error = false, variant = 'default' }: SelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = options.find(o => o.value === value);

  return (
    <div className={`relative ${className}`} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`flex items-center justify-between w-full text-left transition-colors cursor-pointer focus:outline-none focus:ring-1 ${
          variant === 'pill'
            ? 'px-3 py-1.5 bg-canvas border border-hairline rounded-full text-xs font-medium text-body hover:bg-canvas-soft-2 focus:border-hairline-strong'
            : `px-3 py-2 bg-canvas border rounded-sm text-sm text-ink hover:bg-canvas-soft-2 h-[40px] ${
                error ? 'border-error focus:border-error focus:ring-error/30' : 'border-hairline focus:border-hairline-strong focus:ring-hairline-strong/30'
              }`
        }`}
      >
        <span className={!selectedOption ? 'text-mute' : 'truncate mr-2'}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <svg className="size-3.5 text-mute shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" />
        </svg>
      </button>

      {open && (
        <div className="absolute top-full mt-1 left-0 right-0 z-50 bg-canvas border border-hairline rounded-lg shadow-level-5 py-1 max-h-60 overflow-y-auto">
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`w-full text-left px-3 py-2 text-sm transition-colors cursor-pointer flex items-center justify-between ${
                opt.value === value ? 'bg-primary/5 text-primary' : 'text-body hover:bg-canvas-soft-2 hover:text-ink'
              }`}
            >
              <span className="truncate">{opt.label}</span>
              {opt.value === value && (
                <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
