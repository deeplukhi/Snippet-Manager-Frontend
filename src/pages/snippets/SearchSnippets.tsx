import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { ExportShareModal } from '@/components/ExportShareModal';
import { queryKeys } from '@/lib/query-keys';
import { getTagColor } from '@/lib/tag-colors';
import { snippetsService } from '@/services/snippets.service';
import { tagsService } from '@/services/tags.service';

const languageOptions = ['All', 'JavaScript', 'Python', 'Rust', 'TypeScript', 'Go', 'SQL'];
const dateOptions = [
  { label: 'All time', value: '' },
  { label: 'Last 7 days', value: daysAgo(7) },
  { label: 'Last 30 days', value: daysAgo(30) },
  { label: 'Past year', value: daysAgo(365) },
];

function daysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

export function SearchSnippets() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedLang, setSelectedLang] = useState('All');
  const [selectedTagId, setSelectedTagId] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [exactMatch, setExactMatch] = useState(false);
  const [page, setPage] = useState(1);
  const [showShareId, setShowShareId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const { data: tagsData } = useQuery({
    queryKey: queryKeys.tags.list(),
    queryFn: () => tagsService.list(),
    select: (res) => res.data,
  });

  const tagOptions = tagsData ?? [];

  const { data, isLoading } = useQuery({
    queryKey: queryKeys.snippets.search({
      q: query || undefined,
      language: selectedLang !== 'All' ? selectedLang : undefined,
      tagId: selectedTagId || undefined,
      dateFrom: selectedDate || undefined,
      exactMatch: exactMatch || undefined,
      page,
    }),
    queryFn: () =>
      snippetsService.search({
        q: query || 'snippet',
        tagId: selectedTagId || undefined,
        dateFrom: selectedDate || undefined,
        exactMatch: exactMatch || undefined,
        page,
        limit: 10,
      }),
    select: (res) => ({ items: res.data, total: res.meta?.total ?? 0 }),
  });

  const snippets = data?.items ?? [];
  const totalResults = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(totalResults / 10));

  const handleCopy = async (code: string) => {
    await navigator.clipboard.writeText(code);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto">
        <div className="relative mb-6">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-mute" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
          <input
            type="text"
            placeholder="Search 2,500+ snippets..."
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            className="w-full bg-canvas border border-hairline rounded-lg pl-12 pr-16 h-12 text-sm text-ink placeholder-mute focus:outline-none focus:border-hairline-strong focus:ring-1 focus:ring-hairline-strong/40 shadow-level-1"
          />
          <kbd className="absolute right-4 top-1/2 -translate-y-1/2 px-2 py-0.5 text-[11px] font-mono text-mute bg-canvas-soft rounded border border-hairline">
            Ctrl+K
          </kbd>
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-3">
          <div className="relative">
            <select
              value={selectedLang}
              onChange={(e) => { setSelectedLang(e.target.value); setPage(1); }}
              className="appearance-none bg-canvas text-body text-xs font-medium px-3 py-1.5 pr-8 rounded-full border border-hairline cursor-pointer focus:outline-none focus:border-hairline-strong hover:bg-canvas-soft-2 transition-colors"
            >
              {languageOptions.map((opt) => (
                <option key={opt} value={opt}>Language: {opt}</option>
              ))}
            </select>
            <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 size-3.5 text-mute pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" />
            </svg>
          </div>

          <div className="relative">
            <select
              value={selectedTagId}
              onChange={(e) => { setSelectedTagId(e.target.value); setPage(1); }}
              className="appearance-none bg-canvas text-body text-xs font-medium px-3 py-1.5 pr-8 rounded-full border border-hairline cursor-pointer focus:outline-none focus:border-hairline-strong hover:bg-canvas-soft-2 transition-colors"
            >
              <option value="">Tags: All</option>
              {tagOptions.map((tag) => (
                <option key={tag.id} value={tag.id}>Tags: {tag.name}</option>
              ))}
            </select>
            <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 size-3.5 text-mute pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" />
            </svg>
          </div>

          <button
            type="button"
            onClick={() => {
              const idx = dateOptions.findIndex((o) => o.value === selectedDate);
              const next = dateOptions[(idx + 1) % dateOptions.length];
              setSelectedDate(next.value);
              setPage(1);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-canvas text-body border border-hairline hover:bg-canvas-soft-2 transition-colors cursor-pointer"
          >
            <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM9 10H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z" />
            </svg>
            {dateOptions.find((o) => o.value === selectedDate)?.label ?? 'All time'}
          </button>

          <span className="mx-1 text-hairline-strong">|</span>

          <label className="flex items-center gap-2 text-xs text-body cursor-pointer">
            <input
              type="checkbox"
              checked={exactMatch}
              onChange={(e) => { setExactMatch(e.target.checked); setPage(1); }}
              className="rounded border-hairline bg-canvas text-primary focus:ring-primary/40"
            />
            Exact match
          </label>

          <button
            type="button"
            onClick={() => { setQuery(''); setSelectedLang('All'); setSelectedTagId(''); setSelectedDate(''); setExactMatch(false); setPage(1); }}
            className="text-xs text-primary hover:text-primary transition-colors cursor-pointer ml-2"
          >
            Clear all
          </button>
        </div>

        {query && (
          <p className="text-sm text-mute mb-4">
            Results for "<span className="text-ink font-medium">{query}</span>"
            {totalResults > 0 && (
              <span> — Showing 1-{Math.min(snippets.length, 10)} of {totalResults.toLocaleString()} snippets</span>
            )}
          </p>
        )}

        <div className="space-y-4 mb-8">
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="bg-canvas border border-hairline rounded-lg p-5 animate-pulse space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded bg-canvas-soft-2" />
                    <div className="h-4 bg-canvas-soft-2 rounded w-1/3" />
                  </div>
                  <div className="h-20 bg-canvas-soft rounded" />
                  <div className="flex gap-2">
                    <div className="h-4 bg-canvas-soft-2 rounded-full w-12" />
                    <div className="h-4 bg-canvas-soft-2 rounded-full w-16" />
                  </div>
                </div>
              ))}
            </div>
          ) : snippets.length === 0 ? (
            <div className="text-center py-20">
              <svg className="size-16 text-hairline-strong mx-auto mb-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
              </svg>
              <h3 className="text-lg font-semibold text-ink">No snippets found</h3>
              <p className="text-sm text-body mt-1 max-w-md mx-auto">
                We couldn't find anything matching your search. Try a broader search, check your spelling, or filter by a different language.
              </p>
              <div className="flex gap-3 mt-4 justify-center">
                <Button variant="secondary" size="sm" onClick={() => { setQuery(''); setSelectedLang('All'); setSelectedTagId(''); setSelectedDate(''); setExactMatch(false); setPage(1); }}>Clear all filters</Button>
                <Button variant="primary" size="sm" onClick={() => { setSelectedLang('All'); setPage(1); }}>Browse by Language</Button>
              </div>
            </div>
          ) : (
            snippets.map((snippet) => (
              <Card key={snippet.id} hover className="p-5" onClick={() => navigate(`/snippets/${snippet.id}`)}>
                <div className="flex items-start gap-4">
                  <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="size-5 text-primary" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <h3 className="text-sm font-semibold text-ink truncate">{snippet.title}</h3>
                        <Badge variant="language">{snippet.language}</Badge>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); toggleFavorite(snippet.id); }}
                          className={`size-7 flex items-center justify-center rounded transition-colors cursor-pointer ${
                            favorites.has(snippet.id) ? 'text-warning' : 'text-body hover:bg-canvas-soft-2 hover:text-ink'
                          }`}
                        >
                          <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); setShowShareId(snippet.id); }}
                          className="size-7 flex items-center justify-center rounded text-body hover:bg-canvas-soft-2 hover:text-ink transition-colors cursor-pointer"
                        >
                          <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <span className="text-[11px] text-mute">Updated {timeAgo(snippet.updatedAt)}</span>
                    <div className="mt-3">
                      <CodeBlock code={snippet.code} language={snippet.language} maxLines={4} showLineNumbers={false} />
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {snippet.tags.map((tag) => (
                          <Badge key={tag.id} variant="tag" color={getTagColor(tag.name)}>{tag.name}</Badge>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); handleCopy(snippet.code); }}
                        className="text-xs text-body hover:text-ink flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" />
                        </svg>
                        Copy
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>

        {snippets.length > 0 && (
          <div className="flex items-center justify-between pb-8 border-t border-hairline pt-4">
            <span className="text-xs text-mute">
              Showing 1 to {Math.min(snippets.length, 10)} of {totalResults.toLocaleString()} snippets
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="size-8 flex items-center justify-center rounded-lg text-body hover:bg-canvas-soft-2 hover:text-ink disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                </svg>
              </button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className={`size-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    p === page ? 'bg-primary text-on-primary' : 'text-body hover:bg-canvas-soft-2 hover:text-ink'
                  }`}
                >
                  {p}
                </button>
              ))}
              {totalPages > 5 && <span className="px-1 text-mute">...</span>}
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="size-8 flex items-center justify-center rounded-lg text-body hover:bg-canvas-soft-2 hover:text-ink disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>

      {showShareId && (
        <ExportShareModal
          open={!!showShareId}
          onClose={() => setShowShareId(null)}
          snippetId={showShareId}
        />
      )}
    </AppLayout>
  );
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}
