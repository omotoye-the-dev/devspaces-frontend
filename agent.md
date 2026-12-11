# DevSpace frontend: guide for contributors and coding agents

How this codebase is laid out and the conventions it follows. Read this before adding or moving code.

## Stack

- React 19, TypeScript (strict, `noUnusedLocals`, `verbatimModuleSyntax`), Vite
- Tailwind CSS v4, configured in `src/styles/index.css` (`@theme`); `tailwind.config.js` has no customizations
- TanStack Query for server data, Zustand for client state (`src/store`)
- axios (`apiClient`), zod + react-hook-form, SignalR for live updates
- Vitest for tests, ESLint, Prettier

## Commands

| Command                                   | What it does              |
| ----------------------------------------- | ------------------------- |
| `npm run dev`                             | Start the dev server      |
| `npm run build`                           | Type-check and build      |
| `npm run lint`                            | ESLint                    |
| `npm run format` / `npm run format:check` | Prettier write / check    |
| `npm test`                                | Run the Vitest suite once |

Before you finish a change, run `npx tsc --noEmit`, `npm run lint`, `npm run format:check` and `npm test`. All of them should pass.

## Folder structure

```
src/
  app/            App shell: providers, router (routes are lazy-loaded)
  assets/
    icons/        SVG icons as React components (<Name>Icon.tsx)
    images/
  features/       One folder per product area (see below)
  shared/         Code used by more than one feature
    hooks/        Generic hooks (useClickOutside, useLiveHub, useToast, useSidebarState…)
    layout/       App chrome: NavBar, Sidebar (+ sidebar/ pieces), layouts
    lib/
      api/        apiClient (axios) and ENDPOINTS
      constants/  App-wide constants, incl. colors.ts and navigation.tsx
      utils/      Pure helpers (date, number, navigation, cn, apiError…)
      queryKeys.ts, queryClient.ts, storage.ts, signalr/
    pages/        Pages not owned by a feature (NotFoundPage)
    types/        Shared types (api.types.ts, ui.types.ts…)
    ui/           Design-system components (Button, Modal, Tabs…), exported from index.ts
  store/          Zustand stores (auth) and their types
  styles/         index.css: Tailwind theme, colors, shadows, utilities
```

### Inside a feature

```
features/<feature>/
  api/          Requests (axios calls) and TanStack Query hooks for this feature
  components/   UI. Pieces of one big component go in a kebab-case subfolder
                named after it, e.g. components/resource-detail-modal/
  constants/    <feature>.constants.ts(x)
  hooks/        State and side effects (use<Name>.ts)
  pages/        Route components, default-exported
  schemas/      zod schemas and their z.infer types
  types/        <feature>.types.ts
  utils/        Pure functions, each with a <name>.test.ts next to it
```

Create only the folders a feature needs. A feature may import another feature's `api`, `types` or `components` when it shows that feature's data (home, saved, history and search do this). Generic code belongs in `shared/`, not in a feature that others reach into.

## How to structure a page or a large component

Pages and large components are split into three layers:

1. **Page or component file:** decides _what_ to show (loading, error, empty or content) and wires props. It holds no `useEffect`, no API calls and no data reshaping.
2. **Hook:** `hooks/use<Page>Page.ts` (or `use<Component>.ts`) owns the `useState` values, data fetching, effects, memos and event handlers, and returns what the view needs.
3. **Utils:** pure functions for mapping API responses, filtering, sorting, validation and formatting. They take no React and no side effects, so they're easy to unit-test.

Markup goes into small components under `components/<page-name>/` (for example `components/saved-page/SavedToolbar.tsx`).

Examples to copy: `features/discussions` (`DiscussionsPage` + `useDiscussionsPage` + `components/discussions-page/`), `features/saved`, `features/leaderboard`.

Keep each file focused. As a guide, a page should stay under about 150 lines and a component under about 250. When one grows past that, split it.

## Conventions

### Types

