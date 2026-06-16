import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { queryKeys } from '@/lib/query-keys';
import { getTagColor } from '@/lib/tag-colors';
import { tagsService } from '@/services/tags.service';

export function TagsPage() {
  const queryClient = useQueryClient();
  const [newTagName, setNewTagName] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: queryKeys.tags.list(),
    queryFn: () => tagsService.list(),
    select: (res) => res.data,
  });

  const tags = data ?? [];

  const createMutation = useMutation({
    mutationFn: () => tagsService.create(newTagName.trim()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.tags.all });
      setNewTagName('');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => tagsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.tags.all });
      setConfirmDeleteId(null);
    },
  });

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">Tags</h1>
        </div>

        <div className="flex items-center gap-3 mb-8">
          <Input
            placeholder="New tag name..."
            value={newTagName}
            onChange={(e) => setNewTagName(e.target.value)}
            className="max-w-xs"
          />
          <Button
            onClick={() => createMutation.mutate()}
            disabled={!newTagName.trim()}
            loading={createMutation.isPending}
          >
            Create Tag
          </Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <svg className="animate-spin size-8 text-primary" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          </div>
        ) : tags.length === 0 ? (
          <div className="text-center py-16">
            <svg className="size-16 text-hairline-strong mx-auto mb-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.63 5.84C17.27 5.33 16.67 5 16 5H5a2 2 0 00-2 2v10a2 2 0 002 2h11c.67 0 1.27-.33 1.63-.84L22 12l-4.37-6.16z" />
            </svg>
            <h3 className="text-lg font-semibold text-ink">No tags yet</h3>
            <p className="text-sm text-body mt-1">Create a tag above to organize your snippets</p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            {tags.map((tag) => (
              <Card key={tag.id} className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <Badge variant="tag" color={getTagColor(tag.name)}>{tag.name}</Badge>
                  <span className="text-xs text-mute">
                    {tag.snippetCount ?? 0} snippets
                  </span>
                  {confirmDeleteId === tag.id ? (
                    <div className="flex items-center gap-1 ml-2">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="text-[10px] text-body hover:text-ink cursor-pointer transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteMutation.mutate(tag.id)}
                        className="text-[10px] text-error hover:text-error/80 cursor-pointer transition-colors"
                      >
                        Confirm
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(tag.id)}
                      className="text-mute hover:text-error transition-colors cursor-pointer ml-1"
                    >
                      <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                      </svg>
                    </button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
