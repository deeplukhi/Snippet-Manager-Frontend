import { useEffect, useState, useRef } from 'react';
import {
  createHighlighter,
  type Highlighter,
  type ThemedToken,
} from 'shiki';

const LANG_MAP: Record<string, string> = {
  typescript: 'typescript',
  javascript: 'javascript',
  python: 'python',
  go: 'go',
  rust: 'rust',
  sql: 'sql',
  html: 'html',
  css: 'css',
  jsx: 'jsx',
  tsx: 'tsx',
  json: 'json',
  bash: 'bash',
  shell: 'shell',
  yaml: 'yaml',
  markdown: 'markdown',
  text: 'text',
};

function mapLanguage(language?: string): string {
  if (!language) return 'text';
  const key = language.trim().toLowerCase();
  if (key === 'html/css') return 'html';
  return LANG_MAP[key] ?? 'text';
}

let highlighterInstance: Highlighter | null = null;
let highlighterPromise: Promise<Highlighter> | null = null;

function getHighlighter(): Promise<Highlighter> {
  if (highlighterInstance) return Promise.resolve(highlighterInstance);
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ['github-dark'],
      langs: [
        'typescript',
        'javascript',
        'python',
        'go',
        'rust',
        'sql',
        'html',
        'css',
        'jsx',
        'tsx',
        'json',
        'bash',
        'yaml',
        'markdown',
        'text',
      ],
    }).then((hl) => {
      highlighterInstance = hl;
      return hl;
    });
  }
  return highlighterPromise;
}

export interface HighlightResult {
  tokens: ThemedToken[][];
  lang: string;
  isReady: boolean;
}

export function useHighlight(code: string, language?: string): HighlightResult {
  const [state, setState] = useState<HighlightResult>({
    tokens: [],
    lang: 'text',
    isReady: false,
  });
  const lang = mapLanguage(language);
  const lastCodeRef = useRef('');
  const lastLangRef = useRef('');

  useEffect(() => {
    if (code === lastCodeRef.current && lang === lastLangRef.current) return;
    lastCodeRef.current = code;
    lastLangRef.current = lang;

    let cancelled = false;

    async function highlight() {
      try {
        const highlighter = await getHighlighter();
        if (cancelled) return;

        const { tokens } = highlighter.codeToTokens(code, {
          lang: lang as any,
          theme: 'github-dark',
        });
        if (!cancelled) {
          setState({ tokens, lang, isReady: true });
        }
      } catch {
        if (!cancelled) {
          setState({ tokens: [], lang: 'text', isReady: false });
        }
      }
    }

    highlight();
    return () => {
      cancelled = true;
    };
  }, [code, lang]);

  return state;
}

export { mapLanguage, getHighlighter };
