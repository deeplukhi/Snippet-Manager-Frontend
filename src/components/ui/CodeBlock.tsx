interface CodeBlockProps {
  code: string;
  language?: string;
  maxLines?: number;
  showLineNumbers?: boolean;
}

export function CodeBlock({ code, language, maxLines, showLineNumbers = true }: CodeBlockProps) {
  const lines = code.split('\n');
  const displayLines = maxLines ? lines.slice(0, maxLines) : lines;

  return (
    <div className="relative group">
      {language && (
        <div className="absolute top-0 right-0 px-3 py-1 text-[11px] font-mono text-[#666673] bg-[#0c0c12]/90 rounded-bl-xl rounded-tr-xl border-l border-b border-[#2a2a3a]/30">
          {language}
        </div>
      )}
      <div className="bg-[#0c0c12] rounded-xl overflow-x-auto border border-[#2a2a3a]/30">
        <pre className="p-4 text-sm leading-6">
          <code className="font-mono text-[#ededf2]">
            {displayLines.map((line, i) => (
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
