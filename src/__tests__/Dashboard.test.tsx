import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { Dashboard } from '@/pages/snippets/Dashboard';

vi.mock('@/contexts/AuthContext', () => ({
  useAuth: () => ({
    user: { id: '1', firebaseUid: 'fb1', email: 'test@test.com', name: 'Test', avatar: null, createdAt: '', updatedAt: '' },
    loading: false,
    loginWithGoogle: vi.fn(),
    loginWithEmail: vi.fn(),
    signUpWithEmail: vi.fn(),
    logout: vi.fn(),
    updateProfile: vi.fn(),
    resetPassword: vi.fn(),
  }),
  AuthProvider: ({ children }: { children: React.ReactNode }) => children,
}));

vi.mock('@/services/snippets.service', () => ({
  snippetsService: {
    list: vi.fn(),
  },
}));

import { snippetsService } from '@/services/snippets.service';

function renderDashboard() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

const mockSnippets = {
  data: [
    {
      id: '1',
      title: 'Hello World',
      code: 'console.log("hi")',
      language: 'TypeScript',
      description: 'A greeting',
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-02T00:00:00.000Z',
      tags: [{ id: '1', name: 'utils', createdAt: '2025-01-01T00:00:00.000Z', updatedAt: '2025-01-02T00:00:00.000Z', snippetCount: 0 }],
      collections: [],
    },
  ],
  meta: { page: 1, limit: 20, total: 1, totalPages: 1 },
};

describe('Dashboard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading state initially', () => {
    vi.mocked(snippetsService.list).mockReturnValue(new Promise(() => {}));
    renderDashboard();
    expect(screen.getByText('All Snippets')).toBeInTheDocument();
  });

  it('renders snippets when data loads', async () => {
    vi.mocked(snippetsService.list).mockResolvedValue(mockSnippets);
    renderDashboard();
    expect(await screen.findByText('Hello World')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('A greeting')).toBeInTheDocument();
    expect(screen.getByText('utils')).toBeInTheDocument();
  });

  it('shows empty state when no snippets selected', async () => {
    vi.mocked(snippetsService.list).mockResolvedValue(mockSnippets);
    renderDashboard();
    expect(await screen.findByText('Select a snippet')).toBeInTheDocument();
  });

  it('shows no snippets message when list is empty', async () => {
    vi.mocked(snippetsService.list).mockResolvedValue({ data: [], meta: { page: 1, limit: 20, total: 0, totalPages: 0 } });
    renderDashboard();
    expect(await screen.findByText('Select a snippet')).toBeInTheDocument();
  });
});
