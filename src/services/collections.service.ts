import api from '@/lib/axios';
import type { ApiResponse, Collection } from '@/types';

export const collectionsService = {
  async list(): Promise<ApiResponse<Collection[]>> {
    const res = await api.get<ApiResponse<Collection[]>>('/collections');
    return res.data;
  },

  async create(name: string, description?: string): Promise<ApiResponse<Collection>> {
    const res = await api.post<ApiResponse<Collection>>('/collections', { name, description });
    return res.data;
  },

  async update(id: string, data: { name?: string; description?: string }): Promise<ApiResponse<Collection>> {
    const res = await api.patch<ApiResponse<Collection>>(`/collections/${id}`, data);
    return res.data;
  },

  async delete(id: string): Promise<ApiResponse<null>> {
    const res = await api.delete<ApiResponse<null>>(`/collections/${id}`);
    return res.data;
  },
};
