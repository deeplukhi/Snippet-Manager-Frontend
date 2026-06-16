import { useNavigate } from 'react-router-dom';
import { InfoLayout } from '@/components/layout/InfoLayout';
import { Code } from '@phosphor-icons/react';

export function ApiReference() {
  const navigate = useNavigate();

  return (
    <InfoLayout>
      <main className="relative z-10">
        <section className="py-24 lg:py-32">
          <div className="max-w-[720px] mx-auto px-6">
            <button type="button" onClick={() => navigate('/dashboard')} className="inline-flex items-center gap-1.5 text-sm text-body hover:text-ink transition-colors mb-12 cursor-pointer">
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5" /><polyline points="12 19 5 12 12 5" />
              </svg>
              Back to dashboard
            </button>

            <div className="size-12 rounded-xl bg-canvas border border-hairline flex items-center justify-center mb-6">
              <Code weight="duotone" className="size-6 text-primary" />
            </div>

            <h1 className="text-4xl md:text-5xl font-semibold tracking-[-1.6px] text-ink leading-[1.08] mb-6">
              API Reference.
            </h1>

            <p className="text-lg text-body leading-relaxed mb-10">
              Build on top of SnippetVault with our REST API. Create, manage, and retrieve snippets programmatically with simple HTTP requests.
            </p>

            <hr className="border-hairline mb-10" />

            <div className="space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Authentication</h2>
                <p className="text-body leading-relaxed">
                  All API requests require authentication via Bearer tokens. Include your API key in the <code className="text-primary bg-canvas px-1.5 py-0.5 rounded text-sm font-mono">Authorization</code> header.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Snippets</h2>
                <p className="text-body leading-relaxed">
                  CRUD operations for managing snippets. Create with auto-detected language, update metadata, search by content, and delete with a single endpoint.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Collections</h2>
                <p className="text-body leading-relaxed">
                  Organise snippets into collections. Create, rename, reorder, and manage membership through dedicated collection endpoints.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Rate Limiting</h2>
                <p className="text-body leading-relaxed">
                  API access is rate-limited to ensure fair usage. Rate limit headers are included in all responses. See our documentation for specific limits per plan.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </InfoLayout>
  );
}
