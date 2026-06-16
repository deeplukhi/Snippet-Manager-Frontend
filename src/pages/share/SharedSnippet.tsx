import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/axios';
import { Badge } from '@/components/ui/Badge';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { getTagColor } from '@/lib/tag-colors';
import type { Snippet } from '@/types';

export function SharedSnippet() {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();

  const { data: snippet, isLoading, error } = useQuery({
    queryKey: ['shared-snippet', token],
    queryFn: async () => {
      const res = await api.get<{ success: boolean; data: Snippet }>(`/api/v1/share/${token}`);
      return res.data.data;
    },
    enabled: !!token,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-canvas-soft flex items-center justify-center">
        <svg className="animate-spin size-8 text-primary" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      </div>
    );
  }

  if (error || !snippet) {
    return (
      <div className="min-h-screen bg-canvas-soft flex flex-col items-center justify-center gap-4">
        <div className="size-16 rounded-full border border-hairline bg-canvas flex items-center justify-center">
          <svg className="size-8 text-mute" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
          </svg>
        </div>
        <h2 className="text-lg font-semibold text-ink">Snippet not found</h2>
        <p className="text-sm text-body">This share link may have expired or is invalid.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas-soft">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-ink">{snippet.title}</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="language">{snippet.language}</Badge>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-medium text-body bg-transparent border border-hairline hover:bg-canvas-soft-2 hover:text-ink transition-all duration-200 cursor-pointer"
          >
            <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
            </svg>
            Login
          </button>
        </div>

        <CodeBlock code={snippet.code} language={snippet.language} />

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

        <div className="text-xs text-mute border-t border-hairline pt-4 mt-6">
          Shared via SnippetVault
        </div>
      </div>
    </div>
  );
}