- Put types and interfaces in `features/<f>/types/<f>.types.ts`, or `shared/types/*.types.ts` when shared.
- **Keep next to their source:** component `…Props` interfaces, hook `Use…Options` interfaces, and types derived from a value (`ReturnType<typeof useX>`, `z.infer<typeof schema>`, `keyof typeof CONST`).
- Generic API envelopes (`ApiResponse`, `PaginatedResponse`, `PaginationMeta`) are in `shared/types/api.types.ts`.

### Constants

- Put them in `features/<f>/constants/` or `shared/lib/constants/`, named in `SCREAMING_SNAKE_CASE` with a feature prefix when the name alone would be ambiguous (`NOTIFICATIONS_PAGE_SIZE`, not `PAGE_SIZE`).
- No magic numbers or strings in components or hooks: page sizes, limits, debounce delays and durations all go in constants.
- **Exceptions:** Tailwind class maps that belong to one UI component (`variantStyles`, `sizeStyles`), private regexes, and the existing config modules (`ENDPOINTS`, `queryKeys`, `STORAGE_KEYS`, `queryClient`).
- Functions don't go in constants files. Put them in `utils/`.

### Colors and styling

- Color values are defined **only** in the `@theme` blocks of `src/styles/index.css` (colors, shadows). Use them through Tailwind classes (`text-primary`, `shadow-glow-primary`, `text-brand-linkedin`).
- Colors needed from TypeScript live in `src/shared/lib/constants/colors.ts`, as `var(--color-…)` strings or class names.
- No hex, `rgb()` or `rgba()` literals in `.ts` or `.tsx` files.
- Use `cn()` (`shared/lib/utils/cn`) to combine conditional classes.

### Icons

- Icons from libraries come from `react-icons`.
- A custom SVG becomes a component in `src/assets/icons/<Name>Icon.tsx` that takes `SVGProps<SVGSVGElement>`. Don't inline `<svg>` markup in components, except where the drawing depends on data, like the progress ring in `PublishChecklist`.

### API and server data

- Make every request through `apiClient` with URLs from `ENDPOINTS` (`shared/lib/api/endpoints.ts`). Don't build URLs from `import.meta.env` inside components.
- Request functions live in `features/<f>/api/`. Components never call `apiClient` directly.
- Server data that more than one view uses lives in the TanStack Query cache. Add keys to `shared/lib/queryKeys.ts`. Use `useCacheValue` / `useCacheField` to make optimistic edits to a cached record.
- Show errors with `toast.error(getApiErrorMessage(err, "Fallback message"))`.

### Optimistic updates

Update the UI first, call the API, and on failure **undo the change and show an error toast**. Never swallow the error silently. For toggles, re-applying the same toggle undoes it (see `features/home/utils/feedToggles.ts`). For anything else, save the previous value and restore it.

### Auth-gated actions

Guard actions that need a signed-in user with `useRequireAuth()`: `if (!requireAuth("like this article")) return;`.

### Live updates

Subscribe to SignalR updates with `useLiveHub` (`shared/hooks/useLiveHub.ts`). For per-item counts in lists, use the render-null sync components (`DiscussionLiveSync`, `ResourceLiveSync`).

### Comments

- Write comments that explain _why_: a constraint, a workaround, a non-obvious rule.
- Don't label JSX sections, narrate what the code plainly does, or leave commented-out code.
- A short JSDoc on an exported hook or util is welcome when its name doesn't say everything.

### Routing

Routes in `src/app/router.tsx` are lazy-loaded with `page(() => import(...))`. A page file **must default-export** its component.

### Tests

- Write tests for pure logic in `utils/` (and in `shared/lib/utils/`). Put them next to the file as `<name>.test.ts` and import with the `@/` alias.
- When you pull logic out of a component, add tests for it.

## Gotchas

- **Line endings:** git uses `core.autocrlf=true` and Prettier `endOfLine: "auto"`. Warnings that "LF will be replaced by CRLF" are harmless.
- **Lint rule `react-hooks/refs`:** if a hook returns refs inside an object, the rule treats the whole object as a ref. Destructure the hook's result in the component (see `AddResourceModal`); don't access it as `form.someValue`.
- **Path alias:** `@/` maps to `src/`. Prefer it to deep relative imports.
- **Shared UI:** import components from `@/shared/ui` (the barrel file), not from individual files.
