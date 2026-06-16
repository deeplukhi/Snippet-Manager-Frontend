import { useNavigate } from 'react-router-dom';
import { InfoLayout } from '@/components/layout/InfoLayout';

export function Terms() {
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
              Terms of Service.
            </h1>

            <p className="text-sm text-mute mb-10">Last updated: June 15, 2026</p>

            <hr className="border-hairline mb-10" />

            <div className="space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Acceptance of Terms</h2>
                <p className="text-body leading-relaxed">
                  By accessing or using SnippetVault, you agree to be bound by these Terms of Service. If you do not agree to all the terms, you may not access or use the service.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">User Accounts</h2>
                <p className="text-body leading-relaxed">
                  You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account. You must notify us immediately of any unauthorised use of your account.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Acceptable Use</h2>
                <p className="text-body leading-relaxed">
                  You agree not to use the service for any unlawful purpose or in violation of any applicable laws. You may not attempt to gain unauthorised access to any part of the service or its systems.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Service Availability</h2>
                <p className="text-body leading-relaxed">
                  We strive to provide reliable service but do not guarantee uninterrupted availability. We reserve the right to modify, suspend, or discontinue any part of the service with reasonable notice.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Limitation of Liability</h2>
                <p className="text-body leading-relaxed">
                  SnippetVault and its operators shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the service.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Contact</h2>
                <p className="text-body leading-relaxed">
                  For questions about these terms, contact us at terms@snippetmanager.dev.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </InfoLayout>
  );
}
