import { useNavigate } from 'react-router-dom';
import { CursorCodeReveal } from '@/components/ui/CursorCodeReveal';
import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { motion, useReducedMotion } from 'motion/react';
import { 
  MagnifyingGlass, 
  ShareNetwork, 
  Copy, 
  Folders, 
  CodeBlock,
  TerminalWindow,
  Palette,
  Moon,
  Sun
} from '@phosphor-icons/react';

const codePreview = `function fibonacci(n: number): number {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const result = fibonacci(10);
console.log(result); // 55`;

function highlightSyntax(code: string): string {
  const escape = (s: string) => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  let html = escape(code);
  html = html.replace(/(\/\/.*)/g, '<span class="text-[#8b949e]">$1</span>');
  html = html.replace(/\b(async|await|function|const|let|var|return|if|else|for|of|in|import|export|from|try|catch|throw|new|class|extends|interface|type|enum|as)\b/g, '<span class="text-[#ff7b72]">$1</span>');
  html = html.replace(/\b(def|raise|except|with|yield|lambda|pass|elif|while|not|and|or|is|None|True|False)\b/g, '<span class="text-[#ff7b72]">$1</span>');
  html = html.replace(/\b(func|http\.Handler|http\.HandlerFunc|http\.ResponseWriter|http\.Request|time\.Now|time\.Since|log\.Printf)\b/g, '<span class="text-[#d2a8ff]">$1</span>');
  html = html.replace(/\b(string|int|number|void|boolean|Promise|Array|Record|Partial|Pick|Omit|HttpHandler)\b/g, '<span class="text-[#79c0ff]">$1</span>');
  html = html.replace(/'([^']+)'/g, '<span class="text-[#a5d6ff]">\'$1\'</span>');
  html = html.replace(/"([^"]+)"/g, '<span class="text-[#a5d6ff]">"$1"</span>');
  html = html.replace(/(`[^`]+`)/g, '<span class="text-[#a5d6ff]">$1</span>');
  return html;
}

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

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    if (!mounted) return;
    const timer = setInterval(() => setActiveSnippet((p) => (p + 1) % snippets.length), 4000);
    return () => clearInterval(timer);
  }, [mounted]);

  // Vercel-style entrance animation
  const staggerVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: reduceMotion ? 0 : i * 0.08,
        duration: 0.6,
        ease: "easeOut" as any,
      },
    }),
  };

  return (
    <div className="min-h-screen bg-[var(--color-canvas-soft)] text-[var(--color-ink)] selection:bg-[#171717] selection:text-white transition-colors duration-300">
      <CursorCodeReveal />
      
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-[var(--color-canvas)]/80 backdrop-blur-md border-b border-[var(--color-hairline)] h-14 md:h-16">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="size-5 md:size-6 rounded-md bg-[var(--color-primary)] flex items-center justify-center">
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
                  onClick={() => navigate('/login')}
                  className="px-2 md:px-3 py-1 md:py-1.5 text-xs md:text-sm font-medium bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:opacity-80 rounded-md transition-all active:scale-95 cursor-pointer"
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
        <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-32">
          {/* Mesh Gradient Backdrop */}
          <div className="pointer-events-none absolute inset-0 -top-48 opacity-40 md:opacity-70" aria-hidden="true">
            <div
              className="absolute inset-0"
              style={{
                background: `
                  radial-gradient(ellipse 50% 40% at 15% 10%, rgba(0,124,240,0.15) 0%, transparent 50%),
                  radial-gradient(ellipse 50% 40% at 50% 0%, rgba(0,223,216,0.12) 0%, transparent 50%),
                  radial-gradient(ellipse 40% 50% at 85% 15%, rgba(121,40,202,0.12) 0%, transparent 50%),
                  radial-gradient(ellipse 40% 40% at 50% 30%, rgba(255,0,128,0.08) 0%, transparent 50%)
                `,
              }}
            />
          </div>

          <div className="max-w-[1400px] mx-auto px-4 md:px-6 relative z-10 grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-center">
            {/* Left: Taglines */}
            <div className="flex flex-col items-start text-left order-2 lg:order-1">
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
                  onClick={() => navigate(user ? '/snippets/new' : '/login')}
                  className="px-5 md:px-6 py-2.5 md:py-3 h-10 md:h-12 text-sm md:text-base font-medium rounded-full bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:opacity-90 transition-all active:scale-[0.98] cursor-pointer shadow-[0_4px_14px_0_rgba(0,0,0,0.1)]"
                >
                  Start Deploying
                </button>
                <button
                  type="button"
                  onClick={() => navigate(user ? '/dashboard' : '/login')}
                  className="px-5 md:px-6 py-2.5 md:py-3 h-10 md:h-12 text-sm md:text-base font-medium rounded-full bg-[var(--color-canvas)] text-[var(--color-ink)] border border-[var(--color-hairline)] hover:bg-[var(--color-canvas-soft-2)] transition-all active:scale-[0.98] cursor-pointer shadow-[0_2px_4px_rgba(0,0,0,0.02)]"
                >
                  View Documentation
                </button>
              </motion.div>
            </div>

            {/* Right: Code Snippets */}
            <motion.div
              custom={4}
              initial="hidden"
              animate={mounted ? "visible" : "hidden"}
              variants={staggerVariants}
              className="w-full order-1 lg:order-2"
              style={{ perspective: '2000px' }}
            >
              <motion.div
                animate={{ rotateX: [12, 8, 12], y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="bg-[#0d0d12]/90 backdrop-blur-xl rounded-xl overflow-hidden border border-white/10"
                style={{
                  boxShadow: `0px 24px 48px -12px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.1)`,
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Editor Header */}
                <div className="flex items-center gap-2 px-3 md:px-4 py-2.5 md:py-3 border-b border-white/10 bg-white/5">
                  <div className="flex gap-1.5">
                    <div className="size-2 md:size-2.5 rounded-full bg-[#ff5f56]" />
                    <div className="size-2 md:size-2.5 rounded-full bg-[#ffbd2e]" />
                    <div className="size-2 md:size-2.5 rounded-full bg-[#27c93f]" />
                  </div>
                  <div className="mx-auto flex items-center gap-2 px-2 md:px-3 py-1 bg-black/40 rounded-md text-[10px] md:text-[11px] text-[#888] font-mono border border-white/5">
                    <TerminalWindow className="size-2.5 md:size-3" /> fetch-snippets.ts
                  </div>
                </div>
                {/* Editor Body */}
                <div className="p-4 md:p-6 text-left overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-4 opacity-30 pointer-events-none">
                    <div className="w-[300px] h-[300px] bg-gradient-to-br from-[#00dfd8] to-[#7928ca] blur-[100px] rounded-full mix-blend-screen" />
                  </div>
                  <div className="flex font-mono text-[11px] md:text-[13px] leading-[1.6] relative z-10 overflow-x-auto">
                    <div className="text-[#444] select-none pr-3 md:pr-4 text-right flex flex-col">
                      <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span>
                    </div>
                    <pre className="text-[#e2e8f0] whitespace-pre">
<span className="text-[#ff7b72]">import</span> &#123; createClient &#125; <span className="text-[#ff7b72]">from</span> <span className="text-[#a5d6ff]">'@supabase/supabase-js'</span>;{'\n\n'}
<span className="text-[#ff7b72]">export async function</span> <span className="text-[#d2a8ff]">getUserSnippets</span>(userId: <span className="text-[#79c0ff]">string</span>) &#123;{'\n'}
{'  '}<span className="text-[#ff7b72]">const</span> &#123; data, error &#125; <span className="text-[#ff7b72]">= await</span> supabase{'\n'}
{'    '}.<span className="text-[#d2a8ff]">from</span>(<span className="text-[#a5d6ff]">'snippets'</span>){'\n'}
{'    '}.<span className="text-[#d2a8ff]">select</span>(<span className="text-[#a5d6ff]">'id, title, code, language'</span>){'\n'}
{'    '}.<span className="text-[#d2a8ff]">eq</span>(<span className="text-[#a5d6ff]">'user_id'</span>, userId);{'\n'}
{'  '}<span className="text-[#ff7b72]">return</span> data;{'\n'}
&#125;
                    </pre>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Polarity Flipped Section (Showcase Band Dark) */}
        <section id="templates" className="bg-[var(--color-primary)] text-[var(--color-on-primary)] py-16 md:py-24 border-y border-[var(--color-on-primary)]/10 relative overflow-hidden">
          {/* Subtle mesh in the dark section */}
          <div className="pointer-events-none absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-[#7928ca] to-transparent rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[#00dfd8] to-transparent rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3" />
          </div>

          <div className="max-w-[1400px] mx-auto px-4 md:px-6 relative z-10 grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-[-1.28px] mb-4 md:mb-6">
                A command center for your codebase.
              </h2>
              <p className="text-[var(--color-on-primary)]/60 text-base md:text-lg leading-relaxed mb-6 md:mb-8 max-w-md">
                Syntax highlighting for over 50 languages. Auto-detection, one-click copy, and seamless integrations with your existing tools.
              </p>
              
              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4">
                  <div className="size-8 rounded-full bg-[var(--color-on-primary)]/10 flex items-center justify-center shrink-0 border border-[var(--color-on-primary)]/10">
                    <CodeBlock weight="fill" className="size-4 text-[var(--color-on-primary)]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-1">Syntax Highlighting</h3>
                    <p className="text-sm text-[var(--color-on-primary)]/50">Native support for all major languages and frameworks.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="size-8 rounded-full bg-[var(--color-on-primary)]/10 flex items-center justify-center shrink-0 border border-[var(--color-on-primary)]/10">
                    <TerminalWindow weight="fill" className="size-4 text-[var(--color-on-primary)]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-1">Code Execution</h3>
                    <p className="text-sm text-[var(--color-on-primary)]/50">Run and test snippets safely in isolated environments.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Code Editor Mockup */}
            <div 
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
                className="p-6 font-mono text-[13px] leading-relaxed overflow-x-auto min-h-[220px] text-[#e2e8f0]"
                dangerouslySetInnerHTML={{ __html: highlightSyntax(snippets[activeSnippet].code) }}
              />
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
            </div>
          </div>
        </section>

        {/* Bento Grid */}
        <section id="features" className="py-16 md:py-32 bg-[var(--color-canvas-soft)]">
          <div className="max-w-[1400px] mx-auto px-4 md:px-6">
            <div className="mb-10 md:mb-16">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-[-1.28px] text-[var(--color-ink)] mb-3 md:mb-4">
                Everything you need to move faster.
              </h2>
              <p className="text-base md:text-lg text-[var(--color-body)] max-w-2xl">
                We've built a suite of tools designed specifically for the way engineers organize knowledge.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 md:gap-6">
              {/* Card 1: Large Feature */}
              <div 
                className="md:col-span-2 bg-[var(--color-canvas)] rounded-xl md:rounded-2xl p-6 md:p-8 lg:p-10 flex flex-col justify-between"
                style={{
                  boxShadow: `0px 2px 2px rgba(0,0,0,0.02), 0px 8px 8px -8px rgba(0,0,0,0.04), inset 0 0 0 1px var(--color-hairline)`
                }}
              >
                <div className="mb-12">
                  <div className="size-10 rounded-lg bg-[var(--color-canvas-soft)] border border-[var(--color-hairline)] flex items-center justify-center mb-6">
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
              </div>

              {/* Card 2: Small Feature */}
              <div 
                className="bg-[var(--color-canvas)] rounded-xl md:rounded-2xl p-6 md:p-8 flex flex-col"
                style={{
                  boxShadow: `0px 2px 2px rgba(0,0,0,0.02), 0px 8px 8px -8px rgba(0,0,0,0.04), inset 0 0 0 1px var(--color-hairline)`
                }}
              >
                <div className="size-8 md:size-10 rounded-lg bg-[var(--color-canvas-soft)] border border-[var(--color-hairline)] flex items-center justify-center mb-4 md:mb-6">
                  <MagnifyingGlass weight="duotone" className="size-4 md:size-5 text-[var(--color-ink)]" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-[var(--color-ink)] mb-2">Instant Search</h3>
                <p className="text-sm md:text-base text-[var(--color-body)]">Full-text search across titles, descriptions, and code. Find what you need in milliseconds, directly from the command palette.</p>
              </div>

              {/* Card 3: Small Feature */}
              <div 
                className="bg-[var(--color-canvas)] rounded-xl md:rounded-2xl p-6 md:p-8 flex flex-col"
                style={{
                  boxShadow: `0px 2px 2px rgba(0,0,0,0.02), 0px 8px 8px -8px rgba(0,0,0,0.04), inset 0 0 0 1px var(--color-hairline)`
                }}
              >
                <div className="size-8 md:size-10 rounded-lg bg-[var(--color-canvas-soft)] border border-[var(--color-hairline)] flex items-center justify-center mb-4 md:mb-6">
                  <ShareNetwork weight="duotone" className="size-4 md:size-5 text-[var(--color-ink)]" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-[var(--color-ink)] mb-2">Share Securely</h3>
                <p className="text-sm md:text-base text-[var(--color-body)]">Generate shareable links for any snippet. Export as raw text, formatted markdown, or an embedded gist.</p>
              </div>

              {/* Card 4: Medium Feature */}
              <div 
                className="md:col-span-2 bg-[#0070f3] rounded-xl md:rounded-2xl p-6 md:p-8 lg:p-10 flex flex-col justify-between text-white overflow-hidden relative"
                style={{
                  boxShadow: `0px 8px 16px -4px rgba(0,112,243,0.2), inset 0 0 0 1px rgba(255,255,255,0.1)`
                }}
              >
                {/* Decorative glow inside card */}
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />

                <div className="relative z-10 max-w-md">
                  <div className="size-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center mb-6 backdrop-blur-md">
                    <Palette weight="duotone" className="size-5 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Personalize Your Space</h3>
                  <p className="text-[#d3e5ff] mb-8">Make it yours. Choose your favorite themes, configure keyboard shortcuts, and adjust typography to match your editor.</p>
                  <button type="button" onClick={() => navigate('/settings')} className="px-5 py-2.5 bg-white text-[#0070f3] text-sm font-medium rounded-full hover:opacity-90 transition-opacity inline-flex items-center gap-2 w-fit shadow-md">
                    Explore Themes &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section id="docs" className="bg-[var(--color-canvas)] border-y border-[var(--color-hairline)]">
          <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-16 md:py-24 text-center">
            <h2 className="text-2xl md:text-3xl lg:text-5xl font-semibold tracking-[-1.28px] text-[var(--color-ink)] mb-4 md:mb-6">
              Ready to organize your code?
            </h2>
            <p className="text-base md:text-lg text-[var(--color-body)] mb-8 md:mb-10 max-w-xl mx-auto">
              Join thousands of developers who save hours every week by keeping their best code at their fingertips.
            </p>
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="px-6 md:px-8 py-3 md:py-4 h-12 md:h-14 text-sm md:text-lg font-medium rounded-full bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:opacity-90 transition-all active:scale-[0.98] cursor-pointer shadow-[0_4px_14px_0_rgba(0,0,0,0.1)]"
            >
              Start using SnippetVault for free
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[var(--color-canvas-soft)] pt-12 md:pt-20 pb-10">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-8 mb-12 md:mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="size-6 rounded-md bg-[var(--color-primary)] flex items-center justify-center">
                  <svg className="size-3 text-[var(--color-on-primary)]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold tracking-tight text-[var(--color-ink)]">SnippetVault</span>
              </div>
              <p className="text-sm text-[var(--color-body)] leading-relaxed max-w-xs mb-6">
                A modern platform to save, organize, and retrieve the code that matters to your workflow.
              </p>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-[var(--color-ink)] mb-5">Product</h4>
              <ul className="flex flex-col gap-3">
                <li><button onClick={() => navigate('/dashboard')} className="text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">Dashboard</button></li>
                <li><button onClick={() => navigate('/snippets')} className="text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">Snippets</button></li>
                <li><button onClick={() => navigate('/collections')} className="text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">Collections</button></li>
                <li><button type="button" onClick={() => navigate('/integrations')} className="text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">Integrations</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-[var(--color-ink)] mb-5">Resources</h4>
              <ul className="flex flex-col gap-3">
                <li><button type="button" onClick={() => navigate('/docs')} className="text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">Documentation</button></li>
                <li><button type="button" onClick={() => navigate('/api-docs')} className="text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">API Reference</button></li>
                <li><button type="button" onClick={() => navigate('/blog')} className="text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">Blog</button></li>
                <li><button type="button" onClick={() => navigate('/community')} className="text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">Community</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-medium text-[var(--color-ink)] mb-5">Company</h4>
              <ul className="flex flex-col gap-3">
                <li><button type="button" onClick={() => navigate('/about')} className="text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">About</button></li>
                <li><button type="button" onClick={() => navigate('/legal')} className="text-sm text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">Legal</button></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-[var(--color-hairline)] flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="text-sm text-[var(--color-mute)]">&copy; {new Date().getFullYear()} SnippetVault. All rights reserved.</span>
            <div className="flex items-center gap-6">
              <button type="button" onClick={() => navigate('/privacy')} className="text-sm text-[var(--color-mute)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">Privacy Policy</button>
              <button type="button" onClick={() => navigate('/terms')} className="text-sm text-[var(--color-mute)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}