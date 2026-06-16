# UI/UX Audit — SnippetVault Frontend

> Audit date: 2026-06-16  
> Standards: modern SaaS/developer-tool conventions (GitHub, VS Code, Vercel, Linear, Notion, Stripe)  
> Theme: dark-first, `#818cf8` accent

---

## Priority Key

| Label | Action |
|-------|--------|
| **Critical** | Bug, broken UX, or blocker |
| **High** | Significant polish or consistency issue |
| **Medium** | Minor friction, missing state, or code smell |
| **Low** | Cosmetic, nice-to-have, or trivial |

---

## Critical Issues

### C1. Dark theme `::selection` colors are hardcoded to light-mode values

**File:** `src/styles/globals.css:83-85`

```css
::selection {
  background-color: #ededf2;
  color: #171717;
}
```

These are light-theme colors. On dark theme, selected text shows a light gray background with near-black text — wrong contrast. Should use CSS variables that change per theme, or override in `.dark`.

**Fix:** Use variables or add `.dark ::selection { background: #333; color: #ededf2; }`.

---

### C2. SearchSnippets filter area has no loading/skeleton state

**File:** `src/pages/snippets/SearchSnippets.tsx`

The language buttons and tag filter buttons have no loading state while data fetches. They render `disabled` buttons with no visual feedback. User sees an empty area and may think something is broken.

**Fix:** Add skeleton placeholder buttons while `isLoadingLanguages` / `isLoadingTags` are true.

---

### C3. SearchSnippets — `name="dateFrom"` on a `<div>` is invalid HTML

**File:** `src/pages/snippets/SearchSnippets.tsx:165`

```tsx
<div name="dateFrom" className="...">
```

`name` is not a valid attribute on `<div>`. This is semantically incorrect and may cause HTML validation issues.

**Fix:** Remove `name` or use `data-name` if used for JS purposes.

---

### C4. ExportShareModal toast uses `fixed` positioning inside a modal

**File:** `src/components/ExportShareModal.tsx:85`

```tsx
<div className="fixed bottom-6 left-1/2 -translate-x-1/2 ...">
```

A `fixed` element inside a `Modal` can break if the modal uses `transform`, `overflow-hidden`, or creates a new stacking context. The toast may be clipped or positioned incorrectly.

**Fix:** Move the toast to a portal at the document root, or use a simpler inline success state within the modal.

---

### C5. SnippetEditor hardcodes `height="400px"`

**File:** `src/components/editor/SnippetEditor.tsx:77`

```tsx
<Editor height="400px" ... />
```

Not responsive. On small screens or inside narrow panels, the editor may overflow or waste space.

**Fix:** Accept a `height` prop (default: `400px`), or use a percentage/flex-based height based on container.

---

### C6. Auth pages don't trim email inputs before Firebase calls

**Files:** `src/pages/auth/Login.tsx`, `src/pages/auth/Signup.tsx`

User typing `" user@example.com "` (with leading/trailing space) will cause a Firebase auth error. No `.trim()` is applied to email values before passing to Firebase.

**Fix:** Trim email on submit: `loginWithEmail(email.trim(), password)`.

---

### C7. Duplicate routes for snippets listing

**File:** `src/App.tsx:114-128`

Both `/snippets` and `/search` render `<SearchSnippets />`. This creates two URLs for the same view, which is confusing for users and may affect analytics/SEO.

**Fix:** Pick one canonical route (`/search`) and redirect `/snippets` to `/search`, or just remove one route.

---

## High-Priority Issues

### H1. Info pages use raw CSS variables instead of Tailwind utilities

**Files:** All `src/pages/info/*.tsx` (About, Legal, Privacy, Terms, Integrations, Documentation, ApiReference, Blog, Community)

These pages use patterns like `text-[var(--color-body)]` and `bg-[var(--color-canvas)]` instead of the equivalent Tailwind utility classes `text-body` and `bg-canvas`. This is inconsistent with the rest of the app, harder to read, and bypasses Tailwind's design system enforcement.

**Fix:** Replace all `var(--color-*)` with equivalent `text-*`, `bg-*`, `border-*` utility classes.

---

### H2. Info pages have massive code duplication (nav + footer in every file)

**Files:** All `src/pages/info/*.tsx`

Each info page is 130–168 lines with ~80 lines of duplicated nav bar and footer markup. There are 9 info pages = ~720 lines of duplication.

