import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input, Textarea } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { queryKeys } from '@/lib/query-keys';
import { getTagColor } from '@/lib/tag-colors';
import { snippetsService } from '@/services/snippets.service';
import { tagsService } from '@/services/tags.service';
import { collectionsService } from '@/services/collections.service';

const languages = ['TypeScript', 'Python', 'Go', 'Rust', 'JavaScript', 'HTML/CSS', 'SQL'];

export function NewSnippet() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('TypeScript');
  const [description, setDescription] = useState('');
  const [showLangPicker, setShowLangPicker] = useState(false);
  const [error, setError] = useState('');
  const [titleError, setTitleError] = useState('');
  const [codeError, setCodeError] = useState('');
  const [folderError, setFolderError] = useState('');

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

  const [selectedTagIds, setSelectedTagIds] = useState<string[]>([]);
  const [selectedCollectionId, setSelectedCollectionId] = useState<string>('');

  const createMutation = useMutation({
    mutationFn: () =>
      snippetsService.create({
        title,
        code,
        language,
        description: description || undefined,
        tagIds: selectedTagIds.length > 0 ? selectedTagIds : undefined,
        collectionIds: selectedCollectionId ? [selectedCollectionId] : undefined,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.snippets.all });
      navigate('/dashboard');
    },
    onError: (err: Error) => setError(err.message),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setTitleError('');
    setCodeError('');
    setFolderError('');
    let valid = true;
    if (!title.trim()) { setTitleError('Title is required.'); valid = false; }
    if (!code.trim()) { setCodeError('Code is required.'); valid = false; }
    if (!selectedCollectionId) { setFolderError('Please select a folder to save this snippet.'); valid = false; }
    if (!valid) return;
    createMutation.mutate();
  };

  const toggleTag = (tagId: string) => {
    setError('');
    setSelectedTagIds((prev) =>
      prev.includes(tagId) ? prev.filter((id) => id !== tagId) : [...prev, tagId],
    );
  };

  return (
    <AppLayout>
      <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-ink">New Snippet</h1>
            <p className="text-sm text-body mt-1">Store a new piece of logic or configuration.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button type="button" variant="secondary" onClick={() => navigate('/dashboard')}>
              Cancel
            </Button>
            <Button type="submit" loading={createMutation.isPending} icon={
              <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z" />
              </svg>
            }>
              Save Snippet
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

        <div className="flex gap-2">
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowLangPicker(!showLangPicker)}
              className="flex items-center gap-2 px-3 py-2 bg-canvas border border-hairline rounded-sm text-sm text-ink hover:bg-canvas-soft-2 transition-colors cursor-pointer h-[40px]"
            >
              {language}
              <svg className="size-4 text-mute" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" />
              </svg>
            </button>
            {showLangPicker && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowLangPicker(false)} />
                <div className="absolute top-full mt-1 left-0 z-20 bg-canvas border border-hairline rounded-lg shadow-level-5 py-1 min-w-[160px]">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => { setLanguage(lang); setShowLangPicker(false); }}
                      className={`w-full text-left px-3 py-2 text-sm transition-colors cursor-pointer ${
                        lang === language ? 'bg-primary/5 text-primary' : 'text-body hover:bg-canvas-soft-2 hover:text-ink'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <CodeBlock code={code} language={language} />

        <Textarea
          label="Code *"
          placeholder="Paste your code here..."
          value={code}
          error={codeError}
          onChange={(e) => { setCode(e.target.value); setCodeError(''); }}
          className="min-h-[200px] font-mono text-sm"
          rows={12}
        />

        <Input
          label="Snippet Title *"
          placeholder="Enter a descriptive title"
          value={title}
          error={titleError}
          onChange={(e) => { setTitle(e.target.value); setTitleError(''); }}
        />

        <Textarea
          label="Description"
          placeholder="Brief description of what this snippet does"
          value={description}
          onChange={(e) => { setDescription(e.target.value); setError(''); }}
          rows={3}
        />

        <div>
          <span className="text-[12px] font-mono text-body uppercase tracking-wider">Tags</span>
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((tag) => {
              const colors = getTagColor(tag.name);
              const selected = selectedTagIds.includes(tag.id);
              return (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => toggleTag(tag.id)}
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
          <div className="relative mt-2">
            <select
              value={selectedCollectionId}
              onChange={(e) => { setSelectedCollectionId(e.target.value); setFolderError(''); }}
              className={`w-full bg-canvas border rounded-sm h-[40px] px-3 text-sm text-ink focus:outline-none focus:ring-1 appearance-none cursor-pointer transition-all duration-200 ${
                folderError ? 'border-error focus:border-error focus:ring-error/30' : 'border-hairline focus:border-hairline-strong focus:ring-hairline-strong/30'
              }`}
            >
              <option value="">Select folder</option>
              {collections.map((col) => (
                <option key={col.id} value={col.id}>{col.name}</option>
              ))}
            </select>
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-mute pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" />
            </svg>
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

        <div className="flex items-center gap-2 text-[12px] font-mono text-success bg-success/10 border border-success/20 rounded-lg px-4 py-3">
          <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.35 10.04A7.49 7.49 0 0012 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 000 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM10 17l-3.5-3.5 1.41-1.41L10 14.17 15.18 9l1.41 1.41L10 17z" />
          </svg>
          CLOUD SYNC ACTIVE — Changes will be visible across devices.
        </div>
      </form>
    </AppLayout>
  );
}
