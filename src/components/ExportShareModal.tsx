import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { exportService } from '@/services/export.service';

interface ExportShareModalProps {
  open: boolean;
  onClose: () => void;
  snippetId: string;
}

export function ExportShareModal({ open, onClose, snippetId }: ExportShareModalProps) {
  const [format, setFormat] = useState<'markdown' | 'raw'>('markdown');
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await exportService.downloadSnippet(snippetId, format);
    } catch {
      // handled by interceptor
    }
    setDownloading(false);
  };

  const handleCopyLink = async () => {
    try {
      await exportService.copyShareLink(snippetId);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // handled by interceptor
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Export & Share">
      <div className="space-y-5">
        <div>
          <label className="text-xs font-semibold text-[#94949e] uppercase tracking-wider mb-2 block">
            Export Format
          </label>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value as 'markdown' | 'raw')}
            className="w-full bg-[#0c0c12] border border-[#2a2a3a] rounded-xl px-3 py-2.5 text-sm text-[#ededf2] focus:outline-none focus:border-[#818cf8] focus:ring-1 focus:ring-[#818cf8]/30 appearance-none cursor-pointer transition-all duration-200"
          >
            <option value="raw">Raw (.txt)</option>
            <option value="markdown">Markdown (.md)</option>
          </select>
        </div>

        <div className="flex flex-col gap-3">
          <Button
            onClick={handleDownload}
            loading={downloading}
            icon={
              <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
              </svg>
            }
          >
            Download Snippet
          </Button>

          <Button
            variant={copied ? 'primary' : 'secondary'}
            onClick={handleCopyLink}
            icon={
              <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                <path d={copied
                  ? 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z'
                  : 'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z'}
                />
              </svg>
            }
          >
            {copied ? 'Link copied!' : 'Copy Share Link'}
          </Button>
        </div>

        {copied && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#34d399] text-[#0c0c12] px-4 py-2.5 rounded-xl text-sm font-medium shadow-lg flex items-center gap-2 z-[60]">
            <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
            Link copied to clipboard!
          </div>
        )}
      </div>
    </Modal>
  );
}
