export interface Snippet {
  id: string;
  title: string;
  description: string | null;
  code: string;
  language: string;
  createdAt: string;
  updatedAt: string;
  tags: Tag[];
  collections: Collection[];
}

export interface Tag {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  snippetCount: number;
}

export interface Collection {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  snippetCount: number;
}

export interface SnippetShare {
  token: string;
  url: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface CreateSnippetInput {
  title: string;
  code: string;
  language: string;
  description?: string;
  tagIds?: string[];
  collectionIds?: string[];
}

export interface UpdateSnippetInput {
  title?: string;
  code?: string;
  language?: string;
  description?: string;
  tagIds?: string[];
  collectionIds?: string[];
}

export interface SnippetListParams {
  page?: number;
  limit?: number;
  search?: string;
  language?: string;
  tagId?: string;
  collectionId?: string;
}

export interface UserProfile {
  id: string;
  firebaseUid: string;
  email: string;
  name: string | null;
  avatar: string | null;
}

export interface SearchSnippetParams {
  q?: string;
  tagId?: string;
  collectionId?: string;
  dateFrom?: string;
  exactMatch?: boolean;
  page?: number;
  limit?: number;
}
