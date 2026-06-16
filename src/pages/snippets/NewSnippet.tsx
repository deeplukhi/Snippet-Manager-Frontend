import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input, Textarea } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { queryKeys } from '@/lib/query-keys';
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
    if (!title.trim() || !code.trim()) return;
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
            <h1 className="text-2xl font-bold font-heading text-[#ededf2]">New Snippet</h1>
            <p className="text-sm text-[#666673] mt-1">Store a new piece of logic or configuration.</p>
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
          <div className="flex items-center gap-2 text-xs text-[#f87171] bg-[#f87171]/10 border border-[#f87171]/20 rounded-xl px-4 py-3">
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
              className="flex items-center gap-2 px-3 py-2 bg-[#15151e] border border-[#2a2a3a] rounded-xl text-sm text-[#ededf2] hover:bg-[#1c1c28] transition-colors cursor-pointer"
            >
              {language}
              <svg className="size-4 text-[#666673]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" />
              </svg>
            </button>
            {showLangPicker && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowLangPicker(false)} />
                <div className="absolute top-full mt-1 left-0 z-20 bg-[#15151e] border border-[#2a2a3a] rounded-xl shadow-xl py-1 min-w-[160px]">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => { setLanguage(lang); setShowLangPicker(false); }}
                      className={`w-full text-left px-3 py-2 text-sm transition-colors cursor-pointer ${
                        lang === language ? 'bg-[#818cf8]/10 text-[#818cf8]' : 'text-[#94949e] hover:bg-[#1c1c28]'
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
          placeholder="Paste your code here..."
          value={code}
          onChange={(e) => { setCode(e.target.value); setError(''); }}
          className="min-h-[200px] font-mono text-sm"
          rows={12}
        />

        <Input
          label="Snippet Title"
          placeholder="Enter a descriptive title"
          value={title}
          onChange={(e) => { setTitle(e.target.value); setError(''); }}
        />

        <Textarea
          label="Description"
          placeholder="Brief description of what this snippet does"
          value={description}
          onChange={(e) => { setDescription(e.target.value); setError(''); }}
          rows={3}
        />

        <div>
          <span className="text-xs font-semibold text-[#94949e] uppercase tracking-wider">Tags</span>
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((tag) => (
              <button
                key={tag.id}
                type="button"
                onClick={() => toggleTag(tag.id)}
                className={`cursor-pointer ${
                  selectedTagIds.includes(tag.id) ? 'ring-2 ring-[#818cf8] rounded-full' : ''
                }`}
              >
                <Badge variant="tag">{tag.name}</Badge>
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="text-xs font-semibold text-[#94949e] uppercase tracking-wider">Folder</span>
          <div className="relative mt-2">
            <select
              value={selectedCollectionId}
              onChange={(e) => setSelectedCollectionId(e.target.value)}
              className="w-full bg-[#15151e] border border-[#2a2a3a] rounded-xl px-3 py-2 text-sm text-[#ededf2] focus:outline-none focus:border-[#818cf8] focus:ring-1 focus:ring-[#818cf8]/30 appearance-none cursor-pointer transition-all duration-200"
            >
              <option value="">My Snippets</option>
              {collections.map((col) => (
                <option key={col.id} value={col.id}>{col.name}</option>
              ))}
            </select>
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-[#666673] pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z" />
            </svg>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#34d399] bg-[#34d399]/10 border border-[#34d399]/20 rounded-xl px-4 py-3">
          <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.35 10.04A7.49 7.49 0 0012 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 000 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM10 17l-3.5-3.5 1.41-1.41L10 14.17 15.18 9l1.41 1.41L10 17z" />
          </svg>
          CLOUD SYNC ACTIVE — Changes will be visible across devices.
        </div>
      </form>
    </AppLayout>
  );
}
