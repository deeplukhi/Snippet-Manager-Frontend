import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

const codePreview = `function fibonacci(n: number): number {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(10);
console.log(result); // 55`;

const snippets = [
  {
    title: 'Quick Sort',
    lang: 'TypeScript',
    code: 'function quickSort(arr: number[]): number[] {\n  if (arr.length <= 1) return arr;\n  const pivot = arr[0];\n  const left = arr.slice(1).filter(x => x < pivot);\n  const right = arr.slice(1).filter(x => x >= pivot);\n  return [...quickSort(left), pivot, ...quickSort(right)];\n}',
  },
  {
    title: 'Fetch with Retry',
    lang: 'Python',
    code: 'async def fetch_with_retry(url: str, retries: int = 3):\n    for i in range(retries):\n        try:\n            async with aiohttp.ClientSession() as session:\n                async with session.get(url) as resp:\n                    return await resp.json()\n        except Exception:\n            if i == retries - 1:\n                raise\n            await asyncio.sleep(2 ** i)',
  },
  {
    title: 'Middleware Pattern',
    lang: 'Go',
    code: 'func LoggerMiddleware(next http.Handler) http.Handler {\n    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n        start := time.Now()\n        next.ServeHTTP(w, r)\n        log.Printf(\n            "%s %s %v",\n            r.Method, r.URL.Path, time.Since(start),\n        )\n    })\n}',
  },
];

