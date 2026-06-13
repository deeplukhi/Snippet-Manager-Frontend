import api from '@/lib/axios';
import type {
  ApiResponse,
  CreateSnippetInput,
  PaginatedResponse,
  SearchSnippetParams,
  Snippet,
  SnippetListParams,
  SnippetShare,
  UpdateSnippetInput,
} from '@/types';

export const snippetsService = {
  async list(params?: SnippetListParams): Promise<PaginatedResponse<Snippet>> {
    const res = await api.get<PaginatedResponse<Snippet>>('/snippets', { params });
    return res.data;
  },

  async search(params: SearchSnippetParams): Promise<PaginatedResponse<Snippet>> {
    const res = await api.get<PaginatedResponse<Snippet>>('/snippets/search', { params });
    return res.data;
  },

  async getById(id: string): Promise<ApiResponse<Snippet>> {
    const res = await api.get<ApiResponse<Snippet>>(`/snippets/${id}`);
    return res.data;
  },

  async create(data: CreateSnippetInput): Promise<ApiResponse<Snippet>> {
    const res = await api.post<ApiResponse<Snippet>>('/snippets', data);
    return res.data;
  },

  async update(id: string, data: UpdateSnippetInput): Promise<ApiResponse<Snippet>> {
    const res = await api.patch<ApiResponse<Snippet>>(`/snippets/${id}`, data);
    return res.data;
  },

  async delete(id: string): Promise<ApiResponse<null>> {
    const res = await api.delete<ApiResponse<null>>(`/snippets/${id}`);
    return res.data;
  },

  async share(id: string): Promise<ApiResponse<SnippetShare>> {
    const res = await api.get<ApiResponse<SnippetShare>>(`/snippets/${id}/share`);
    return res.data;
  },

  getExportUrl(id: string, format: 'markdown' | 'raw' = 'markdown'): string {
    return `/api/v1/snippets/${id}/export?format=${format}`;
  },
};
