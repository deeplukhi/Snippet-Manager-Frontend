import type { ReactElement } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Landing } from '@/pages/Landing';
import { Dashboard } from '@/pages/snippets/Dashboard';
import { NewSnippet } from '@/pages/snippets/NewSnippet';
import { SearchSnippets } from '@/pages/snippets/SearchSnippets';
import { SnippetDetail } from '@/pages/snippets/SnippetDetail';
import { Settings } from '@/pages/snippets/Settings';
import { TagsPage } from '@/pages/tags/TagsPage';
import { CollectionList } from '@/pages/collections/CollectionList';
import { CollectionDetail } from '@/pages/collections/CollectionDetail';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/snippets/new" element={<NewSnippet />} />
          <Route path="/snippets/:id" element={<SnippetDetail />} />
          <Route path="/search" element={<SearchSnippets />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/tags" element={<TagsPage />} />
          <Route path="/collections" element={<CollectionList />} />
          <Route path="/collections/:id" element={<CollectionDetail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
