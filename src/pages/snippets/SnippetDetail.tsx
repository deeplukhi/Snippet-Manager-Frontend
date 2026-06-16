import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { Input, Textarea } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { SnippetEditor, supportedLanguages } from '@/components/editor/SnippetEditor';
import { MarkdownPreview } from '@/components/ui/MarkdownPreview';
import { ExportShareModal } from '@/components/ExportShareModal';
import { useBreadcrumbLabel } from '@/contexts/BreadcrumbContext';
import { queryKeys } from '@/lib/query-keys';
import { getTagColor } from '@/lib/tag-colors';
import { snippetsService } from '@/services/snippets.service';
import { tagsService } from '@/services/tags.service';
import { collectionsService } from '@/services/collections.service';

export function SnippetDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editCode, setEditCode] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editLanguage, setEditLanguage] = useState('');
  const [editTagIds, setEditTagIds] = useState<string[]>([]);
  const [editCollectionId, setEditCollectionId] = useState('');
  const [showShareModal, setShowShareModal] = useState(false);
  const [error, setError] = useState('');
  const [titleError, setTitleError] = useState('');
  const [codeError, setCodeError] = useState('');
  const [folderError, setFolderError] = useState('');

  const { data: snippet, isLoading } = useQuery({
    queryKey: queryKeys.snippets.detail(id!),
    queryFn: () => snippetsService.getById(id!),
    select: (res) => res.data,
    enabled: !!id,
  });

  const { setLabel } = useBreadcrumbLabel();
  useEffect(() => {
    setLabel(snippet?.title ?? null);
    return () => setLabel(null);
  }, [snippet?.title, setLabel]);

  const { data: tagsData } = useQuery({
    queryKey: queryKeys.tags.list(),
    queryFn: () => tagsService.list(),
    select: (res) => res.data,
  });

  const { data: collectionsData } = useQuery({
    queryKey: queryKeys.collections.list(),
    queryFn: () => collectionsService.list(),
    select: (res) => res.data,
  });

  const tags = tagsData ?? [];
  const collections = collectionsData ?? [];

  const deleteMutation = useMutation({
    mutationFn: () => snippetsService.delete(id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.snippets.all });
      navigate('/dashboard');
    },
  });

  const updateMutation = useMutation({
    mutationFn: () =>
      snippetsService.update(id!, {
        title: editTitle,
        code: editCode,
        language: editLanguage,
        description: editDescription || undefined,
        tagIds: editTagIds.length > 0 ? editTagIds : undefined,
        collectionIds: editCollectionId ? [editCollectionId] : undefined,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.snippets.detail(id!) });
      queryClient.invalidateQueries({ queryKey: queryKeys.snippets.all });
      setEditing(false);
    },
    onError: (err: Error) => setError(err.message),
  });

  const startEditing = () => {
    if (!snippet) return;
    setEditTitle(snippet.title);
    setEditCode(snippet.code);
    setEditDescription(snippet.description ?? '');
    setEditLanguage(snippet.language);
    setEditTagIds(snippet.tags.map((t) => t.id));
    setEditCollectionId(snippet.collections[0]?.id ?? '');
    setEditing(true);
  };

  const handleCopy = async () => {
    if (!snippet) return;
    await navigator.clipboard.writeText(snippet.code);
  };

  const [showPreview, setShowPreview] = useState(true);
  const [confirmDelete, setConfirmDelete] = useState(false);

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

  if (!snippet) {
    return (
      <AppLayout>
        <div className="text-center py-20">
          <h2 className="text-lg font-semibold text-ink">Snippet not found</h2>
          <Button variant="secondary" className="mt-4" onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </AppLayout>
    );
  }

  if (editing) {
    return (
      <AppLayout>
        <div className="max-w-3xl mx-auto space-y-6 pb-18 pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h1 className="text-2xl font-semibold tracking-tight text-ink">Edit Snippet</h1>
            <div className="flex items-center gap-2 sm:gap-3">
              <Button variant="secondary" onClick={() => setEditing(false)}>Cancel</Button>
              <Button onClick={() => {
                setError(''); setTitleError(''); setCodeError(''); setFolderError('');
                let valid = true;
                if (!editTitle.trim()) { setTitleError('Title is required.'); valid = false; }
                if (!editCode.trim()) { setCodeError('Code is required.'); valid = false; }
                if (!editCollectionId) { setFolderError('Please select a folder.'); valid = false; }
                if (!valid) return;
                updateMutation.mutate();
              }} loading={updateMutation.isPending}>
                Save Changes
              </Button>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-[12px] font-mono text-error bg-error-soft/10 border border-error/20 rounded-lg px-4 py-3">
              <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
              </svg>
              {error}
            </div>
          )}

          <SnippetEditor
            value={editCode}
            onChange={(val) => { setEditCode(val); setCodeError(''); }}
            language={editLanguage}
            error={codeError}
          />

          <Input
            label="Snippet Title *"
            placeholder="Enter a descriptive title"
            value={editTitle}
            error={titleError}
            onChange={(e) => { setEditTitle(e.target.value); setTitleError(''); }}
          />

          <div>
            <span className="text-[12px] font-mono text-body uppercase tracking-wider">Language</span>
            <div className="mt-2">
              <Select
                value={editLanguage}
                onChange={(val) => setEditLanguage(val)}
                options={supportedLanguages.map((lang) => ({ value: lang, label: lang }))}
              />
            </div>
          </div>

          <Textarea
            label="Description"
            placeholder="Brief description"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            rows={3}
          />

          <div>
            <span className="text-[12px] font-mono text-body uppercase tracking-wider">Tags</span>
            <div className="flex flex-wrap gap-2 mt-2">
              {tags.map((tag) => {
                const colors = getTagColor(tag.name);
                const selected = editTagIds.includes(tag.id);
                return (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() =>
                      setEditTagIds((prev) =>
                        prev.includes(tag.id) ? prev.filter((t) => t !== tag.id) : [...prev, tag.id],
                      )
                    }
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                      selected
                        ? `${colors.selected} text-white shadow-sm scale-105 border border-transparent`
                        : `${colors.bg} ${colors.text} ${colors.border} hover:scale-105`
                    }`}
                  >
                    {selected && (
                      <svg className="size-3" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    )}
                    {tag.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="text-[12px] font-mono text-body uppercase tracking-wider">Folder *</span>
            <div className="mt-2">
              <Select
                value={editCollectionId}
                onChange={(val) => { setEditCollectionId(val); setFolderError(''); }}
                placeholder="Select folder"
                error={!!folderError}
                options={collections.map(col => ({ value: col.id, label: col.name }))}
              />
            </div>
            {folderError && (
              <p className="flex items-center gap-1.5 mt-1.5 text-xs text-error">
                <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                {folderError}
              </p>
            )}
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-sm text-body hover:text-ink transition-colors mb-4 cursor-pointer"
        >
          <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
          </svg>
          Back
        </button>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-ink">{snippet.title}</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="language">{snippet.language}</Badge>
              <span className="text-xs text-mute">
                Updated {timeAgo(snippet.updatedAt)}
              </span>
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
              onClick={startEditing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-medium text-body bg-transparent border border-hairline hover:bg-canvas-soft-2 hover:text-ink transition-all duration-200 cursor-pointer"
            >
              <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
              </svg>
              Edit
            </button>
            <button
              type="button"
              onClick={() => setShowShareModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-medium text-body bg-transparent border border-hairline hover:bg-canvas-soft-2 hover:text-ink transition-all duration-200 cursor-pointer"
            >
              <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z" />
              </svg>
              Share
            </button>
            {confirmDelete ? (
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(false)}>Cancel</Button>
                <Button variant="danger" size="sm" onClick={() => deleteMutation.mutate()} loading={deleteMutation.isPending}>
                  Confirm Delete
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

        {snippet.language.toLowerCase() === 'markdown' && (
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
        {showPreview && snippet.language.toLowerCase() === 'markdown' ? (
          <div className="bg-canvas border border-hairline rounded-lg p-6">
            <MarkdownPreview content={snippet.code} />
          </div>
        ) : (
          <CodeBlock code={snippet.code} language={snippet.language} />
        )}

        {snippet.description && (
          <div className="mt-6">
            <h4 className="text-[12px] font-mono text-body uppercase tracking-wider mb-2">Description</h4>
            <p className="text-sm text-body">{snippet.description}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 mt-4">
          {snippet.tags.map((tag) => (
            <Badge key={tag.id} variant="tag" color={getTagColor(tag.name)}>{tag.name}</Badge>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 md:gap-6 text-xs text-mute border-t border-hairline pt-4 mt-6">
          <span>Created {formatDate(snippet.createdAt)}</span>
          <span>Last Modified {timeAgo(snippet.updatedAt)}</span>
          <span>Size {formatSize(snippet.code.length)}</span>
        </div>

        <ExportShareModal
          open={showShareModal}
          onClose={() => setShowShareModal(false)}
          snippetId={snippet.id}
        />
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
