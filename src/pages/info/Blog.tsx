import { useNavigate } from 'react-router-dom';
import { InfoLayout } from '@/components/layout/InfoLayout';
import { Article } from '@phosphor-icons/react';

export function Blog() {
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
              <Article weight="duotone" className="size-6 text-primary" />
            </div>

            <h1 className="text-4xl md:text-5xl font-semibold tracking-[-1.6px] text-ink leading-[1.08] mb-6">
              Blog.
            </h1>

            <p className="text-lg text-body leading-relaxed mb-10">
              Insights, tutorials, and stories from the SnippetVault team. Learn tips for better code organisation, workflow optimization, and engineering best practices.
            </p>

            <hr className="border-hairline mb-10" />

            <div className="space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-ink mb-1">How We Built SnippetVault</h2>
                <p className="text-sm text-mute mb-3">Posted on June 10, 2026 &middot; 5 min read</p>
                <p className="text-body leading-relaxed">
                  A deep dive into the architecture decisions behind SnippetVault — from the Prisma schema to the React component tree. Learn how we approached performance, scalability, and developer experience.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-1">5 Snippet Organisation Tips</h2>
                <p className="text-sm text-mute mb-3">Posted on June 3, 2026 &middot; 4 min read</p>
                <p className="text-body leading-relaxed">
                  Stop treating your code snippets like sticky notes. Here are five strategies to build a snippet library that actually saves you time.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-1">Integrating SnippetVault with VS Code</h2>
                <p className="text-sm text-mute mb-3">Posted on May 20, 2026 &middot; 3 min read</p>
                <p className="text-body leading-relaxed">
                  Our VS Code extension lets you save and insert snippets without leaving your editor. Here is a step-by-step guide to setting it up.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </InfoLayout>
  );
}
