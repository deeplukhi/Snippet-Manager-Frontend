import { useNavigate } from 'react-router-dom';
import { InfoLayout } from '@/components/layout/InfoLayout';

export function Privacy() {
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
              Privacy Policy.
            </h1>

            <p className="text-sm text-mute mb-10">Last updated: June 15, 2026</p>

            <hr className="border-hairline mb-10" />

            <div className="space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Information We Collect</h2>
                <p className="text-body leading-relaxed">
                  We collect information you provide when creating an account, such as your email address and display name. We also collect data about how you interact with the service, including snippets you save, collections you create, and feature usage patterns.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">How We Use Your Information</h2>
                <p className="text-body leading-relaxed">
                  Your information is used to provide, maintain, and improve our service. This includes authenticating your account, syncing your snippets across devices, and analysing usage trends to build better features. We never sell your personal data.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Data Storage and Security</h2>
                <p className="text-body leading-relaxed">
                  Your data is encrypted at rest and in transit. We use industry-standard security measures to protect your information. You can export or delete your data at any time from your account settings.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Third-Party Services</h2>
                <p className="text-body leading-relaxed">
                  We may use third-party service providers for infrastructure and analytics. These providers are bound by data processing agreements and are not permitted to use your data for any purpose beyond what is necessary to provide their services.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink mb-3">Contact</h2>
                <p className="text-body leading-relaxed">
                  If you have any questions about this Privacy Policy, please contact us at privacy@snippetmanager.dev.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </InfoLayout>
  );
}
