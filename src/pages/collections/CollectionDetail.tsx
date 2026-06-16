import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useBreadcrumbLabel } from '@/contexts/BreadcrumbContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { queryKeys } from '@/lib/query-keys';
import { getTagColor } from '@/lib/tag-colors';
import { collectionsService } from '@/services/collections.service';
import { snippetsService } from '@/services/snippets.service';
import type { Snippet } from '@/types';

export function CollectionDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { setLabel } = useBreadcrumbLabel();

  const { data: colData, isLoading: colLoading } = useQuery({
    queryKey: ['collections', 'detail', id!],
    queryFn: async () => {
      const all = await collectionsService.list();
      const found = all.data.find((c) => c.id === id);
      if (!found) throw new Error('Collection not found');
      return found;
    },
    enabled: !!id,
  });

  useEffect(() => {
    setLabel(colData?.name ?? null);
    return () => setLabel(null);
  }, [colData?.name, setLabel]);

  const { data: snippetsData, isLoading: snippetsLoading } = useQuery({
    queryKey: queryKeys.snippets.list({ collectionId: id }),
    queryFn: () => snippetsService.list({ collectionId: id, page: 1, limit: 50 }),
    select: (res) => res.data,
    enabled: !!id,
  });

  const isLoading = colLoading || snippetsLoading;
  const snippets: Snippet[] = snippetsData ?? [];
  const collection = colData;

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex justify-center py-20">
          <svg className="animate-spin size-8 text-primary" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        </div>
      </AppLayout>
    );
  }

  if (!collection) {
    return (
      <AppLayout>
        <div className="text-center py-20">
          <h2 className="text-lg font-semibold text-ink">Collection not found</h2>
          <Button variant="secondary" className="mt-4" onClick={() => navigate('/collections')}>
            Back to Collections
          </Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        <button
          type="button"
          onClick={() => navigate('/collections')}
          className="flex items-center gap-1.5 text-sm text-body hover:text-ink transition-colors mb-4 cursor-pointer"
        >
          <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
          </svg>
          Back to Collections
        </button>

        <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
          <div className="size-10 md:size-14 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <svg className="size-5 md:size-7 text-primary" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2 6a2 2 0 012-2h5l2 2h9a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-ink">{collection.name}</h1>
            {collection.description && (
              <p className="text-sm text-mute mt-1">{collection.description}</p>
            )}
            <span className="inline-flex items-center gap-1 text-[12px] font-mono text-primary mt-2">
              <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
              </svg>
              {collection.snippetCount ?? snippets.length} snippets
            </span>
          </div>
        </div>

        {snippets.length === 0 ? (
          <div className="text-center py-16">
            <svg className="size-16 text-hairline-strong mx-auto mb-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
            </svg>
            <h3 className="text-lg font-semibold text-ink">No snippets in this collection</h3>
            <p className="text-sm text-body mt-1">Add snippets to this collection to organize your code</p>
          </div>
        ) : (
          <div className="space-y-3">
            {snippets.map((snippet) => (
              <Card key={snippet.id} hover onClick={() => navigate(`/snippets/${snippet.id}`)} className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-ink truncate">{snippet.title}</h3>
                      <Badge variant="language">{snippet.language}</Badge>
                    </div>
                    {snippet.description && (
                      <p className="text-xs text-mute mt-1 line-clamp-1">{snippet.description}</p>
                    )}
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {snippet.tags.map((tag) => (
                        <Badge key={tag.id} variant="tag" color={getTagColor(tag.name)}>{tag.name}</Badge>
                      ))}
                    </div>
                  </div>
                  <span className="text-[10px] text-mute whitespace-nowrap ml-4">
                    {timeAgo(snippet.updatedAt)}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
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
