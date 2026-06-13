import api from '@/lib/axios';
import type { ApiResponse, Tag } from '@/types';

export const tagsService = {
  async list(): Promise<ApiResponse<Tag[]>> {
    const res = await api.get<ApiResponse<Tag[]>>('/tags');
    return res.data;
  },

  async create(name: string): Promise<ApiResponse<Tag>> {
    const res = await api.post<ApiResponse<Tag>>('/tags', { name });
    return res.data;
  },

  async delete(id: string): Promise<ApiResponse<null>> {
    const res = await api.delete<ApiResponse<null>>(`/tags/${id}`);
    return res.data;
  },
};
