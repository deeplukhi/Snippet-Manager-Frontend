import { useNavigate } from 'react-router-dom';
import { InfoLayout } from '@/components/layout/InfoLayout';

export function About() {
  const navigate = useNavigate();

  return (
    <InfoLayout>
      <main className="relative z-10">
        <section className="py-24 lg:py-32">
          <div className="max-w-[720px] mx-auto px-6">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center gap-1.5 text-sm text-body hover:text-ink transition-colors mb-12 cursor-pointer"
            >
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5" /><polyline points="12 19 5 12 12 5" />
              </svg>
              Back to dashboard
            </button>

            <h1 className="text-4xl md:text-5xl font-semibold tracking-[-1.6px] text-ink leading-[1.08] mb-6">
              About SnippetVault.
            </h1>

            <p className="text-lg text-body leading-relaxed mb-10">
              We believe great code deserves to be kept. SnippetVault is a modern platform built for engineers who want to save, organise, and retrieve the code that matters — without digging through old repositories or scattered notes.
            </p>

            <hr className="border-hairline mb-10" />

            <div className="space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Our Mission</h2>
                <p className="text-body leading-relaxed">
                  Every developer has written a snippet they wish they could find again. We're on a mission to make sure you never lose that code. With instant search, syntax highlighting, and seamless organisation, SnippetVault turns your scattered code fragments into a personal library you can actually rely on.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">What We Believe</h2>
                <p className="text-body leading-relaxed">
                  Code reuse isn't just about productivity — it's about craftsmanship. The best engineers don't write everything from scratch; they build on patterns they've refined over time. We're here to make that process effortless.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Built for Engineers</h2>
                <p className="text-body leading-relaxed">
                  From the command palette to keyboard shortcuts, every feature is designed with the developer workflow in mind. We support 50+ languages with auto-detection, one-click copy, and integrations that fit how you already work.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </InfoLayout>
  );
}
