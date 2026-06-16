import { useNavigate } from 'react-router-dom';
import { InfoLayout } from '@/components/layout/InfoLayout';
import { UsersThree } from '@phosphor-icons/react';

export function Community() {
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
              <UsersThree weight="duotone" className="size-6 text-primary" />
            </div>

            <h1 className="text-4xl md:text-5xl font-semibold tracking-[-1.6px] text-ink leading-[1.08] mb-6">
              Community.
            </h1>

            <p className="text-lg text-body leading-relaxed mb-10">
              Join the SnippetVault community. Connect with fellow developers, share your best snippets, and help shape the future of code organisation.
            </p>

            <hr className="border-hairline mb-10" />

            <div className="space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">GitHub Discussions</h2>
                <p className="text-body leading-relaxed">
                  Ask questions, share ideas, and get help from the community. Our GitHub Discussions board is the best place to start.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Discord Server</h2>
                <p className="text-body leading-relaxed">
                  Chat with the team and other users in real time. Get quick answers, share workflows, and participate in community events.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Contributor Programme</h2>
                <p className="text-body leading-relaxed">
                  SnippetVault is open source. Contribute code, documentation, or translations and earn a spot on our contributors' wall.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Feature Requests</h2>
                <p className="text-body leading-relaxed">
                  Have an idea for SnippetVault? Submit a feature request and vote on existing proposals. The community helps prioritise our roadmap.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </InfoLayout>
  );
}