**Fix:** Extract `InfoLayout` component with shared nav/footer and use `children` for page content.

---

### H3. `::selection` colors are inverted (also in C1 — but info pages hardcode it too)

**Files:** All `src/pages/info/*.tsx`

Each info page has: `selection:bg-[#171717] selection:text-white` — this is a Tailwind arbitrary value that hardcodes light-theme selection colors. On dark theme, these pages will have wrong selection styling.

**Fix:** Remove the arbitrary selection classes from the root div; let globals.css handle it (after fixing C1).

---

### H4. NewSnippet uses inline `style` for language select width

**File:** `src/pages/snippets/NewSnippet.tsx:191`

```tsx
style={{ width: '140px' }}
```

Inline styles bypass Tailwind's design system and are hard to maintain.

**Fix:** Replace with a Tailwind class: `w-[140px]` or better, use a responsive width.

---

### H5. SearchSnippets — `as const` misuse with state setters

**File:** `src/pages/snippets/SearchSnippets.tsx`

The pattern `onChange={(val) => setter(val as 'markdown' | 'raw')}` appears multiple times. `as const` type assertions on runtime values can mask type errors.

**Fix:** Use proper typed handlers or generic onChange signatures.

---

### H6. No loading skeletons on CollectionDetail

**File:** `src/pages/collections/CollectionDetail.tsx`

Shows bare "Loading..." text while fetching. All data views should have skeleton/placeholder states.

**Fix:** Replace text with skeleton pulse placeholders matching the layout shape.

---

### H7. Duplicate `getExportUrl` method in two services

**Files:** `src/services/export.service.ts:5-7`, `src/services/snippets.service.ts:49-51`

Both `exportService` and `snippetsService` define the same `getExportUrl` method. This is confusing and a maintenance risk.

**Fix:** Remove from one service (likely `snippetsService`, since `exportService` is the dedicated one).

---

## Medium-Priority Issues

### M1. TagsPage has no empty state

**File:** `src/pages/tags/TagsPage.tsx`

When no tags exist, the page shows an empty list area with no guidance. Should show an "empty state" with a call-to-action.

**Fix:** Add empty state: "No tags yet. Tags appear when you add them to snippets."

---

### M2. CollectionList has no empty state

**File:** `src/pages/collections/CollectionList.tsx`

Same as M1 — no empty state when no collections exist.

**Fix:** Add empty state with a "Create your first collection" message and button.

---

### M3. CodeBlock doesn't handle overflow for long lines

**File:** `src/components/ui/CodeBlock.tsx`

Long lines without wrapping will overflow the container or be cut off. No `overflow-x-auto` or word-break handling.

**Fix:** Add `overflow-x-auto` to the `<pre>` or code container.

---

### M4. SnippetDetail uses native `<select>` instead of custom Select component

**File:** `src/pages/snippets/SnippetDetail.tsx`

Uses a raw `<select>` element for language picker instead of the custom `<Select>` component used elsewhere. Inconsistent UX.

**Fix:** Replace with `<Select>` component for consistency.

---

### M5. Profile page uses `<React.Fragment>` instead of `<>`

**File:** `src/pages/profile/Profile.tsx`

```tsx
<React.Fragment>
```

Inconsistent with the rest of the codebase which uses the shorthand `<>`.

**Fix:** Replace with `<>`.

---

### M6. NewSnippet language dropdown uses absolute positioning without portal

**File:** `src/pages/snippets/NewSnippet.tsx`

The custom language dropdown with `position: absolute` could overflow its parent container if near the edge of the viewport or inside a scrollable container with `overflow-hidden`.

**Fix:** Use a portal or ensure the dropdown container handles overflow.

---

### M7. Login page typo: "signin" instead of "sign in"

**File:** `src/pages/auth/Login.tsx`

```tsx
<span className="...">signin</span>
```

Should be "sign in" (two words).

**Fix:** Change text.

---

### M8. Format-code confusing parser mapping

**File:** `src/lib/format-code.ts:17-21`

```ts
json5: { parser: 'json5', plugins: [typescriptParser] },
mdx: { parser: 'mdx', plugins: [markdownParser] },
```

JSON5 mapped to TypeScript parser and MDX mapped to Markdown parser — these may not actually format correctly and give false confidence.

**Fix:** Remove unsupported languages or add proper parser support.

---

### M9. `auth.service.ts` is unused

