import { Link, NavLink } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', icon: 'description', label: 'All Snippets' },
  { to: '/search', icon: 'search', label: 'Search' },
  { to: '/collections', icon: 'folder', label: 'Folders' },
  { to: '/tags', icon: 'label', label: 'Tags' },
];

const bottomItems = [
  { to: '/settings', icon: 'settings', label: 'Settings' },
];

function Icon({ name, className = '' }: { name: string; className?: string }) {
  const icons: Record<string, string> = {
    description: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM6 20V4h7v5h5v11H6z',
    search: 'M11 19a8 8 0 100-16 8 8 0 000 16zm0-2a6 6 0 110-12 6 6 0 010 12zm5.5-2.5l4.5 4.5-1.5 1.5-4.5-4.5 1.5-1.5z',
    folder: 'M2 6a2 2 0 012-2h5l2 2h9a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V6z',
    label: 'M17.63 5.84C17.27 5.33 16.67 5 16 5H5a2 2 0 00-2 2v10a2 2 0 002 2h11c.67 0 1.27-.33 1.63-.84L22 12l-4.37-6.16z',
    settings: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.488.488 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1115.6 12 3.611 3.611 0 0112 15.6z',
    rocket_launch: 'M9 19c-4.3 1.4-4.3-2.5-6-3 1.5 1.5 2 3.5 2 5 2.3-.3 3.5-1.5 4-2zM3 11c6 2.4 9.3 5.2 11 9.8.8-1.4 1.9-2.5 3.4-3.1-2.7-3.5-5.7-6.2-9.4-8.1-1.7 1.5-3 3.1-5 1.4zm15-7c-3.2 0-5.9 1.5-7.8 3.5 2.6 1.3 5.1 3.1 7.2 5.2C18.6 11.8 21 7 21 3c-1.8 0-3.5.5-5 1z',
  };

  return (
    <svg className={`size-[18px] ${className}`} viewBox="0 0 24 24" fill="currentColor">
      <path d={icons[name] || icons.description} />
    </svg>
  );
}

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={onClose} />
      )}
      <aside
        className={
          'fixed md:static inset-y-0 left-0 z-50 w-[240px] h-[100dvh] bg-canvas border-r border-hairline flex flex-col shrink-0 transition-transform duration-300 ' +
          (open ? 'translate-x-0' : '-translate-x-full md:translate-x-0')
        }
      >
        <Link to="/" onClick={onClose} className="block px-5 py-5 border-b border-hairline">
          <div className="flex items-center gap-3">
          <div className="size-8 rounded-md bg-primary flex items-center justify-center">
            <svg className="size-[18px] text-on-primary" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-semibold text-ink leading-tight">SnippetVault</h1>
          </div>
        </div>
      </Link>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/dashboard'}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-sm text-sm font-medium transition-all duration-200 relative ${
                isActive
                  ? 'bg-canvas-soft-2 text-ink before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:h-4 before:w-[2px] before:bg-primary before:rounded-r-full'
                  : 'text-body hover:text-ink hover:bg-canvas-soft-2'
              }`
            }
          >
            <Icon name={item.icon} className="shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="px-3 py-3 border-t border-hairline space-y-0.5">
        {bottomItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-sm text-sm font-medium transition-all duration-200 relative ${
                isActive
                  ? 'bg-canvas-soft-2 text-ink before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:h-4 before:w-[2px] before:bg-primary before:rounded-r-full'
                  : 'text-body hover:text-ink hover:bg-canvas-soft-2'
              }`
            }
          >
            <Icon name={item.icon} className="shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
    </aside>
    </>
  );
}

export { Icon };
