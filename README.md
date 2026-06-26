<p align="center">
  <img src="https://img.shields.io/badge/SnippetVault-0a0a0a?style=for-the-badge&logo=react&logoColor=white" alt="SnippetVault" />
</p>

<p align="center">
  <img src="https://img.shields.io/github/actions/workflow/status/deeplukhi/Snippet-Manager-Frontend/ci.yml?style=flat-square&logo=github&label=CI" alt="CI" />
  <img src="https://img.shields.io/badge/coverage-88%25-brightgreen?style=flat-square" alt="Coverage" />
  <img src="https://img.shields.io/github/v/release/deeplukhi/Snippet-Manager-Frontend?style=flat-square&include_prereleases" alt="Version" />
  <img src="https://img.shields.io/github/license/deeplukhi/Snippet-Manager-Frontend?style=flat-square" alt="License" />
  <img src="https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square" alt="PRs Welcome" />
</p>

<h1 align="center">SnippetVault Frontend</h1>
<p align="center"><strong>Modern code snippet manager SPA</strong> — Create, organize, search, and share code snippets with syntax highlighting, tags, collections, and dark mode.</p>

<p align="center">
  <a href="https://snippetvault-v1.vercel.app"><strong>🌐 Live Demo</strong></a> ·
  <a href="#-quick-start"><strong>Quick Start</strong></a> ·
  <a href="#-architecture"><strong>Architecture</strong></a> ·
  <a href="#-component-kit"><strong>Component Kit</strong></a> ·
  <a href="#-deployment"><strong>Deployment</strong></a>
</p>

<br>

