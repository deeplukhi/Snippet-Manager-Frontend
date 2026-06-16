import prettier from 'prettier/standalone';
import babelParser from 'prettier/parser-babel';
import typescriptParser from 'prettier/parser-typescript';
import htmlParser from 'prettier/parser-html';
import postcssParser from 'prettier/parser-postcss';
import markdownParser from 'prettier/parser-markdown';

const langToParser: Record<string, { parser: string; plugins: any[] }> = {
  typescript: { parser: 'typescript', plugins: [typescriptParser] },
  javascript: { parser: 'babel', plugins: [babelParser] },
  jsx: { parser: 'babel', plugins: [babelParser] },
  tsx: { parser: 'typescript', plugins: [typescriptParser] },
  html: { parser: 'html', plugins: [htmlParser] },
  css: { parser: 'css', plugins: [postcssParser] },
  scss: { parser: 'scss', plugins: [postcssParser] },
  less: { parser: 'less', plugins: [postcssParser] },
  json: { parser: 'json', plugins: [typescriptParser] },
  json5: { parser: 'json5', plugins: [typescriptParser] },
  markdown: { parser: 'markdown', plugins: [markdownParser] },
  mdx: { parser: 'mdx', plugins: [markdownParser] },
  yaml: { parser: 'yaml', plugins: [typescriptParser] },
};

export async function formatCode(code: string, language: string): Promise<string> {
  const langKey = language.toLowerCase().replace(/\/css$/, '');
  const config = langToParser[langKey];

  if (config) {
    try {
      const result = await prettier.format(code, {
        parser: config.parser as any,
        plugins: config.plugins,
        semi: true,
        singleQuote: true,
        tabWidth: langKey === 'python' || langKey === 'go' || langKey === 'rust' ? 4 : 2,
        trailingComma: 'all',
        printWidth: 100,
      });
      return result;
    } catch {
    }
  }

  if (langKey === 'python' || langKey === 'go' || langKey === 'rust') {
    return basicFormat(code);
  }

  return basicFormat(code);
}

function basicFormat(code: string): string {
  const lines = code.split('\n');
  const formatted: string[] = [];
  let prevEmpty = false;

  for (const raw of lines) {
    const trimmed = raw.trimEnd();

    if (trimmed === '') {
      if (!prevEmpty) {
        formatted.push('');
        prevEmpty = true;
      }
      continue;
    }

    formatted.push(trimmed);
    prevEmpty = false;
  }

  while (formatted.length > 0 && formatted[formatted.length - 1] === '') {
    formatted.pop();
  }

  return formatted.join('\n') + '\n';
}
