import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { MarkdownPreview } from '@/components/ui/MarkdownPreview';
import { Button } from '@/components/ui/Button';
import { ExportShareModal } from '@/components/ExportShareModal';
import { queryKeys } from '@/lib/query-keys';
import { getTagColor } from '@/lib/tag-colors';
import { snippetsService } from '@/services/snippets.service';
import type { Snippet } from '@/types';

export function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const [selectedSnippet, setSelectedSnippet] = useState<Snippet | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const hasRestoredScroll = useRef(false);

  const { data, isLoading } = useQuery({
    queryKey: queryKeys.snippets.list({ page: 1, limit: 20 }),
    queryFn: () => snippetsService.list({ page: 1, limit: 20 }),
    select: (res) => res.data,
  });

  const snippets = data ?? [];

  useEffect(() => {
    if (snippets.length > 0 && !hasRestoredScroll.current) {
      const saved = sessionStorage.getItem('dashboard-scroll-restore');
      if (saved !== null) {
        sessionStorage.removeItem('dashboard-scroll-restore');
        hasRestoredScroll.current = true;
        requestAnimationFrame(() => {
          const mainEl = document.querySelector('main');
          if (mainEl) mainEl.scrollTop = parseInt(saved, 10);
        });
      }
    }
  }, [snippets]);

  const handleSnippetClick = (snippet: Snippet) => {
    const isMobile = !window.matchMedia('(min-width: 768px)').matches;
    if (isMobile) {
      const mainEl = document.querySelector('main');
      if (mainEl) sessionStorage.setItem('dashboard-scroll-restore', String(mainEl.scrollTop));
      navigate(`/snippets/${snippet.id}`);
    } else {
      if (selectedSnippet?.id === snippet.id) {
        setSelectedSnippet(null);
      } else {
        setSelectedSnippet(snippet);
        setShowPreview(true);
      }
    }
  };

  const deleteMutation = useMutation({
    mutationFn: () => snippetsService.delete(selectedSnippet!.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.snippets.all });
      setSelectedSnippet(null);
      setConfirmDelete(false);
    },
  });

  const handleCopy = async () => {
    if (!selectedSnippet) return;
    await navigator.clipboard.writeText(selectedSnippet.code);
  };

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center h-full gap-4">
          <div className="flex items-center justify-center">
            <svg className="animate-spin size-6 text-mute" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          </div>
          <div className="space-y-3 w-full max-w-md">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-canvas border border-hairline rounded-lg p-4 animate-pulse">
                <div className="h-4 bg-hairline rounded w-3/4 mb-3" />
                <div className="h-3 bg-hairline rounded w-1/2 mb-2" />
                <div className="h-3 bg-hairline rounded w-1/4" />
              </div>
            ))}
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="flex flex-col md:flex-row gap-4 md:gap-6 h-full overflow-hidden">
        <div className="w-full md:w-[360px] lg:w-[400px] shrink-0 space-y-2 overflow-y-auto max-h-full pr-0 md:pr-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold tracking-tight text-ink">All Snippets</h2>
            <button
              type="button"
              onClick={() => navigate('/search')}
              className="size-8 flex items-center justify-center rounded-md text-body hover:text-ink hover:bg-canvas-soft-2 transition-all duration-200 cursor-pointer"
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z" />
              </svg>
            </button>
          </div>

          {snippets.map((snippet) => (
            <Card
              key={snippet.id}
              hover
              onClick={() => handleSnippetClick(snippet)}
              className={selectedSnippet?.id === snippet.id ? 'border-hairline-strong ring-1 ring-hairline-strong shadow-md' : ''}
            >
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-ink truncate">{snippet.title}</h3>
                    <p className="text-[12px] text-body mt-0.5 font-mono">{snippet.language}</p>
                  </div>
                  <span className="text-[10px] text-mute whitespace-nowrap shrink-0 ml-2">
                    {timeAgo(snippet.updatedAt)}
                  </span>
                </div>
                {snippet.description && (
                  <p className="text-xs text-body line-clamp-2 mb-3">{snippet.description}</p>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {snippet.tags.map((tag) => (
                    <Badge key={tag.id} variant="tag" color={getTagColor(tag.name)}>
                      {tag.name}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex-1 flex flex-col min-w-0 md:h-full overflow-y-auto relative">
          {selectedSnippet ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-ink">{selectedSnippet.title}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="language">{selectedSnippet.language}</Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-medium text-body bg-transparent border border-hairline hover:bg-canvas-soft-2 hover:text-ink transition-all duration-200 cursor-pointer"
                  >
                    <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" />
                    </svg>
                    Copy
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(`/snippets/${selectedSnippet.id}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-medium text-body bg-transparent border border-hairline hover:bg-canvas-soft-2 hover:text-ink transition-all duration-200 cursor-pointer"
                  >
                    <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                    </svg>
                    Edit
                  </button>
                  {confirmDelete ? (
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(false)}>Cancel</Button>
                      <Button variant="danger" size="sm" onClick={() => deleteMutation.mutate()} loading={deleteMutation.isPending}>
                        Confirm
                      </Button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-medium text-error bg-transparent border border-error/20 hover:bg-error-soft/10 transition-all duration-200 cursor-pointer"
                    >
                      <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                      </svg>
                      Delete
                    </button>
                  )}
                </div>
              </div>

              {selectedSnippet.language.toLowerCase() === 'markdown' && (
                <div className="flex items-center gap-2 mb-3">
                  <button
                    type="button"
                    onClick={() => setShowPreview(false)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-sm transition-colors cursor-pointer ${
                      !showPreview ? 'bg-primary text-on-primary' : 'text-body hover:text-ink bg-canvas border border-hairline'
                    }`}
                  >
                    Raw
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPreview(true)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-sm transition-colors cursor-pointer ${
                      showPreview ? 'bg-primary text-on-primary' : 'text-body hover:text-ink bg-canvas border border-hairline'
                    }`}
                  >
                    Preview
                  </button>
                </div>
              )}
              {showPreview && selectedSnippet.language.toLowerCase() === 'markdown' ? (
                <div className="bg-canvas border border-hairline rounded-lg p-6">
                  <MarkdownPreview content={selectedSnippet.code} />
                </div>
              ) : (
                <CodeBlock code={selectedSnippet.code} language={selectedSnippet.language} />
              )}

              {selectedSnippet.description && (
                <div>
                  <h4 className="text-[12px] font-mono font-medium text-body uppercase tracking-wider mb-2">Description</h4>
                  <p className="text-sm text-body">{selectedSnippet.description}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2">
                {selectedSnippet.tags.map((tag) => (
                  <Badge key={tag.id} variant="tag" color={getTagColor(tag.name)}>
                    {tag.name}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center gap-6 text-xs text-mute border-t border-hairline pt-4">
                <span>Created {formatDate(selectedSnippet.createdAt)}</span>
                <span>Last Modified {timeAgo(selectedSnippet.updatedAt)}</span>
                <span>Size {formatSize(selectedSnippet.code.length)}</span>
              </div>

              <button
                type="button"
                onClick={() => setShowShareModal(true)}
                className="inline-flex items-center gap-2 text-xs font-medium text-body hover:text-ink transition-colors cursor-pointer"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z" />
                </svg>
                Share
              </button>
            </div>
          ) : (
            <div className="md:sticky md:top-1/2 md:-translate-y-1/2 flex flex-col items-center text-center py-16 md:py-0">
              <div className="size-16 rounded-2xl bg-canvas border border-hairline flex items-center justify-center mb-5 shadow-sm">
                <svg className="size-8 text-mute" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-ink tracking-tight">No snippet selected</h3>
              <p className="text-sm text-body mt-1.5 max-w-xs">Pick a snippet from the list or create a new one to get started</p>
              <div className="mt-5">
              <button
                type="button"
                onClick={() => navigate('/snippets/new')}
                className="inline-flex items-center gap-1.5 px-4 h-9 bg-primary text-on-primary rounded-lg text-sm font-medium hover:opacity-90 active:scale-[0.97] transition-all duration-200 cursor-pointer shadow-sm"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                </svg>
                <span>New Snippet</span>
              </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {selectedSnippet && (
        <ExportShareModal
          open={showShareModal}
          onClose={() => setShowShareModal(false)}
          snippetId={selectedSnippet.id}
        />
      )}
    </AppLayout>
  );
}

function timeAgo(dateStr: string): string {
  const now = Date.now();
  const date = new Date(dateStr).getTime();
  const diff = now - date;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}
