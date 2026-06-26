import { useNavigate } from 'react-router-dom';
import { CursorCodeReveal } from '@/components/ui/CursorCodeReveal';
import { CodeTyper } from '@/components/ui/CodeTyper';
import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { motion, useReducedMotion } from 'motion/react';
import { useHighlight } from '@/lib/useHighlight';
import {
  MagnifyingGlass,
  ShareNetwork,
  Copy,
  Folders,
  CodeBlock,
  TerminalWindow,
  Palette,
  Moon,
  Sun,
  ArrowRight
} from '@phosphor-icons/react';

const codePreview = `function fibonacci(n: number): number {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(10);
console.log(result); // 55`;

const typingSnippets = [
  {
    label: 'snippetvault.config.ts',
    language: 'typescript',
    code: `import { defineConfig } from 'snippetvault';

export default defineConfig({
  theme: 'dark',
  snippets: {
    sync: true,
    autoIndex: true,
    collections: ['react', 'node', 'python'],
  },
  editor: {
    fontSize: 14,
    tabSize: 2,
    minimap: false,
    wordWrap: 'on',
  },
  integrations: {
    github: {
      enabled: true,
      repo: 'team/snippets',
      autoSync: true,
    },
  },
});`,
  },
  {
    label: 'debounce.ts',
    language: 'typescript',
    code: `/**
 * Creates a debounced function that delays invoking fn
 * until after delay ms have passed since the last invocation.
 */
function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  let lastArgs: Parameters<T> | null = null;

  return (...args) => {
    lastArgs = args;
    clearTimeout(timer);

    timer = setTimeout(() => {
      if (lastArgs) {
        fn(...lastArgs);
        lastArgs = null;
      }
    }, delay);
  };
}`,
  },
  {
    label: 'snippets.handler.ts',
    language: 'typescript',
    code: `client.on('snippet.create', async (event) => {
  const { id, code, language, userId } = event.data;

  try {
    const highlighted = await highlight(code, language);

    const key = 'snippet:' + id;
    await cache.set(key, highlighted);

    await analytics.track('snippet.created', {
      userId,
      language,
      length: code.length,
    });

    return { status: 'indexed', id };
  } catch (error) {
    console.error('Failed to index snippet:', error);
    await queue.retry('snippet.index', { id });
    return { status: 'queued', id };
  }
});`,
  },
  {
    label: 'analytics.sql',
    language: 'sql',
    code: `WITH user_stats AS (
  SELECT
    u.id,
    u.username,
    COUNT(s.id) AS total_snippets,
    COUNT(DISTINCT s.language) AS languages_used
  FROM users u
  LEFT JOIN snippets s ON s.user_id = u.id
  GROUP BY u.id, u.username
  HAVING COUNT(s.id) > 0
)
SELECT
  username,
  total_snippets,
  languages_used,
  RANK() OVER (ORDER BY total_snippets DESC) AS rank
FROM user_stats
ORDER BY total_snippets DESC
LIMIT 20;`,
  },
  {
    label: 'UserProfile.tsx',
    language: 'typescript',
    code: `import { useState, useEffect } from 'react';
import type { User, Snippet } from '@/types';

interface ProfileProps {
  userId: string;
}

export function UserProfile({ userId }: ProfileProps) {
  const [user, setUser] = useState<User | null>(null);
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [userData, snippetsData] = await Promise.all([
          api.users.get(userId),
          api.snippets.list({ userId }),
        ]);
        setUser(userData);
        setSnippets(snippetsData);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>User not found</div>;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">{user.name}</h2>
      <p className="text-sm text-gray-500">{user.email}</p>
      <div className="grid gap-2">
        {snippets.map((s) => (
          <SnippetCard key={s.id} snippet={s} />
        ))}
      </div>
    </div>
  );
}`,
  },
];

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
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [activeSnippet, setActiveSnippet] = useState(0);
  const [mounted, setMounted] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => { setMounted(true); }, []);

  const { tokens, isReady } = useHighlight(snippets[activeSnippet].code, snippets[activeSnippet].lang);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    if (!mounted) return;
    const timer = setInterval(() => setActiveSnippet((p) => (p + 1) % snippets.length), 4000);
    return () => clearInterval(timer);
  }, [mounted]);

  const easeOut = [0.16, 1, 0.3, 1] as [number, number, number, number];

  const staggerVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: reduceMotion ? 0 : i * 0.08,
        duration: 0.6,
        ease: easeOut,
      },
    }),
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: easeOut },
    },
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas-soft)] text-[var(--color-ink)] selection:bg-[#171717] selection:text-white transition-colors duration-300">
      <CursorCodeReveal />

      {/* Nav */}
      <header className="sticky top-0 z-50 bg-[var(--color-canvas)]/80 backdrop-blur-lg border-b border-[var(--color-hairline)] h-14 md:h-16">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="size-5 md:size-6 rounded-lg bg-[var(--color-primary)] flex items-center justify-center">
              <svg className="size-2.5 md:size-3 text-[var(--color-on-primary)]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
              </svg>
            </div>
            <span className="text-xs md:text-sm font-semibold tracking-tight text-[var(--color-ink)]">SnippetVault</span>
          </div>
          <nav className="hidden md:flex items-center gap-2">
            <button type="button" onClick={() => scrollTo('features')} className="px-4 py-1.5 text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors rounded-full hover:bg-[var(--color-canvas-soft-2)] cursor-pointer">Features</button>
            <button type="button" onClick={() => scrollTo('templates')} className="px-4 py-1.5 text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors rounded-full hover:bg-[var(--color-canvas-soft-2)] cursor-pointer">Templates</button>
            <button type="button" onClick={() => scrollTo('docs')} className="px-4 py-1.5 text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors rounded-full hover:bg-[var(--color-canvas-soft-2)] cursor-pointer">Docs</button>
          </nav>
          <div className="flex items-center gap-1.5 md:gap-3">
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-1.5 text-[var(--color-body)] hover:text-[var(--color-ink)] hover:bg-[var(--color-canvas-soft-2)] rounded-md transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun weight="bold" className="size-3.5 md:size-4" /> : <Moon weight="bold" className="size-3.5 md:size-4" />}
            </button>
            <div className="hidden md:block w-px h-4 bg-[var(--color-hairline)] mx-1" />
            {user ? (
              <>
                <button
                  type="button"
                  onClick={() => navigate('/dashboard')}
                  className="text-xs md:text-sm font-medium text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
                >
                  Dashboard
                </button>
                <div className="w-px h-4 bg-[var(--color-hairline)] mx-1" />
                <button
                  type="button"
                  onClick={logout}
                  className="text-xs md:text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="px-2 md:px-3 py-1 md:py-1.5 text-xs md:text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-canvas-soft-2)] rounded-md transition-colors cursor-pointer"
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/signup')}
                  className="px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:opacity-90 rounded-lg transition-all active:scale-[0.97] cursor-pointer shadow-sm"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero */}
        <section className="relative overflow-hidden pt-16 pb-20 md:pt-20 md:pb-32">
          <div className="pointer-events-none absolute inset-0 -top-48 opacity-40 md:opacity-60" aria-hidden="true">
            <div
              className="absolute inset-0"
              style={{
                background: `
                  radial-gradient(ellipse 50% 40% at 20% 15%, rgba(0,112,243,0.18) 0%, transparent 50%),
                  radial-gradient(ellipse 50% 40% at 50% 0%, rgba(0,223,216,0.1) 0%, transparent 50%),
                  radial-gradient(ellipse 40% 50% at 80% 20%, rgba(121,40,202,0.1) 0%, transparent 50%),
                  radial-gradient(ellipse 40% 40% at 50% 40%, rgba(255,0,128,0.06) 0%, transparent 50%)
                `,
              }}
            />
          </div>

          <div className="max-w-[1400px] mx-auto px-4 md:px-6 relative z-10 grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-center">
            <div className="flex flex-col items-start text-left order-1">
              <motion.div
                custom={0}
                initial="hidden"
                animate={mounted ? "visible" : "hidden"}
                variants={staggerVariants}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-canvas)] border border-[var(--color-hairline)] shadow-[0_2px_4px_rgba(0,0,0,0.02)] mb-6 md:mb-8"
              >
                <span className="flex size-2 rounded-full bg-[#0070f3] relative">
                  <span className="absolute inset-0 rounded-full bg-[#0070f3] animate-ping opacity-50" />
                </span>
                <span className="text-[11px] md:text-[13px] font-medium text-[var(--color-body)]">SnippetVault is now in public beta.</span>
              </motion.div>

              <motion.h1
                custom={1}
                initial="hidden"
                animate={mounted ? "visible" : "hidden"}
                variants={staggerVariants}
                className="text-4xl md:text-5xl lg:text-7xl font-semibold tracking-[-1.6px] md:tracking-[-2.4px] text-[var(--color-ink)] max-w-xl leading-[1.08] md:leading-[1.05] mb-4 md:mb-6"
              >
                Write less. Reuse more. Ship faster.
              </motion.h1>

              <motion.p
                custom={2}
                initial="hidden"
                animate={mounted ? "visible" : "hidden"}
                variants={staggerVariants}
                className="text-base md:text-lg lg:text-xl text-[var(--color-body)] max-w-lg mb-8 md:mb-10 leading-relaxed"
              >
                Save snippets from anywhere, search them instantly, and keep your best code organized across every project.
              </motion.p>

              <motion.div
                custom={3}
                initial="hidden"
                animate={mounted ? "visible" : "hidden"}
                variants={staggerVariants}
                className="flex flex-wrap items-center gap-3 md:gap-4"
              >
                <button
                  type="button"
                  onClick={() => navigate(user ? '/snippets/new' : '/signup')}
                  className="group px-5 md:px-6 py-2.5 md:py-3 h-10 md:h-12 text-sm md:text-base font-medium rounded-lg bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:opacity-90 transition-all active:scale-[0.97] cursor-pointer shadow-sm inline-flex items-center gap-2"
                >
                  Start Deploying
                  <ArrowRight weight="bold" className="size-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate(user ? '/dashboard' : '/login')}
                  className="px-5 md:px-6 py-2.5 md:py-3 h-10 md:h-12 text-sm md:text-base font-medium rounded-lg bg-[var(--color-canvas)] text-[var(--color-ink)] border border-[var(--color-hairline)] hover:bg-[var(--color-canvas-soft-2)] transition-all active:scale-[0.97] cursor-pointer"
                >
                  View Documentation
                </button>
              </motion.div>
            </div>

            <motion.div
              custom={4}
              initial="hidden"
              animate={mounted ? "visible" : "hidden"}
              variants={staggerVariants}
              className="w-full order-2"
              style={{ perspective: '2000px' }}
            >
              <motion.div
                animate={reduceMotion ? {} : { rotateX: [12, 8, 12], y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="bg-[#0d0d12]/90 backdrop-blur-xl rounded-xl overflow-hidden border border-white/10"
                style={{
                  boxShadow: `0px 24px 48px -12px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.1)`,
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="text-left relative min-h-[280px]">
                  <div className="absolute top-0 right-0 p-4 opacity-30 pointer-events-none">
                    <div className="w-[300px] h-[300px] bg-gradient-to-br from-[#00dfd8] to-[#7928ca] blur-[100px] rounded-full mix-blend-screen" />
                  </div>
                  <div className="relative z-10">
                    <CodeTyper snippets={typingSnippets} />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Trusted By */}
        <motion.section
          initial={reduceMotion ? undefined : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="py-12 md:py-16 bg-[var(--color-canvas)] border-y border-[var(--color-hairline)]"
        >
          <div className="max-w-[1400px] mx-auto px-4 md:px-6">
            <p className="text-center text-xs md:text-sm font-medium text-[var(--color-mute)] uppercase tracking-widest mb-8">
              Trusted by engineers at
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 md:gap-x-16">
              {[
                { name: 'Vercel', slug: 'vercel' },
                { name: 'Linear', slug: 'linear' },
                { name: 'Stripe', slug: 'stripe' },
                { name: 'GitHub', slug: 'github' },
                { name: 'Figma', slug: 'figma' },
                { name: 'Railway', slug: 'railway' },
              ].map((company) => (
                <div
                  key={company.name}
                  className="flex items-center gap-2 text-[var(--color-mute)] hover:text-[var(--color-body)] transition-colors"
                >
                  <img
                    src={`https://cdn.simpleicons.org/${company.slug}/${theme === 'dark' ? 'ffffff' : '000000'}`}
                    alt={company.name}
                    className="h-5 md:h-6 w-auto opacity-50 grayscale hover:opacity-80 hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Polarity Flipped Section */}
        <section id="templates" className="bg-[var(--color-primary)] text-[var(--color-on-primary)] py-16 md:py-24 border-y border-[var(--color-on-primary)]/10 relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-[#7928ca] to-transparent rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[#00dfd8] to-transparent rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3" />
          </div>

          <div className="max-w-[1400px] mx-auto px-4 md:px-6 relative z-10 grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-[-1.28px] mb-4 md:mb-6">
                A command center for your codebase.
              </h2>
              <p className="text-[var(--color-on-primary)]/60 text-base md:text-lg leading-relaxed mb-6 md:mb-8 max-w-md">
                Syntax highlighting for over 50 languages. Auto-detection, one-click copy, and seamless integrations with your existing tools.
              </p>

              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4">
                  <div className="size-8 rounded-lg bg-[var(--color-on-primary)]/10 flex items-center justify-center shrink-0 border border-[var(--color-on-primary)]/10">
                    <CodeBlock weight="fill" className="size-4 text-[var(--color-on-primary)]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-1">Syntax Highlighting</h3>
                    <p className="text-sm text-[var(--color-on-primary)]/50">Native support for all major languages and frameworks.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="size-8 rounded-lg bg-[var(--color-on-primary)]/10 flex items-center justify-center shrink-0 border border-[var(--color-on-primary)]/10">
                    <TerminalWindow weight="fill" className="size-4 text-[var(--color-on-primary)]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-1">Code Execution</h3>
                    <p className="text-sm text-[var(--color-on-primary)]/50">Run and test snippets safely in isolated environments.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#000000] rounded-xl overflow-hidden border border-white/10 relative"
              style={{
                boxShadow: `0px 24px 32px -8px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.05)`
              }}
            >
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10 bg-[#111]">
                {snippets.map((s, i) => (
                  <button
                    key={s.title}
                    onClick={() => setActiveSnippet(i)}
                    className={`text-xs px-3 py-1.5 rounded-md transition-colors font-mono cursor-pointer ${
                      i === activeSnippet
                        ? 'bg-white/10 text-white'
                        : 'text-[#888] hover:bg-white/5 hover:text-[#ccc]'
                    }`}
                  >
                    {s.title}
                  </button>
                ))}
              </div>
              <motion.pre
                key={activeSnippet}
                initial={{ opacity: 0, filter: 'blur(4px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.3 }}
                className="p-6 font-mono text-[13px] leading-relaxed overflow-x-auto min-h-[220px]"
              >{isReady
                ? tokens.map((line, i) => (
                    <span key={i} className="flex">
                      {line.length === 0 ? (
                        <span className="whitespace-pre"> </span>
                      ) : (
                        line.map((t, j) => {
                          const style: React.CSSProperties = {};
                          if (t.color) style.color = t.color;
                          if (t.fontStyle) {
                            if (t.fontStyle & 1) style.fontStyle = 'italic';
                            if (t.fontStyle & 2) style.fontWeight = 'bold';
                            if (t.fontStyle & 4) style.textDecoration = 'underline';
                          }
                          return <span key={j} style={style} className="whitespace-pre">{t.content}</span>;
                        })
                      )}
                    </span>
                  ))
                : snippets[activeSnippet].code}</motion.pre>
              <div className="flex items-center justify-between px-6 py-3 border-t border-white/10 bg-[#111] text-[11px] font-mono text-[#666]">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[#34d399]" />
                    {snippets[activeSnippet].lang}
                  </span>
                  <span>UTF-8</span>
                </div>
                <button type="button" onClick={() => navigator.clipboard.writeText(snippets[activeSnippet].code)} className="flex items-center gap-1.5 text-white hover:text-[#34d399] transition-colors cursor-pointer">
                  <Copy weight="bold" /> Copy
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Bento Grid */}
        <section id="features" className="py-16 md:py-32 bg-[var(--color-canvas-soft)]">
          <div className="max-w-[1400px] mx-auto px-4 md:px-6">
            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-10 md:mb-16"
            >
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-[-1.28px] text-[var(--color-ink)] mb-3 md:mb-4">
                Everything you need to move faster.
              </h2>
              <p className="text-base md:text-lg text-[var(--color-body)] max-w-2xl">
                We've built a suite of tools designed specifically for the way engineers organize knowledge.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-4 md:gap-6">
              <motion.div
                initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="md:col-span-2 bg-[var(--color-canvas)] rounded-xl md:rounded-2xl p-6 md:p-8 lg:p-10 flex flex-col justify-between group hover:-translate-y-0.5 transition-all duration-300"
                style={{
                  boxShadow: `0px 2px 2px rgba(0,0,0,0.02), 0px 8px 8px -8px rgba(0,0,0,0.04), inset 0 0 0 1px var(--color-hairline)`
                }}
              >
                <div className="mb-12">
                  <div className="size-10 rounded-lg bg-[var(--color-canvas-soft)] border border-[var(--color-hairline)] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                    <Folders weight="duotone" className="size-5 text-[var(--color-ink)]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--color-ink)] mb-2">Project Collections</h3>
                  <p className="text-[var(--color-body)]">Group related snippets into collections. Perfect for project-specific knowledge bases, onboarding guides, or team runbooks.</p>
                </div>

                <div className="bg-[var(--color-canvas-soft)] rounded-xl border border-[var(--color-hairline)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,1)]">
                   <div className="flex items-center gap-3 mb-3">
                     <div className="size-6 rounded-md bg-[#007cf0]/10 flex items-center justify-center text-[#007cf0]">
                       <Folders weight="fill" className="size-3" />
                     </div>
                     <span className="text-sm font-medium">Authentication UI</span>
                     <span className="ml-auto text-xs text-[var(--color-mute)] font-mono">4 items</span>
                   </div>
                   <div className="flex items-center gap-3">
                     <div className="size-6 rounded-md bg-[#7928ca]/10 flex items-center justify-center text-[#7928ca]">
                       <Folders weight="fill" className="size-3" />
                     </div>
                     <span className="text-sm font-medium">Postgres Queries</span>
                     <span className="ml-auto text-xs text-[var(--color-mute)] font-mono">12 items</span>
                   </div>
                </div>
              </motion.div>

              <motion.div
                initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[var(--color-canvas)] rounded-xl md:rounded-2xl p-6 md:p-8 flex flex-col group hover:-translate-y-0.5 transition-all duration-300"
                style={{
                  boxShadow: `0px 2px 2px rgba(0,0,0,0.02), 0px 8px 8px -8px rgba(0,0,0,0.04), inset 0 0 0 1px var(--color-hairline)`
                }}
              >
                <div className="size-8 md:size-10 rounded-lg bg-[var(--color-canvas-soft)] border border-[var(--color-hairline)] flex items-center justify-center mb-4 md:mb-6 group-hover:scale-105 transition-transform duration-300">
                  <MagnifyingGlass weight="duotone" className="size-4 md:size-5 text-[var(--color-ink)]" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-[var(--color-ink)] mb-2">Instant Search</h3>
                <p className="text-sm md:text-base text-[var(--color-body)]">Full-text search across titles, descriptions, and code. Find what you need in milliseconds, directly from the command palette.</p>
              </motion.div>

              <motion.div
                initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[var(--color-canvas)] rounded-xl md:rounded-2xl p-6 md:p-8 flex flex-col group hover:-translate-y-0.5 transition-all duration-300"
                style={{
                  boxShadow: `0px 2px 2px rgba(0,0,0,0.02), 0px 8px 8px -8px rgba(0,0,0,0.04), inset 0 0 0 1px var(--color-hairline)`
                }}
              >
                <div className="size-8 md:size-10 rounded-lg bg-[var(--color-canvas-soft)] border border-[var(--color-hairline)] flex items-center justify-center mb-4 md:mb-6 group-hover:scale-105 transition-transform duration-300">
                  <ShareNetwork weight="duotone" className="size-4 md:size-5 text-[var(--color-ink)]" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-[var(--color-ink)] mb-2">Share Securely</h3>
                <p className="text-sm md:text-base text-[var(--color-body)]">Generate shareable links for any snippet. Export as raw text, formatted markdown, or an embedded gist.</p>
              </motion.div>

              <motion.div
                initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="md:col-span-2 bg-[#0070f3] rounded-xl md:rounded-2xl p-6 md:p-8 lg:p-10 flex flex-col justify-between text-white overflow-hidden relative group"
                style={{
                  boxShadow: `0px 8px 16px -4px rgba(0,112,243,0.2), inset 0 0 0 1px rgba(255,255,255,0.1)`
                }}
              >
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4 pointer-events-none transition-transform duration-500 group-hover:scale-110" />

                <div className="relative z-10 max-w-md">
                  <div className="size-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-6 backdrop-blur-md group-hover:scale-105 transition-transform duration-300">
                    <Palette weight="duotone" className="size-5 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Personalize Your Space</h3>
                  <p className="text-[#d3e5ff] mb-8">Make it yours. Choose your favorite themes, configure keyboard shortcuts, and adjust typography to match your editor.</p>
                  <button type="button" onClick={() => navigate('/settings')} className="px-5 py-2.5 bg-white text-[#0070f3] text-sm font-medium rounded-lg hover:opacity-90 transition-opacity inline-flex items-center gap-2 w-fit shadow-md">
                    Explore Themes &rarr;
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <motion.section
          initial={reduceMotion ? undefined : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="py-16 md:py-24 bg-[var(--color-canvas)] border-y border-[var(--color-hairline)]"
        >
          <div className="max-w-[1400px] mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {[
                { value: '50+', label: 'Languages supported' },
                { value: '10k+', label: 'Snippets saved' },
                { value: '99.9%', label: 'Uptime' },
                { value: '32ms', label: 'Average search time' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-semibold tracking-tight text-[var(--color-ink)] mb-1">{stat.value}</div>
                  <div className="text-sm text-[var(--color-body)]">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* CTA Banner */}
        <section id="docs" className="bg-[var(--color-canvas-soft)]">
          <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-16 md:py-24 text-center">
            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="text-2xl md:text-3xl lg:text-5xl font-semibold tracking-[-1.28px] text-[var(--color-ink)] mb-4 md:mb-6">
                Ready to organize your code?
              </h2>
              <p className="text-base md:text-lg text-[var(--color-body)] mb-8 md:mb-10 max-w-xl mx-auto">
                Join thousands of developers who save hours every week by keeping their best code at their fingertips.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/signup')}
                  className="group px-6 md:px-8 py-3 md:py-4 h-12 md:h-14 text-sm md:text-lg font-medium rounded-lg bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:opacity-90 transition-all active:scale-[0.97] cursor-pointer shadow-sm inline-flex items-center gap-2"
                >
                  Start using SnippetVault free
                  <ArrowRight weight="bold" className="size-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/docs')}
                  className="px-6 md:px-8 py-3 md:py-4 h-12 md:h-14 text-sm md:text-lg font-medium rounded-lg bg-[var(--color-canvas)] text-[var(--color-ink)] border border-[var(--color-hairline)] hover:bg-[var(--color-canvas-soft-2)] transition-all active:scale-[0.97] cursor-pointer"
                >
                  Read the docs
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[var(--color-primary)] text-[var(--color-on-primary)] pt-12 md:pt-20 pb-10">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-8 mb-12 md:mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="size-6 rounded-lg bg-[var(--color-on-primary)] flex items-center justify-center">
                  <svg className="size-3 text-[var(--color-primary)]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold tracking-tight text-[var(--color-on-primary)]">SnippetVault</span>
              </div>
              <p className="text-sm text-[var(--color-on-primary)]/60 leading-relaxed max-w-xs mb-6">
                A modern platform to save, organize, and retrieve the code that matters to your workflow.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-medium text-[var(--color-on-primary)] mb-5">Product</h4>
              <ul className="flex flex-col gap-3">
                <li><button type="button" onClick={() => navigate('/dashboard')} className="text-sm text-[var(--color-on-primary)]/60 hover:text-[var(--color-on-primary)] transition-colors cursor-pointer">Dashboard</button></li>
                <li><button type="button" onClick={() => navigate('/snippets')} className="text-sm text-[var(--color-on-primary)]/60 hover:text-[var(--color-on-primary)] transition-colors cursor-pointer">Snippets</button></li>
                <li><button type="button" onClick={() => navigate('/collections')} className="text-sm text-[var(--color-on-primary)]/60 hover:text-[var(--color-on-primary)] transition-colors cursor-pointer">Collections</button></li>
                <li><button type="button" onClick={() => navigate('/integrations')} className="text-sm text-[var(--color-on-primary)]/60 hover:text-[var(--color-on-primary)] transition-colors cursor-pointer">Integrations</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium text-[var(--color-on-primary)] mb-5">Resources</h4>
              <ul className="flex flex-col gap-3">
                <li><button type="button" onClick={() => navigate('/docs')} className="text-sm text-[var(--color-on-primary)]/60 hover:text-[var(--color-on-primary)] transition-colors cursor-pointer">Documentation</button></li>
                <li><button type="button" onClick={() => navigate('/api-reference')} className="text-sm text-[var(--color-on-primary)]/60 hover:text-[var(--color-on-primary)] transition-colors cursor-pointer">API Reference</button></li>
                <li><button type="button" onClick={() => navigate('/blog')} className="text-sm text-[var(--color-on-primary)]/60 hover:text-[var(--color-on-primary)] transition-colors cursor-pointer">Blog</button></li>
                <li><button type="button" onClick={() => navigate('/community')} className="text-sm text-[var(--color-on-primary)]/60 hover:text-[var(--color-on-primary)] transition-colors cursor-pointer">Community</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium text-[var(--color-on-primary)] mb-5">Company</h4>
              <ul className="flex flex-col gap-3">
                <li><button type="button" onClick={() => navigate('/about')} className="text-sm text-[var(--color-on-primary)]/60 hover:text-[var(--color-on-primary)] transition-colors cursor-pointer">About</button></li>
                <li><button type="button" onClick={() => navigate('/legal')} className="text-sm text-[var(--color-on-primary)]/60 hover:text-[var(--color-on-primary)] transition-colors cursor-pointer">Legal</button></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[var(--color-on-primary)]/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="text-sm text-[var(--color-on-primary)]/40">&copy; {new Date().getFullYear()} SnippetVault. All rights reserved.</span>
            <div className="flex items-center gap-6">
              <button type="button" onClick={() => navigate('/privacy')} className="text-sm text-[var(--color-on-primary)]/40 hover:text-[var(--color-on-primary)] transition-colors cursor-pointer">Privacy Policy</button>
              <button type="button" onClick={() => navigate('/terms')} className="text-sm text-[var(--color-on-primary)]/40 hover:text-[var(--color-on-primary)] transition-colors cursor-pointer">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