export function Landing() {
  const navigate = useNavigate();
  const [activeSnippet, setActiveSnippet] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    const timer = setInterval(() => setActiveSnippet((p) => (p + 1) % snippets.length), 4000);
    return () => clearInterval(timer);
  }, [mounted]);

  return (
    <div className="min-h-screen bg-[#0c0c12] text-[#ededf2]">
      {/* Subtle grid background */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#ededf2 1px, transparent 1px), linear-gradient(90deg, #ededf2 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Nav */}
      <header className="relative z-10 border-b border-[#2a2a3a]/30">
        <div className="max-w-7xl mx-auto px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="size-7 rounded-md bg-[#818cf8] flex items-center justify-center">
              <svg className="size-3.5 text-[#0c0c12]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
              </svg>
            </div>
            <span className="text-sm font-semibold">Snippet Manager</span>
          </div>
          <nav className="flex items-center gap-8">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="text-sm text-[#94949e] hover:text-[#ededf2] transition-colors cursor-pointer"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => navigate('/snippets/new')}
              className="text-sm font-medium px-5 py-1.5 rounded-lg bg-[#818cf8] text-[#0c0c12] hover:bg-[#939eff] transition-colors cursor-pointer"
            >
              New Snippet
            </button>
          </nav>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-8 pt-32 pb-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className={`transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              <h1 className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold font-heading leading-[1.05] tracking-tight mb-6">
                Save, Organize,<br />
                <span className="text-[#818cf8]">Share Your</span><br />
                Code Snippets
              </h1>
              <p className="text-base text-[#94949e] leading-relaxed max-w-lg mb-10">
                Collect and organize code fragments, tag by language or purpose,
                search across everything instantly, and share with your team.
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/snippets/new')}
                  className="px-6 py-2.5 text-sm font-medium rounded-lg bg-[#818cf8] text-[#0c0c12] hover:bg-[#939eff] transition-colors cursor-pointer"
                >
                  Start Saving
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/dashboard')}
                  className="px-6 py-2.5 text-sm font-medium rounded-lg border border-[#2a2a3a] text-[#c4c4d0] hover:bg-[#15151e] hover:text-[#ededf2] transition-colors cursor-pointer"
                >
                  Dashboard →
                </button>
              </div>
            </div>

            {/* Code window */}
            <div className={`hidden lg:block transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              <div className="bg-[#15151e] rounded-xl border border-[#2a2a3a]/30 overflow-hidden shadow-lg">
                <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-[#2a2a3a]/30">
                  <div className="size-2.5 rounded-full bg-[#f87171] opacity-50" />
                  <div className="size-2.5 rounded-full bg-[#fbbf24] opacity-50" />
                  <div className="size-2.5 rounded-full bg-[#34d399] opacity-50" />
                  <span className="ml-3 text-[11px] text-[#666673] font-mono">fibonacci.ts</span>
                </div>
                <pre className="p-5 font-mono text-[13px] leading-relaxed text-[#c4c4d0] overflow-x-auto">
                  <code>{codePreview}</code>
                </pre>
                <div className="flex items-center justify-between px-5 py-3 border-t border-[#2a2a3a]/30">
                  <div className="flex items-center gap-3 text-xs text-[#666673]">
                    <span>4 lines</span>
                    <span className="size-1 rounded-full bg-[#666673]" />
                    <span>112 bytes</span>
                  </div>
                  <span className="text-xs text-[#818cf8]">TypeScript</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-[#2a2a3a]/30 bg-[#0a0a10]">
          <div className="max-w-7xl mx-auto px-8 py-24">
            <div className="text-center mb-16">
              <p className="text-xs font-semibold text-[#818cf8] tracking-[0.15em] uppercase mb-3">Features</p>
              <h2 className="text-3xl font-bold font-heading tracking-tight">Everything you need</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: (
                    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                  ),
                  title: 'Organize',
                  desc: 'Tag snippets by language, framework, or purpose. Group them into collections for project-based organization.',
                },
                {
                  icon: (
                    <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                  ),
                  title: 'Search',
                  desc: 'Full-text search across titles, descriptions, and code. Find what you need in seconds.',
                },
                {
                  icon: (
                    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z" />
                  ),
                  title: 'Share',
                  desc: 'Generate shareable links. Export as raw text or formatted markdown.',
                },
                {
                  icon: (
                    <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" />
                  ),
                  title: 'Copy & Paste',
                  desc: 'One-click copy. Syntax highlighting for 50+ languages. Auto-detect language from code.',
                },
                {
                  icon: (
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  ),
                  title: 'Collections',
                  desc: 'Group related snippets into collections. Perfect for project-specific knowledge bases.',
                },
                {
                  icon: (
                    <path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65c-.04-.24-.24-.41-.48-.41h-4c-.24 0-.43.17-.47.41l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.04.24.24.41.48.41h4c.24 0 .44-.17.47-.41l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z" />
                  ),
                  title: 'Customize',
                  desc: 'Personalize your experience. Choose themes, configure shortcuts.',
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="bg-[#0c0c12] rounded-xl border border-[#2a2a3a]/30 p-6 hover:border-[#2a2a3a] transition-colors"
                >
                  <div className="size-9 rounded-lg bg-[#818cf8]/10 flex items-center justify-center mb-4">
                    <svg className="size-4.5 text-[#818cf8]" viewBox="0 0 24 24" fill="currentColor">
                      {feature.icon}
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-[#ededf2] mb-2">{feature.title}</h3>
                  <p className="text-sm text-[#94949e] leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Languages */}
        <section className="border-t border-[#2a2a3a]/30 bg-[#0a0a10]">
          <div className="max-w-7xl mx-auto px-8 py-24">
            <div className="text-center mb-16">
              <p className="text-xs font-semibold text-[#818cf8] tracking-[0.15em] uppercase mb-3">Languages</p>
              <h2 className="text-3xl font-bold font-heading tracking-tight mb-2">Every language you use</h2>
              <p className="text-base text-[#94949e]">Syntax highlighting for 50+ languages with auto-detection.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
              {[
                'TypeScript', 'JavaScript', 'Python', 'Go', 'Rust', 'Java', 'Kotlin',
                'C++', 'C#', 'Ruby', 'PHP', 'Swift', 'SQL', 'HTML', 'CSS', 'SCSS',
                'Bash', 'PowerShell', 'YAML', 'JSON', 'Markdown', 'Dockerfile',
                'GraphQL', 'Prisma', 'Solidity', 'Zig', 'Lua', 'R',
              ].map((lang) => (
                <span
                  key={lang}
                  className="px-3 py-1.5 text-xs font-medium rounded-md bg-[#15151e] border border-[#2a2a3a]/30 text-[#c4c4d0]"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Code Carousel */}
        <section className="border-t border-[#2a2a3a]/30">
          <div className="max-w-4xl mx-auto px-8 py-24">
            <div className="text-center mb-14">
              <p className="text-xs font-semibold text-[#818cf8] tracking-[0.15em] uppercase mb-3">Examples</p>
              <h2 className="text-3xl font-bold font-heading tracking-tight mb-2">Snippets in action</h2>
              <p className="text-base text-[#94949e]">Real code, instantly organized.</p>
            </div>
            <div className="bg-[#15151e] rounded-xl border border-[#2a2a3a]/30 overflow-hidden">
              <div className="flex items-center gap-1 px-4 py-2.5 border-b border-[#2a2a3a]/30">
                {snippets.map((s, i) => (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => setActiveSnippet(i)}
                    className={`text-xs px-3 py-1 rounded-md transition-colors cursor-pointer ${
                      i === activeSnippet
                        ? 'bg-[#818cf8]/20 text-[#818cf8]'
                        : 'text-[#666673] hover:text-[#94949e] hover:bg-[#2a2a3a]/30'
                    }`}
                  >
                    {s.title}
                  </button>
                ))}
              </div>
              <pre className="p-5 font-mono text-[13px] leading-relaxed text-[#c4c4d0] overflow-x-auto min-h-[180px] transition-opacity duration-300">
                <code>{snippets[activeSnippet].code}</code>
              </pre>
              <div className="flex items-center justify-between px-5 py-3 border-t border-[#2a2a3a]/30 text-xs text-[#666673]">
                <span>{snippets[activeSnippet].lang}</span>
                <button
                  type="button"
                  onClick={() => navigate('/snippets/new')}
                  className="text-[#818cf8] hover:text-[#939eff] transition-colors cursor-pointer"
                >
                  Create similar →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="border-t border-[#2a2a3a]/30 bg-[#0a0a10]">
          <div className="max-w-7xl mx-auto px-8 py-24">
            <div className="text-center mb-16">
              <p className="text-xs font-semibold text-[#818cf8] tracking-[0.15em] uppercase mb-3">About</p>
              <h2 className="text-3xl font-bold font-heading tracking-tight mb-2">Built for developers</h2>
              <p className="text-base text-[#94949e] max-w-xl mx-auto">
                Snippet Manager is a full-stack application built with modern tooling.
                Save, organize, and share code snippets with your team.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {[
                { label: 'Node.js 22', sub: 'Runtime' },
                { label: 'Express 4', sub: 'API Framework' },
                { label: 'TypeScript', sub: 'Language' },
                { label: 'Prisma 7', sub: 'ORM' },
                { label: 'PostgreSQL', sub: 'Database' },
                { label: 'React 18', sub: 'Frontend' },
                { label: 'Vite 6', sub: 'Bundler' },
                { label: 'Tailwind CSS 4', sub: 'Styling' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-[#0c0c12] rounded-xl border border-[#2a2a3a]/30 p-5 text-center hover:border-[#2a2a3a] transition-colors"
                >
                  <div className="text-sm font-semibold text-[#ededf2] mb-0.5">{item.label}</div>
                  <div className="text-xs text-[#666673]">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-[#2a2a3a]/30 bg-[#0a0a10]">
          <div className="max-w-7xl mx-auto px-8 py-20 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-lg font-semibold font-heading text-[#ededf2] mb-1">Get started</h2>
              <p className="text-sm text-[#94949e]">Free for individuals. No sign-up required.</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/snippets/new')}
              className="px-6 py-2.5 text-sm font-medium rounded-lg bg-[#818cf8] text-[#0c0c12] hover:bg-[#939eff] transition-colors cursor-pointer whitespace-nowrap"
            >
              Create your first snippet
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#2a2a3a]/30">
        <div className="max-w-7xl mx-auto px-8 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="size-6 rounded-md bg-[#818cf8] flex items-center justify-center">
                  <svg className="size-3 text-[#0c0c12]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold">Snippet Manager</span>
              </div>
              <p className="text-xs text-[#666673] leading-relaxed max-w-xs">
                Save, organize, and share code snippets. Built for developers who value their workflow.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#94949e] tracking-[0.1em] uppercase mb-4">Product</p>
              <div className="flex flex-col gap-2.5">
                <button type="button" onClick={() => navigate('/dashboard')} className="text-xs text-[#666673] hover:text-[#ededf2] transition-colors text-left cursor-pointer">Dashboard</button>
                <button type="button" onClick={() => navigate('/snippets')} className="text-xs text-[#666673] hover:text-[#ededf2] transition-colors text-left cursor-pointer">Snippets</button>
                <button type="button" onClick={() => navigate('/snippets/new')} className="text-xs text-[#666673] hover:text-[#ededf2] transition-colors text-left cursor-pointer">New Snippet</button>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#94949e] tracking-[0.1em] uppercase mb-4">Resources</p>
              <div className="flex flex-col gap-2.5">
                <span className="text-xs text-[#666673]">Documentation</span>
                <span className="text-xs text-[#666673]">API Reference</span>
                <span className="text-xs text-[#666673]">GitHub</span>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#94949e] tracking-[0.1em] uppercase mb-4">Stack</p>
              <div className="flex flex-col gap-2.5 text-xs text-[#666673]">
                <span>Node.js + Express</span>
                <span>TypeScript + Prisma</span>
                <span>React + Tailwind CSS</span>
                <span>PostgreSQL</span>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-[#2a2a3a]/30 py-5">
          <div className="max-w-7xl mx-auto px-8 flex items-center justify-between text-xs text-[#52525b]">
            <span>© {new Date().getFullYear()} Snippet Manager</span>
            <span>Built with React + Express + Prisma</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
