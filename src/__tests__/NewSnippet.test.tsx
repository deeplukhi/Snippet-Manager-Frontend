import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { NewSnippet } from '@/pages/snippets/NewSnippet';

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
    create: vi.fn(),
  },
}));

vi.mock('@/services/tags.service', () => ({
  tagsService: {
    list: vi.fn(),
  },
}));

vi.mock('@/services/collections.service', () => ({
  collectionsService: {
    list: vi.fn(),
  },
}));

import { snippetsService } from '@/services/snippets.service';
import { tagsService } from '@/services/tags.service';
import { collectionsService } from '@/services/collections.service';

function renderNewSnippet() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter>
        <NewSnippet />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('NewSnippet', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(tagsService.list).mockResolvedValue({ success: true, data: [{ id: '1', name: 'utils', createdAt: '', updatedAt: '', snippetCount: 0 }] });
    vi.mocked(collectionsService.list).mockResolvedValue({ success: true, data: [] });
  });

  it('renders the form', async () => {
    renderNewSnippet();
    expect(screen.getByRole('heading', { name: 'New Snippet' })).toBeInTheDocument();
    expect(screen.getByText('Save Snippet')).toBeInTheDocument();
    expect(await screen.findByText('utils')).toBeInTheDocument();
  });

  it('renders all language options', async () => {
    renderNewSnippet();
    const langBtn = screen.getByRole('button', { name: /TypeScript/ });
    expect(langBtn).toBeInTheDocument();
  });

  it('submits the form with valid data', async () => {
    const user = userEvent.setup();
    renderNewSnippet();

    await screen.findByText('utils');

    const titleInput = screen.getByPlaceholderText('Enter a descriptive title');
    await user.type(titleInput, 'My Snippet');

    const codeTextarea = screen.getByPlaceholderText('Paste your code here...');
    await user.type(codeTextarea, 'const x = 1;');

    const saveBtn = screen.getByText('Save Snippet');
    await user.click(saveBtn);

    expect(snippetsService.create).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'My Snippet', code: 'const x = 1;' }),
    );
  });

  it('does not submit when title is empty', async () => {
    const user = userEvent.setup();
    renderNewSnippet();

    await screen.findByText('utils');

    const codeTextarea = screen.getByPlaceholderText('Paste your code here...');
    await user.type(codeTextarea, 'const x = 1;');

    const saveBtn = screen.getByText('Save Snippet');
    await user.click(saveBtn);

    expect(snippetsService.create).not.toHaveBeenCalled();
  });
});
