import api from '@/lib/axios';
import type { ApiResponse, SnippetShare } from '@/types';

export const exportService = {
  getExportUrl(id: string, format: 'markdown' | 'raw' = 'markdown'): string {
    return `/snippets/${id}/export?format=${format}`;
  },

  async downloadSnippet(id: string, format: 'markdown' | 'raw' = 'markdown'): Promise<void> {
    const url = this.getExportUrl(id, format);
    const res = await api.get(url, { responseType: 'blob' });
    const blob = new Blob([res.data]);
    const blobUrl = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    const contentDisposition = res.headers['content-disposition'];
    const match = contentDisposition?.match(/filename="?([^"]+)"?/);
    a.download = match ? match[1] : `snippet-${id}.${format === 'markdown' ? 'md' : 'txt'}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(blobUrl);
  },

  async shareSnippet(id: string): Promise<ApiResponse<SnippetShare>> {
    const res = await api.get<ApiResponse<SnippetShare>>(`/snippets/${id}/share`);
    return res.data;
  },

  async copyShareLink(id: string): Promise<string> {
    const res = await this.shareSnippet(id);
    const shareUrl = `${window.location.origin}/share/${res.data.token}`;
    await navigator.clipboard.writeText(shareUrl);
    return shareUrl;
  },
};
