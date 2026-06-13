export const queryKeys = {
  snippets: {
    all: ['snippets'] as const,
    list: (params?: Record<string, unknown>) => ['snippets', 'list', params] as const,
    detail: (id: string) => ['snippets', 'detail', id] as const,
    search: (params?: Record<string, unknown>) => ['snippets', 'search', params] as const,
  },
  tags: {
    all: ['tags'] as const,
    list: () => ['tags', 'list'] as const,
  },
  collections: {
    all: ['collections'] as const,
    list: () => ['collections', 'list'] as const,
  },
};
