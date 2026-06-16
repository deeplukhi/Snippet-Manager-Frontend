import { useHighlight } from '@/lib/useHighlight';
import type { ThemedToken } from 'shiki';

interface CodeBlockProps {
  code: string;
  language?: string;
  maxLines?: number;
  showLineNumbers?: boolean;
}

function renderToken(token: ThemedToken, key: number) {
  const style: React.CSSProperties = {};
  if (token.color) style.color = token.color;
  if (token.fontStyle) {
    if (token.fontStyle & 1) style.fontStyle = 'italic';
    if (token.fontStyle & 2) style.fontWeight = 'bold';
    if (token.fontStyle & 4) style.textDecoration = 'underline';
  }
  return (
    <span key={key} style={style} className="whitespace-pre">
      {token.content}
    </span>
  );
}

function renderLine(tokens: ThemedToken[]) {
  if (tokens.length === 0) {
    return <span className="whitespace-pre"> </span>;
  }
  return <>{tokens.map((t, j) => renderToken(t, j))}</>;
}

export function CodeBlock({ code, language, maxLines, showLineNumbers = true }: CodeBlockProps) {
  const displayCode = maxLines
    ? code.split('\n').slice(0, maxLines).join('\n')
    : code;

  const { tokens, isReady } = useHighlight(displayCode, language);

  return (
    <div className="relative group">
      {language && (
        <div className="absolute top-0 right-0 px-3 py-1 text-[11px] font-mono text-[#666673] bg-[#0c0c12]/90 rounded-bl-xl rounded-tr-xl border-l border-b border-[#2a2a3a]/30">
          {language}
        </div>
      )}
      <div className="bg-[#0c0c12] rounded-xl overflow-x-auto border border-[#2a2a3a]/30">
        <pre className="p-4 text-sm leading-6">
          <code className="font-mono">
            {isReady
              ? tokens.map((line, i) => (
                  <span key={i} className="flex">
                    {showLineNumbers && (
                      <span className="text-[#666673] select-none mr-4 text-right min-w-[2ch] tabular-nums">
                        {i + 1}
                      </span>
                    )}
                    {renderLine(line)}
                  </span>
                ))
              : displayCode.split('\n').map((line, i) => (
                  <span key={i} className="flex">
                    {showLineNumbers && (
                      <span className="text-[#666673] select-none mr-4 text-right min-w-[2ch] tabular-nums">
                        {i + 1}
                      </span>
                    )}
                    <span className="whitespace-pre">{line || ' '}</span>
                  </span>
                ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
