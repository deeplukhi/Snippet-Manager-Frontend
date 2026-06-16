import { useNavigate } from 'react-router-dom';
import { InfoLayout } from '@/components/layout/InfoLayout';
import { BookOpenText } from '@phosphor-icons/react';

export function Documentation() {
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
              <BookOpenText weight="duotone" className="size-6 text-primary" />
            </div>

            <h1 className="text-4xl md:text-5xl font-semibold tracking-[-1.6px] text-ink leading-[1.08] mb-6">
              Documentation.
            </h1>

            <p className="text-lg text-body leading-relaxed mb-10">
              Everything you need to get started with SnippetVault. From quick start guides to advanced features — we've got you covered.
            </p>

            <hr className="border-hairline mb-10" />

            <div className="space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Getting Started</h2>
                <p className="text-body leading-relaxed">
                  Learn how to create your first snippet, organise it with tags, and share it with your team. The quick start guide walks you through everything in under 5 minutes.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Collections & Organisation</h2>
                <p className="text-body leading-relaxed">
                  Group snippets into collections for project-specific knowledge bases. Use tags, language filters, and full-text search to find exactly what you need.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Keyboard Shortcuts</h2>
                <p className="text-body leading-relaxed">
                  Speed up your workflow with our comprehensive set of keyboard shortcuts. Save snippets, search, and navigate without touching your mouse.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Export & Sharing</h2>
                <p className="text-body leading-relaxed">
                  Share snippets with your team or export them as raw text, markdown, or embedded gists. Configure visibility settings for each snippet.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </InfoLayout>
  );
}
