import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname === '/dashboard') return;
    const main = document.querySelector('main');
    if (main) main.scrollTo(0, 0); else window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { Landing } from '@/pages/Landing';
import { Login } from '@/pages/auth/Login';
import { Signup } from '@/pages/auth/Signup';
import { ForgotPassword } from '@/pages/auth/ForgotPassword';
import { Profile } from '@/pages/profile/Profile';
import { Dashboard } from '@/pages/snippets/Dashboard';
import { NewSnippet } from '@/pages/snippets/NewSnippet';
import { SearchSnippets } from '@/pages/snippets/SearchSnippets';
import { SnippetDetail } from '@/pages/snippets/SnippetDetail';
import { TagsPage } from '@/pages/tags/TagsPage';
import { CollectionList } from '@/pages/collections/CollectionList';
import { CollectionDetail } from '@/pages/collections/CollectionDetail';
import { SharedSnippet } from '@/pages/share/SharedSnippet';
import { About } from '@/pages/info/About';
import { Legal } from '@/pages/info/Legal';
import { Privacy } from '@/pages/info/Privacy';
import { Terms } from '@/pages/info/Terms';
import { Integrations } from '@/pages/info/Integrations';
import { Documentation } from '@/pages/info/Documentation';
import { ApiReference } from '@/pages/info/ApiReference';
import { Blog } from '@/pages/info/Blog';
import { Community } from '@/pages/info/Community';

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
      <ThemeProvider defaultTheme="system" storageKey="snippetvault-theme">
        <AuthProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/about" element={<About />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/integrations" element={<Integrations />} />
            <Route path="/docs" element={<Documentation />} />
            <Route path="/api-reference" element={<ApiReference />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/community" element={<Community />} />
            
            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/snippets/new"
              element={
                <ProtectedRoute>
                  <NewSnippet />
                </ProtectedRoute>
              }
            />
            <Route
              path="/snippets/:id"
              element={
                <ProtectedRoute>
                  <SnippetDetail />
                </ProtectedRoute>
              }
            />
            <Route
              path="/snippets"
              element={
                <ProtectedRoute>
                  <SearchSnippets />
                </ProtectedRoute>
              }
            />
            <Route
              path="/search"
              element={
                <ProtectedRoute>
                  <SearchSnippets />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tags"
              element={
                <ProtectedRoute>
                  <TagsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/collections"
              element={
                <ProtectedRoute>
                  <CollectionList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/collections/:id"
              element={
                <ProtectedRoute>
                  <CollectionDetail />
                </ProtectedRoute>
              }
            />
            <Route path="/share/:token" element={<SharedSnippet />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
  );
}

export default App;