**File:** `src/services/auth.service.ts`

The `updateProfile` method duplicates the same logic in `AuthContext.updateProfile`. The service file is never imported anywhere else.

**Fix:** Either remove the file or re-export through the context. Dead code is a maintenance liability.

---

### M10. `search.service.ts` may not exist / is unused

**File:** `src/services/` directory does NOT contain `search.service.ts`

SearchSnippets imports `snippetsService.search` directly. If `search.service.ts` existed at some point, it's been removed — but no cleanup was done.

**Fix:** Verify no stale imports exist and remove dead files.

---

## Low-Priority Issues

### L1. App.tsx import order is unconventional

**File:** `src/App.tsx`

The `ScrollToTop` function is defined before library imports (`QueryClient`, `ThemeProvider`, etc.). Typically, local definitions go after imports.

**Fix:** Move `ScrollToTop` below the imports, or extract to a separate file.

---

### L2. Dashboard test checks wrong empty state text

**File:** `src/__tests__/Dashboard.test.tsx:86`

```tsx
expect(await screen.findByText('Select a snippet')).toBeInTheDocument();
```

This test is labeled "shows no snippets message when list is empty" but checks for "Select a snippet" (the right-panel placeholder), not an actual "no snippets" message. The test doesn't validate the empty list state properly.

**Fix:** Update test name or add a proper assertion for empty list state.

---

### L3. Globals.css — `--color-accent` not overridden in dark theme

**File:** `src/styles/globals.css:17`

```css
--color-accent: #0070f3;
```

This value is set once globally but not overridden in `.dark {}`. On dark backgrounds, `#0070f3` (blue) may have insufficient contrast or not match the dark theme's personality.

**Fix:** Consider a darker/lighter accent for dark mode, or match to `#818cf8` (the app's branding accent).

---

### L4. Info pages — redundant `selection:` utility on root div

**Files:** All `src/pages/info/*.tsx`

```tsx
<div className="... selection:bg-[#171717] selection:text-white ...">
```

This arbitrary-value selection color is applied to every info page root div, duplicating what should live in globals.css. It also hardcodes light-mode values.

**Fix:** Remove from individual pages; manage in globals.css with proper theme variables.

---

### L5. Info pages import individual Phosphor icons every time

**Files:** All `src/pages/info/*.tsx`

Each page imports 2-3 specific icons from `@phosphor-icons/react`. While tree-shaking handles this, it adds repetitive imports. A centralized icon export would be cleaner.

**Fix:** Create `src/lib/icons.ts` or `src/components/ui/Icon.tsx` as a single import point.

---

### L6. Profile page saves `headlineFont` to localStorage but nothing reads it

**File:** `src/pages/profile/Profile.tsx`

The editor settings section includes font selectors that persist to `localStorage`, but no component in the app reads these values to apply them. The settings are saved but have zero effect.

**Fix:** Either implement the font settings application or remove the UI.

---

### L7. Smooth scrolling not configured for `ScrollToTop`

**File:** `src/App.tsx:9`

```tsx
main.scrollTo(0, 0);
```

Uses instant scroll. Should use `behavior: 'smooth'` for a polished feel, or at least be consistent with the rest of the app's transition durations.

**Fix:** Add `{ behavior: 'smooth' }` options to scrollTo calls.

---

### L8. `--color-on-primary` missing `--color-accent-deep` and accent soft in dark mode

**File:** `src/styles/globals.css`

The `.dark` block only overrides `--color-canvas`, `--color-canvas-soft`, `--color-canvas-soft-2`, `--color-ink`, `--color-body`, `--color-mute`, `--color-hairline`, `--color-hairline-strong`, `--color-primary`, `--color-on-primary`. It does NOT override `--color-accent`, `--color-accent-deep`, `--color-accent-soft`, `--color-error`, `--color-success`, `--color-warning`.

**Fix:** Review and override all color variables in `.dark` for complete theme coverage.

---

## Summary

| Severity | Count |
|----------|-------|
| Critical | 7 |
| High | 7 |
| Medium | 10 |
| Low | 8 |
| **Total** | **32** |

### Recommended Implementation Order

1. **Critical** (C1–C7) — bugs and broken UX first
2. **High** (H1–H7) — consistency and polish
3. **Medium** (M1–M10) — missing states and code quality
4. **Low** (L1–L8) — nice-to-have cleanup