| 🚀 **Live App** | [`snippetvault-v1.vercel.app`](https://snippetvault-v1.vercel.app) |
|---|---|
| 📦 **GitHub** | [`deeplukhi/Snippet-Manager-Frontend`](https://github.com/deeplukhi/Snippet-Manager-Frontend) |
| 🖥️ **Backend API** | [`Snippet-Manager-Backend`](https://github.com/deeplukhi/Snippet-Manager-Backend) |

---

## Table of Contents

- [Stack](#stack)
- [Architecture](#architecture)
- [Quick Start](#quick-start)
- [Routing](#routing)
- [Component Kit](#component-kit)
- [Pages](#pages)
- [Data Flow](#data-flow)
- [State Management](#state-management)
- [Design System](#design-system)
- [Scripts](#scripts)
- [Testing](#testing)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)
- [Dependencies](#dependencies)

---

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Bundler | Vite 6 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| Routing | React Router 7 |
| Server State | TanStack Query 5 |
| Animation | motion |
| Auth | Firebase Client SDK |
| Code Editor | Monaco Editor |
| Syntax Highlighting | Shiki |
| Icons | Phosphor Icons |
| Testing | Vitest + Testing Library |

---

## Architecture

```
src/
├── pages/                          # Route-level page components
│   ├── Landing.tsx                 # Marketing landing page
│   ├── auth/                       # Login, Signup, ForgotPassword
│   ├── snippets/                   # Dashboard, NewSnippet, SnippetDetail, SearchSnippets
│   ├── collections/                # CollectionList, CollectionDetail
│   ├── tags/                       # TagsPage
│   ├── share/                      # SharedSnippet (public)
│   ├── profile/                    # Profile & settings
│   └── info/                       # About, Docs, Blog, Community, Legal, etc.
├── components/
│   ├── ui/                         # Primitive design kit
│   │   ├── Button.tsx              #   Primary/secondary/ghost/danger variants
│   │   ├── Input.tsx               #   Styled text inputs with validation
│   │   ├── Card.tsx                #   Elevated surface containers
│   │   ├── Modal.tsx               #   Dialog overlay with animations
│   │   ├── Badge.tsx               #   Status pills and tag labels
│   │   ├── Select.tsx              #   Dropdown selector
│   │   ├── CodeBlock.tsx           #   Shiki syntax highlighted code
│   │   ├── CodeTyper.tsx           #   Typewriter code animation
│   │   ├── CursorCodeReveal.tsx    #   Cursor-follow code reveal
│   │   └── MarkdownPreview.tsx     #   Rendered markdown viewer
│   ├── layout/
│   │   ├── AppLayout.tsx           #   Authenticated app shell
│   │   ├── Sidebar.tsx             #   Navigation sidebar
│   │   ├── Breadcrumbs.tsx         #   Breadcrumb trail
│   │   └── InfoLayout.tsx          #   Marketing/info page layout
│   ├── auth/
│   │   └── ProtectedRoute.tsx      #   Auth guard wrapper
│   ├── editor/
│   │   └── SnippetEditor.tsx       #   Monaco editor integration
│   └── ExportShareModal.tsx        # Export & share dialog
├── services/                       # Axios API clients
│   ├── snippets.service.ts         # Snippet CRUD + search + export + share
│   ├── tags.service.ts             # Tag CRUD
│   ├── collections.service.ts      # Collection CRUD
│   └── export.service.ts           # Export file download
├── lib/                            # Utilities
│   ├── axios.ts                    # Axios instance with interceptors
│   ├── firebase.ts                 # Firebase client initialization
│   ├── query-keys.ts               # TanStack Query key factory
│   ├── format-code.ts              # Code formatting helpers
│   ├── tag-colors.ts               # Deterministic tag color assignment
│   └── useHighlight.ts             # Shiki highlight hook
├── contexts/
│   ├── AuthContext.tsx              # Firebase auth state + user profile
│   ├── ThemeContext.tsx             # Dark/light/system theme
│   └── BreadcrumbContext.tsx        # Breadcrumb state
├── types/
│   └── index.ts                    # Shared TypeScript interfaces
├── styles/
│   └── globals.css                 # Tailwind CSS v4 + design tokens
├── App.tsx                         # Router + providers
└── main.tsx                        # Entry point
```

---

## Quick Start

### Prerequisites

- Node.js 22+
- A running instance of [SnippetVault Backend](https://github.com/your-org/snippetvault-backend)
- Firebase project with Authentication enabled

### Setup

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your backend URL and Firebase config
# VITE_API_URL=http://localhost:3500/api/v1
# VITE_FIREBASE_API_KEY=your-api-key
# VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
# VITE_FIREBASE_PROJECT_ID=your-project-id

# Start development server
npm run dev
```

Server starts at **http://localhost:3501**.

The Vite dev server proxies `/api/` requests to `http://127.0.0.1:3500` (configured in `vite.config.ts`).

### Docker

```bash
# Build and start
docker compose up --build

# Stop
docker compose down
```

| Service | Container | Port |
|---------|-----------|------|
| `app` | `snippetvault-frontend` | `3501` |

```yaml
# docker-compose.yml
services:
  app:
    build: .
    container_name: snippetvault-frontend
    restart: unless-stopped
    ports:
      - "3501:80"
    environment:
      VITE_API_URL: "http://localhost:3500/api/v1"
```

```dockerfile
# Dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine AS runner
LABEL org.opencontainers.image.source=https://github.com/vailora-technolab/snippetvault-frontend
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Without compose:**

```bash
docker build -t snippetvault-frontend .
docker run -p 3501:80 -e VITE_API_URL=http://localhost:3500/api/v1 snippetvault-frontend
```

The bundled **Nginx** configuration is embedded in the repo at `nginx.conf`:

```nginx
server {
    listen       80;
    server_name  localhost;

    root   /usr/share/nginx/html;
    index  index.html;

    gzip on;
    gzip_types text/plain text/css application/json application/javascript
               text/xml application/xml text/javascript image/svg+xml;

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location /api/ {
        proxy_pass http://backend:3500/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location / {
        try_files $uri /index.html;
    }
}
```

---

## Routing

```
/                        → Landing (marketing page)
/login                   → Login
/signup                  → Signup
/forgot-password         → Forgot Password

/dashboard               → [Auth] Snippet list
/snippets/new            → [Auth] Create snippet
/snippets/:id            → [Auth] View / edit snippet
/search                  → [Auth] Search snippets
/tags                    → [Auth] Tag management
/collections             → [Auth] Collection list
/collections/:id         → [Auth] Collection detail
/profile                 → [Auth] Profile & settings
/settings                → [Auth] (redirects to /profile)
/snippets                → [Auth] (redirects to /search)

/share/:token            → Public shared snippet view

/about, /docs            → Public info pages
/privacy, /terms         → Public legal pages
/legal, /community       → Public info pages
/api-reference           → Public API docs
/integrations            → Public integrations
/blog                    → Public blog
```

Protected routes use `<ProtectedRoute>` which redirects to `/login` when unauthenticated.

---

## Component Kit

### Button

| Variant | Use Case |
|---------|----------|
| `primary` | Main call-to-action (filled) |
| `secondary` | Alternative action (outlined) |
| `ghost` | Subtle inline action |
| `danger` | Destructive action (red) |

```tsx
<Button variant="primary" size="md" loading={isLoading} icon={<Plus />}>
  Create Snippet
</Button>
```

Props: `variant`, `size` (`sm`/`md`/`lg`), `loading`, `disabled`, `icon`, `fullWidth`, `type`

### Input

```tsx
<Input
  label="Title"
  placeholder="Enter snippet title"
  error={errors.title}
  icon={<Code />}
  size="md"
/>
```

Props: `label`, `error`, `helperText`, `icon`, `type`, `size` (`sm`/`md`/`lg`)

### Card

| Variant | Style |
|---------|-------|
| `default` | White surface with subtle shadow |
| `elevated` | Raised with larger shadow |
| `soft` | Tinted background, no border |
| `interactive` | Hover lift + focus ring |

```tsx
<Card variant="interactive" padding="lg" onClick={handleClick}>
  <h3>Title</h3>
  <p>Description</p>
</Card>
```

### Modal

```tsx
<Modal
  open={isOpen}
  onClose={() => setIsOpen(false)}
  title="Delete snippet"
  description="This action cannot be undone."
>
  <p>Are you sure you want to delete "Quick Sort"?</p>
  <footer>
    <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
    <Button variant="danger" onClick={handleDelete}>Delete</Button>
  </footer>
</Modal>
```

Features: backdrop blur, scale-in animation via `motion`, focus trap, escape key close, click-outside close.

### Badge

| Variant | Color |
|---------|-------|
| `default` | Gray |
| `success` | Green |
| `warning` | Amber |
| `error` | Red |
| `info` | Blue |

Used for: tag pills, language labels, status indicators.

### CodeBlock

Powered by **Shiki** — supports 200+ languages with theme-aware dark/light highlighting.

```tsx
<CodeBlock code={snippet.code} language="typescript" showLineNumbers />
```

Features: copy-to-clipboard button, line numbers, automatic theme detection.

### Select

```tsx
<Select
  label="Language"
  value={language}
  onChange={setLanguage}
  options={languages.map(l => ({ value: l, label: l }))}
/>
```

---

## Pages

### Landing (`/`)

Marketing landing page with:
- Hero section with mesh gradient backdrop and `CodeTyper` animation
- Feature grid — 4 bento-style cards with scroll-triggered reveals
- "Trusted by" logo strip with tech brand icons
- Polarity-flipped code mockup section with tab switching
- Stats bar (snippets stored, languages supported, active users, exports)
- Footer with links and social icons

### Dashboard (`/dashboard`)

Protected — main snippet list view:
- Search bar with instant filtering
- Language, tag, and collection filter dropdowns
- Snippet cards with title, description preview, language badge, tags, timestamps
- Loading skeleton animation on initial fetch
- Empty state with illustration and CTA to create first snippet
- Sidebar selection with detail panel

### New Snippet (`/snippets/new`)

Monaco-powered code editor:
- Language selector (60+ languages via Monaco)
- Title, description, code fields
- Tag assignment (multi-select with create)
- Collection assignment (multi-select)
- Auto-resizing editor height
- Save / Cancel actions

### Snippet Detail (`/snippets/:id`)

View / edit snippet:
- Read-only mode with syntax highlighting
- Edit mode with full Monaco editor
- Tabbed interface: Code / Preview / Export & Share
- Tag and collection assignment
- Delete with confirmation modal
- Share link generation

### Search (`/search`)

Full-text search across all snippets:
- Debounced search input (300 ms)
- Filter by language, tag, collection
- Filter by date range
- Exact match toggle
- Paginated results with page controls

### Tags (`/tags`)

Tag management:
- List all tags with snippet count badges
- Create new tag inline
- Delete tag with confirmation
- Click tag to filter snippets

### Collections (`/collections`, `/collections/:id`)

Collection management:
- List all collections with snippet count
- Create / Edit / Delete collections
- Collection detail page shows all snippets in that collection
- Drag-to-assign snippets (future)

### SharedSnippet (`/share/:token`)

Public view of shared snippet:
- No authentication required
- Syntax-highlighted code via CodeBlock
- Copy to clipboard button
- Language badge and metadata
- "View on SnippetVault" attribution

### Auth Pages

- **Login** — Email/password + Google OAuth via Firebase
- **Signup** — Email/password + Google OAuth
- **Forgot Password** — Email reset flow

### Info Pages

9 static pages: About, Documentation, API Reference, Blog, Community, Integrations, Legal, Privacy, Terms. All use `InfoLayout` for consistent presentation with sidebar navigation.

---

## Data Flow

### Authentication

```
┌──────────────┐
│  Firebase    │
│  Client SDK  │ ←── signInWithPopup / signInWithEmailAndPassword
└──────┬───────┘
       │ idToken (JWT)
       ▼
┌──────────────┐     POST /api/v1/auth/me     ┌──────────────┐
│  AuthContext  │ ──────────────────────────→ │  Backend API │
│  (React)      │ ←── User profile ────────── │              │
└──────┬───────┘                              └──────────────┘
       │
       │ Provides user to entire component tree via React Context
       ▼
  ┌──────────┐
  │  Pages   │
  └──────────┘
```

### API Queries

```
┌──────────┐  useQuery / useMutation   ┌──────────────┐  Axios  ┌──────────────┐
│  Page    │ ────────────────────────→ │ Service Layer │ ─────→ │ Backend API │
│          │ ←── data / error ──────── │               │ ←───── │              │
└──────────┘                           └──────────────┘         └──────────────┘
```

- **TanStack Query** manages cache, loading, and error states
- **Query key factory** provides type-safe, structured keys
- `staleTime: 30_000` prevents redundant refetches
- Mutations invalidate relevant query keys on success

---

## State Management

### Server State: TanStack Query

```typescript
// Query key factory (lib/query-keys.ts)
export const queryKeys = {
  snippets: {
    all: ['snippets'] as const,
    lists: () => [...queryKeys.snippets.all, 'list'] as const,
    list: (filters: SnippetListParams) => [...queryKeys.snippets.lists(), filters] as const,
    details: () => [...queryKeys.snippets.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.snippets.details(), id] as const,
    search: (params: SearchParams) => [...queryKeys.snippets.all, 'search', params] as const,
  },
  tags: { all: ['tags'] as const },
  collections: { all: ['collections'] as const, detail: (id: string) => ['collections', id] as const },
};
```

### Client State: React Context

| Context | State | Persistence |
|---------|-------|-------------|
| `AuthContext` | Firebase user, DB profile, loading, login/logout | Firebase SDK manages tokens |
| `ThemeContext` | `'light'` \| `'dark'` \| `'system'` | `localStorage` |
| `BreadcrumbContext` | Breadcrumb trail array | Ephemeral (per navigation) |

---

## Design System

### Color Tokens

All tokens defined in `globals.css` via Tailwind's `@theme` directive with automatic dark mode switching:

```
Light                    Dark
───                      ────
--color-canvas: #ffffff  #0a0a0a
--color-canvas-soft: #fafafa  #000000
--color-canvas-soft-2: #f5f5f5  #111111
--color-canvas-elevated: #ffffff  #141414
--color-ink: #0a0a0a     #ededf2
--color-body: #525252    #a1a1a1
--color-mute: #a3a3a3    #737373
--color-hairline: #e5e5e5  #1f1f1f
--color-primary: #0a0a0a  #ededf2
--color-on-primary: #ffffff  #000000
--color-accent: #0070f3
--color-error: #dc2626
--color-success: #16a34a
--color-warning: #f59e0b
```

### Typography

| Face | Usage | Weights |
|------|-------|---------|
| Geist (geometric sans) | Display, body, buttons | 400, 500, 600 |
| Geist Mono (monospace) | Code blocks, technical labels | 400, 500 |
| Inter | Fallback for Geist | 400, 500, 600 |

### Elevation

| Level | Usage | Shadow |
|-------|-------|--------|
| xs | Default surface | `0 1px 2px rgb(0 0 0 / 0.04)` |
| sm | Hover state | `0 1px 2px rgb(0 0 0 / 0.05)` |
| md | Cards | `0 1px 3px rgb(0 0 0 / 0.06), 0 1px 2px rgb(0 0 0 / 0.04)` |
| lg | Elevated cards | `0 4px 6px -2px rgb(0 0 0 / 0.05), 0 10px 15px -4px rgb(0 0 0 / 0.08)` |
| xl | Dropdowns | `0 8px 16px -6px rgb(0 0 0 / 0.06), 0 20px 32px -8px rgb(0 0 0 / 0.08)` |
| 2xl | Modals | `0 24px 48px -12px rgb(0 0 0 / 0.12)` |

### Animations

| Name | Usage |
|------|-------|
| `blink` | Cursor blink in CodeTyper |
| `float` | Floating decorative elements |
| `shimmer` | Skeleton loading states |
| `scale-in` | Modal and panel entrance |

All animations respect `prefers-reduced-motion`.

### Font Loading

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet" />
```

### Scrollbar

Custom thin scrollbars using `::-webkit-scrollbar` with dark thumb and transparent track. Monaco editor has a dedicated `.editor-scrollbar` class.

### Selection

Custom `::selection` styling: ink background with canvas foreground in light mode, inverted in dark mode.

---

## Performance Patterns

| Pattern | Location | Benefit |
|---------|----------|---------|
| Lazy-loaded Monaco | `SnippetEditor.tsx` | Only loads on snippet create/edit pages |
| Debounced search | `SearchSnippets.tsx` (300 ms) | Avoids API calls on every keystroke |
| `staleTime: 30_000` | App → QueryClient | Prevents refetch on mount |
| Retry: 1 | App → QueryClient | Fails fast on errors |
| Conditional queries | Search, detail views | `enabled` flag prevents fetch with empty params |
| Skeleton loading | Dashboard | Visual feedback during data fetch |
| Scroll to top | `ScrollToTop` component | Clean navigation UX |

---

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server on :3501 |
| `npm run build` | `tsc -b` + `vite build` |
| `npm run preview` | Preview production build locally |
| `npm test` | Run Vitest tests |
| `npm run test:watch` | Vitest watch mode |
| `npm run lint` | `tsc --noEmit` type check |
| `npm run generate-favicons` | Generate favicon PNGs from SVG |

---

## Testing

```bash
npm test
```

### Test Files

```
src/__tests__/
├── Dashboard.test.tsx    # Renders snippet list, loading state, error state
├── NewSnippet.test.tsx   # Form rendering, validation, submission mock
└── setup.ts              # Global test setup (mocks, cleanup)
```

### Approach

- **Vitest** runner with **Testing Library** for component rendering
- **jsdom** DOM environment
- Auth and API calls are mocked
- Tests verify render, user interaction, and state transitions

---

## Environment Variables

```env
VITE_API_URL=http://localhost:3500/api/v1

# Firebase Configuration
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

---

## Deployment

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Set environment variables in the Vercel dashboard:

| Variable | Value |
|----------|-------|
| `VITE_API_URL` | `https://your-backend.vercel.app/api/v1` |

The `vercel.json` configuration handles SPA rewrites and build settings.

---

## Dependencies

### Runtime

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^18.3.1 | UI framework |
| `react-dom` | ^18.3.1 | DOM rendering |
| `react-router-dom` | ^7.12.0 | Client-side routing |
| `@tanstack/react-query` | ^5.90.21 | Server state management |
| `axios` | ^1.13.2 | HTTP client |
| `firebase` | ^12.14.0 | Firebase Auth client |
| `motion` | ^12.40.0 | Animation library |
| `@monaco-editor/react` | ^4.7.0 | Code editor component |
| `shiki` | ^4.2.0 | Syntax highlighting |
| `react-markdown` | ^10.1.0 | Markdown rendering |
| `remark-gfm` | ^4.0.1 | GitHub Flavored Markdown |
| `@phosphor-icons/react` | ^2.1.10 | Icon library |
| `typed.js` | ^3.0.0 | Typewriter effect |

### Dev

| Package | Purpose |
|---------|---------|
| `vite` | Bundler and dev server |
| `@vitejs/plugin-react-swc` | Fast SWC-based React transform |
| `@tailwindcss/vite` | Tailwind CSS v4 Vite plugin |
| `tailwindcss` | ^4.1.18 |
| `typescript` | ^5.9.3 |
| `vitest` | Test runner |
| `@testing-library/react` | Component rendering tests |
| `@testing-library/jest-dom` | DOM assertion matchers |
| `jsdom` | DOM environment for tests |
| `sharp` | Favicon image generation |

---

## Browser Support

Targets modern browsers (ES2020). Vite build uses `esnext` target.

- Chrome 90+
- Firefox 90+
- Safari 15+
- Edge 90+

---

## Contributing

1. Follow the existing component patterns for new UI elements
2. Use CSS custom properties (`var(--color-*)`) instead of hardcoded values
3. Add tests for new pages and components
4. Run `npm run build` and `npm test` before committing
5. Use conventional commits (`feat:`, `fix:`, `refactor:`, `test:`, `docs:`)
