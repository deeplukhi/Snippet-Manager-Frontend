import { Link, useLocation } from 'react-router-dom';
import { useBreadcrumbLabel } from '@/contexts/BreadcrumbContext';

const labelMap: Record<string, string> = {
  'dashboard': 'Dashboard',
  'search': 'Search',
  'snippets': 'Snippets',
  'new': 'New',
  'tags': 'Tags',
  'collections': 'Collections',
  'profile': 'Profile',
  'settings': 'Settings',
  'about': 'About',
  'privacy': 'Privacy',
  'terms': 'Terms',
  'legal': 'Legal',
  'integrations': 'Integrations',
  'docs': 'Documentation',
  'api-reference': 'API Reference',
  'blog': 'Blog',
  'community': 'Community',
};

export function Breadcrumbs() {
  const { pathname } = useLocation();
  const { label: contextLabel } = useBreadcrumbLabel();
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) return null;

  const crumbs = segments.map((segment, i) => {
    const href = '/' + segments.slice(0, i + 1).join('/');
    const parent = segments[i - 1];
    const isIdSegment = parent && (parent === 'snippets' || parent === 'collections') && !labelMap[segment];
    const label = isIdSegment ? (contextLabel || 'Detail') : (labelMap[segment] || segment);
    const isLast = i === segments.length - 1;

    return { href, label, isLast };
  });

  return (
    <nav className="flex items-center gap-1.5 text-sm min-w-0 overflow-hidden" aria-label="Breadcrumb">
      <Link to="/dashboard" className="text-body hover:text-ink transition-colors shrink-0">
        <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
      </Link>
      {crumbs.map((crumb) => (
        <span key={crumb.href} className="flex items-center gap-1.5 min-w-0">
          <svg className="size-3 shrink-0 text-mute" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
          </svg>
          {crumb.isLast ? (
            <span className="text-ink font-medium truncate">{crumb.label}</span>
          ) : (
            <Link to={crumb.href} className="text-body hover:text-ink transition-colors truncate">
              {crumb.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
