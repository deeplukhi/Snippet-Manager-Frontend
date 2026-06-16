import { useRef, useCallback } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import { useTheme } from '@/contexts/ThemeContext';
import { formatCode } from '@/lib/format-code';

const languageMap: Record<string, string> = {
  'typescript': 'typescript',
  'javascript': 'javascript',
  'python': 'python',
  'go': 'go',
  'rust': 'rust',
  'html/css': 'html',
  'html': 'html',
  'css': 'css',
  'sql': 'sql',
  'json': 'json',
  'markdown': 'markdown',
  'yaml': 'yaml',
  'bash': 'shell',
  'shell': 'shell',
  'jsx': 'javascript',
  'tsx': 'typescript',
};

const supportedLanguages = [
  'TypeScript', 'JavaScript', 'Python', 'Go', 'Rust', 'HTML/CSS', 'SQL',
  'JSON', 'Markdown', 'YAML', 'Bash', 'CSS',
];

interface SnippetEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: string;
  error?: string;
  label?: string;
  height?: string;
}

export function SnippetEditor({ value, onChange, language, error, label = 'Code *', height = '400px' }: SnippetEditorProps) {
  const { theme } = useTheme();
  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);
  const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  const monacoLanguage = languageMap[language.toLowerCase()] ?? 'plaintext';

  const handleEditorDidMount: OnMount = (editor) => {
    editorRef.current = editor;
    editor.focus();
  };

  const handleFormat = useCallback(async () => {
    const currentCode = editorRef.current?.getValue() ?? value;
    const formatted = await formatCode(currentCode, language);
    if (formatted !== currentCode) {
      editorRef.current?.setValue(formatted);
      onChange(formatted);
    }
  }, [value, language, onChange]);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        {label && <label className="text-[12px] font-mono text-body uppercase tracking-wider">{label}</label>}
        <button
          type="button"
          onClick={handleFormat}
          className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-mono text-body hover:text-ink bg-canvas border border-hairline rounded-sm hover:bg-canvas-soft-2 transition-all duration-200 cursor-pointer"
        >
          <svg className="size-3" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.333 6l-2.667 4 2.667 4H20l-2.667-4L20 6h-1.667zm-12.666 12l2.667-4-2.667-4H4l2.667 4L4 18h1.667zM11 10h2v4h-2v-4zm-2 0H7v4h2v-4zm8 0h-2v4h2v-4z" />
          </svg>
          Format Code
        </button>
      </div>
      <div className={`border ${error ? 'border-error' : 'border-hairline'} rounded-sm overflow-hidden transition-colors duration-200`}>
        <Editor
          height={height}
          language={monacoLanguage}
          value={value}
          onChange={(val) => onChange(val ?? '')}
          theme={isDark ? 'vs-dark' : 'light'}
          loading={
            <div className="flex items-center justify-center h-full bg-canvas">
              <svg className="animate-spin size-6 text-primary" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </div>
          }
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
            lineNumbers: 'on',
            autoClosingBrackets: 'always',
            autoClosingQuotes: 'always',
            autoIndent: 'full',
            bracketPairColorization: { enabled: true },
            folding: true,
            foldingStrategy: 'indentation',
            renderLineHighlight: 'line',
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            tabSize: 2,
            smoothScrolling: true,
            cursorBlinking: 'smooth',
            cursorSmoothCaretAnimation: 'on',
            formatOnPaste: true,
            formatOnType: true,
            suggestOnTriggerCharacters: true,
            acceptSuggestionOnEnter: 'on',
            quickSuggestions: true,
            padding: { top: 12 },
          }}
        />
      </div>
      {error && <span className="text-xs text-error">{error}</span>}
    </div>
  );
}

export { supportedLanguages };
