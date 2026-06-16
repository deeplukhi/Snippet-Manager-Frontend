import { useNavigate } from 'react-router-dom';
import { InfoLayout } from '@/components/layout/InfoLayout';
import { PuzzlePiece } from '@phosphor-icons/react';

export function Integrations() {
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
              <PuzzlePiece weight="duotone" className="size-6 text-primary" />
            </div>

            <h1 className="text-4xl md:text-5xl font-semibold tracking-[-1.6px] text-ink leading-[1.08] mb-6">
              Integrations.
            </h1>

            <p className="text-lg text-body leading-relaxed mb-10">
              Connect SnippetVault with the tools you already use. Our integrations let you save, search, and manage snippets directly from your favourite editors and platforms.
            </p>

            <hr className="border-hairline mb-10" />

            <div className="space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">VS Code Extension</h2>
                <p className="text-body leading-relaxed">
                  Save and insert snippets without leaving your editor. Our VS Code extension brings the full SnippetVault experience into your development environment.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">GitHub Sync</h2>
                <p className="text-body leading-relaxed">
                  Automatically sync snippets to GitHub Gists or your repositories. Keep your team's shared library version-controlled and always up to date.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">CLI Tool</h2>
                <p className="text-body leading-relaxed">
                  Use the SnippetVault CLI to manage snippets from the terminal. Pipe code directly from your workflow, search without leaving the command line, and automate your snippet management.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">REST API</h2>
                <p className="text-body leading-relaxed">
                  Build custom integrations with our REST API. Create, read, update, and delete snippets programmatically — perfect for CI/CD pipelines and custom tooling.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </InfoLayout>
  );
}
