import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea } from '@/components/ui/Input';
import { queryKeys } from '@/lib/query-keys';
import { collectionsService } from '@/services/collections.service';
import type { Collection } from '@/types';

export function CollectionList() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [showNew, setShowNew] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: queryKeys.collections.list(),
    queryFn: () => collectionsService.list(),
    select: (res) => res.data,
  });

  const collections = data ?? [];

  const createMutation = useMutation({
    mutationFn: () => collectionsService.create(newName, newDesc || undefined),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.collections.all });
      setShowNew(false);
      setNewName('');
      setNewDesc('');
    },
  });

  const totalSnippets = collections.reduce((sum: number, c: Collection) => sum + (c.snippetCount ?? 0), 0);

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-ink">Collections</h1>
            <p className="text-sm text-body mt-1">
              Organize your codebase into logical containers. Manage libraries, framework-specific logic, and reusable utilities.
            </p>
          </div>
          <Button onClick={() => setShowNew(true)} icon={
            <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
            </svg>
          }>
            New Collection
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-canvas border border-hairline rounded-lg p-5 animate-pulse">
                <div className="flex items-center gap-3 mb-4">
                  <div className="size-10 rounded-lg bg-canvas-soft-2" />
                  <div className="space-y-2 flex-1">
                    <div className="h-4 bg-canvas-soft-2 rounded w-3/4" />
                    <div className="h-3 bg-canvas-soft-2 rounded w-1/2" />
                  </div>
                </div>
                <div className="h-3 bg-canvas-soft-2 rounded w-1/4" />
              </div>
            ))}
          </div>
        ) : collections.length === 0 ? (
          <div className="text-center py-20">
            <svg className="size-16 text-hairline-strong mx-auto mb-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2 6a2 2 0 012-2h5l2 2h9a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
            </svg>
            <h3 className="text-lg font-semibold text-ink">No collections yet</h3>
            <p className="text-sm text-body mt-1 mb-4">Create your first collection to organize snippets</p>
            <Button onClick={() => setShowNew(true)}>Create Collection</Button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {collections.map((col) => (
                <Card
                  key={col.id}
                  hover
                  onClick={() => navigate(`/collections/${col.id}`)}
                  className="p-5"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <svg className="size-5 text-primary" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M2 6a2 2 0 012-2h5l2 2h9a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-ink truncate">{col.name}</h3>
                      {col.description && (
                        <p className="text-xs text-mute mt-0.5 line-clamp-2">{col.description}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-full font-mono">
                      <svg className="size-3" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
                      </svg>
                      {col.snippetCount ?? 0} snippets
                    </span>
                    <svg className="size-4 text-mute" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                    </svg>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
              <Card className="p-5 flex items-center gap-4">
                <svg className="size-8 text-primary" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
                </svg>
                <div>
                  <div className="text-2xl font-semibold tracking-tight text-ink">{totalSnippets}</div>
                  <div className="text-[12px] font-mono text-body uppercase tracking-wider">Total Snippets</div>
                </div>
              </Card>
              <Card className="p-5 flex items-center gap-4">
                <svg className="size-8 text-success" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z" />
                </svg>
                <div>
                  <div className="text-2xl font-semibold tracking-tight text-ink">{collections.filter(c => (c.snippetCount ?? 0) > 0).length}</div>
                  <div className="text-[12px] font-mono text-body uppercase tracking-wider">Non-empty Collections</div>
                </div>
              </Card>
              <Card className="p-5 flex items-center gap-4">
                <svg className="size-8 text-warning" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.35 10.04A7.49 7.49 0 0012 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 000 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
                </svg>
                <div>
                  <div className="text-2xl font-semibold tracking-tight text-ink">{collections.length}</div>
                  <div className="text-[12px] font-mono text-body uppercase tracking-wider">Total Collections</div>
                </div>
              </Card>
            </div>
          </>
        )}
      </div>

      <Modal open={showNew} onClose={() => setShowNew(false)} title="New Collection">
        <div className="space-y-4">
          <Input
            label="Name"
            placeholder="Collection name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <Textarea
            label="Description (optional)"
            placeholder="Brief description"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            rows={3}
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowNew(false)}>Cancel</Button>
            <Button
              onClick={() => createMutation.mutate()}
              loading={createMutation.isPending}
              disabled={!newName.trim()}
            >
              Create
            </Button>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
