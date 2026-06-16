import { useNavigate } from 'react-router-dom';
import { InfoLayout } from '@/components/layout/InfoLayout';

export function Legal() {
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
              Legal Information.
            </h1>

            <p className="text-lg text-body leading-relaxed mb-10">
              This page contains the legal information governing your use of SnippetVault. If you have any questions, please contact our legal team.
            </p>

            <hr className="border-hairline mb-10" />

            <div className="space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Company Information</h2>
                <p className="text-body leading-relaxed">
                  SnippetVault is operated by Vailora Technologies. All references to "we", "us", or "our" refer to Vailora Technologies and its affiliates.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Acceptance of Terms</h2>
                <p className="text-body leading-relaxed">
                  By accessing or using SnippetVault, you agree to be bound by our Terms of Service and Privacy Policy. If you do not agree with any part of these terms, you may not access or use our service.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Contact</h2>
                <p className="text-body leading-relaxed">
                  For legal inquiries, please reach out to us at legal@snippetmanager.dev. We aim to respond within 5 business days.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </InfoLayout>
  );
}
