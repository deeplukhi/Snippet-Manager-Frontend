import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Components } from 'react-markdown';

interface MarkdownPreviewProps {
  content: string;
}

const components: Components = {
  code: ({ className, children, ...props }) => {
    const isInline = !className;
    if (isInline) {
      return (
        <code className="px-1.5 py-0.5 rounded bg-[#1a1a2e] text-[#e2e8f0] text-sm font-mono" {...props}>
          {children}
        </code>
      );
    }
    const lang = className?.replace('language-', '') || '';
    return (
      <div className="relative group">
        {lang && (
          <div className="absolute top-0 right-0 px-3 py-1 text-[11px] font-mono text-[#666673] bg-[#0c0c12]/90 rounded-bl-xl rounded-tr-xl border-l border-b border-[#2a2a3a]/30">
            {lang}
          </div>
        )}
        <pre className="bg-[#0c0c12] rounded-xl overflow-x-auto border border-[#2a2a3a]/30 p-4 text-sm leading-6">
          <code className="font-mono text-[#e2e8f0]" {...props}>
            {children}
          </code>
        </pre>
      </div>
    );
  },
  a: ({ children, href, ...props }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline hover:opacity-80 transition-opacity" {...props}>
      {children}
    </a>
  ),
  h1: ({ children, ...props }) => <h1 className="text-xl font-semibold text-ink mt-6 mb-3 border-b border-hairline pb-2" {...props}>{children}</h1>,
  h2: ({ children, ...props }) => <h2 className="text-lg font-semibold text-ink mt-5 mb-2" {...props}>{children}</h2>,
  h3: ({ children, ...props }) => <h3 className="text-base font-semibold text-ink mt-4 mb-2" {...props}>{children}</h3>,
  p: ({ children, ...props }) => <p className="text-sm text-body leading-relaxed mb-4" {...props}>{children}</p>,
  ul: ({ children, ...props }) => <ul className="list-disc list-inside text-sm text-body space-y-1 mb-4" {...props}>{children}</ul>,
  ol: ({ children, ...props }) => <ol className="list-decimal list-inside text-sm text-body space-y-1 mb-4" {...props}>{children}</ol>,
  li: ({ children, ...props }) => <li className="text-sm text-body" {...props}>{children}</li>,
  blockquote: ({ children, ...props }) => (
    <blockquote className="border-l-4 border-primary/40 pl-4 py-1 my-4 text-sm text-body italic bg-canvas-soft rounded-r-sm" {...props}>
      {children}
    </blockquote>
  ),
  hr: () => <hr className="border-hairline my-6" />,
  table: ({ children, ...props }) => (
    <div className="overflow-x-auto my-4">
      <table className="w-full border-collapse text-sm" {...props}>{children}</table>
    </div>
  ),
  th: ({ children, ...props }) => <th className="border border-hairline px-3 py-2 bg-canvas-soft-2 text-ink font-medium text-left" {...props}>{children}</th>,
  td: ({ children, ...props }) => <td className="border border-hairline px-3 py-2 text-body" {...props}>{children}</td>,
  img: ({ src, alt, ...props }) => (
    <img src={src} alt={alt || ''} className="max-w-full rounded-lg my-4" loading="lazy" {...props} />
  ),
};

export function MarkdownPreview({ content }: MarkdownPreviewProps) {
  return (
    <div className="markdown-preview">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
