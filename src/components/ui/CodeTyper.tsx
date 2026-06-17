import { useEffect, useRef, useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { useHighlight } from '@/lib/useHighlight';
import type { ThemedToken } from 'shiki';

interface SnippetDef {
  code: string;
  language: string;
  label?: string;
}

interface CodeTyperProps {
  snippets: SnippetDef[];
  typeSpeed?: number;
  loop?: boolean;
}

function renderToken(token: ThemedToken, key: number) {
  const style: React.CSSProperties = {};
  if (token.color) style.color = token.color;
  if (token.fontStyle) {
    if (token.fontStyle & 1) style.fontStyle = 'italic';
    if (token.fontStyle & 2) style.fontWeight = 'bold';
    if (token.fontStyle & 4) style.textDecoration = 'underline';
  }
  return <span key={key} style={style}>{token.content}</span>;
}

export function CodeTyper({
  snippets,
  typeSpeed = 30,
  loop = true,
}: CodeTyperProps) {
  const [tabIdx, setTabIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [finished, setFinished] = useState(false);

  const snippet = snippets[tabIdx % snippets.length];
  const code = snippet.code;
  const typed = code.slice(0, charIdx);

  const lineCount = useMemo(() => {
    const n = typed.split('\n').length;
    return Math.max(1, n);
  }, [typed]);

  const { tokens, isReady } = useHighlight(typed, snippet.language);

  const codeRef = useRef(code);
  const tabRef = useRef(tabIdx);
  const charRef = useRef(charIdx);
  codeRef.current = code;
  tabRef.current = tabIdx;
  charRef.current = charIdx;

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [charIdx, tabIdx]);

  useEffect(() => {
    if (finished) return;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const currentCode = codeRef.current;

      if (charRef.current < currentCode.length) {
        setCharIdx(charRef.current + 1);
        timer = setTimeout(tick, typeSpeed);
      } else {
        const next = (tabRef.current + 1) % snippets.length;
        if (next === 0 && !loop) {
          setFinished(true);
          return;
        }
        timer = setTimeout(() => {
          setCharIdx(0);
          setTabIdx(next);
        }, 1800);
      }
    };

    timer = setTimeout(tick, typeSpeed);
    return () => clearTimeout(timer);
  }, [tabIdx, finished]);

  const lastLine = typed.split('\n').length;

  return (
    <div className="space-y-0">
      {/* Tab strip */}
      <div className="flex items-center gap-1 px-4 md:px-6 pt-3 pb-0">
        {snippets.map((s, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              setTabIdx(i);
              setCharIdx(0);
              setFinished(false);
            }}
            className={`
              relative px-2.5 py-1 text-[11px] font-mono rounded-md transition-colors
              ${i === tabIdx
                ? 'text-white bg-white/10'
                : 'text-[#666] hover:text-[#aaa] hover:bg-white/5'
              }
            `}
          >
            {s.label || 'untitled'}
            {i === tabIdx && (
              <motion.span
                layoutId="activeTab"
                className="absolute inset-0 rounded-md border border-white/10"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-[#34d399]" />
          <span className="text-[10px] font-mono text-[#555]">{snippet.language}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="px-4 md:px-6 pt-2 pb-0">
        <div className="h-px bg-gradient-to-r from-white/10 via-white/5 to-transparent" />
      </div>

      {/* Code area */}
      <div className="relative">
        <div className="absolute top-0 left-0 right-0 h-6 bg-gradient-to-b from-black/30 to-transparent pointer-events-none z-10" />
        <div
          ref={scrollRef}
          className="editor-scrollbar max-h-[340px] overflow-y-auto scroll-smooth"
        >
          <div className="flex px-4 md:px-6 pt-3 pb-2">
            <div className="text-[#444] select-none text-right font-mono text-[11px] md:text-[13px] leading-[1.7] pr-3 md:pr-4 min-w-[2ch] tabular-nums">
              {Array.from({ length: lineCount }, (_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <motion.pre
              key={tabIdx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="font-mono text-[11px] md:text-[13px] leading-[1.7] text-[#e2e8f0] whitespace-pre flex-1 min-w-0"
            >
              {isReady && typed
                ? tokens.map((line, i) => (
                    <span key={i} className="flex">
                      {line.length === 0 ? (
                        <span className="whitespace-pre"> </span>
                      ) : (
                        line.map((t, j) => renderToken(t, j))
                      )}
                    </span>
                  ))
                : typed.split('\n').map((line, i) => (
                    <span key={i} className="flex whitespace-pre">
                      {line || ' '}
                    </span>
                  ))}
              {!finished && (
                <span className="inline-block w-[0.55em] h-[1.15em] bg-[#e2e8f0] align-middle ml-0.5 motion-safe:animate-[blink_0.8s_step-end_infinite]" />
              )}
            </motion.pre>
          </div>
        </div>
      </div>

      {/* Footer strip */}
      <div className="flex items-center justify-between px-4 md:px-6 py-2.5 border-t border-white/5 text-[10px] font-mono text-[#555]">
        <span>{lastLine} lines</span>
      </div>
    </div>
  );
}
