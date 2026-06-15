import api from '@/lib/axios';
import type { ApiResponse, UserProfile } from '@/types';

export const authService = {
  async updateProfile(data: { name?: string; avatar?: string }): Promise<ApiResponse<UserProfile>> {
    const res = await api.put<ApiResponse<UserProfile>>('/auth/profile', data);
    return res.data;
  },
};
