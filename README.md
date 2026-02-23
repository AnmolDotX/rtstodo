# Todo Dashboard — RoundTechSquare Assignment

> Frontend Developer Intern Assignment submission for **RoundTechSquare**.
> Built with Next.js (App Router), TanStack Query v5, Tailwind CSS v4, and TypeScript.

---

## Live Demo

> _Add your deployed URL here after deploying to Vercel_

## Tech Stack

| Technology           | Version | Why                                                  |
| -------------------- | ------- | ---------------------------------------------------- |
| Next.js (App Router) | 16      | File-based routing, server/client component split    |
| TanStack Query       | v5      | Server state management, caching, background refetch |
| Tailwind CSS         | v4      | Utility-first styling, no CSS files needed           |
| TypeScript           | 5       | Type safety across the entire codebase               |

---

## Features

- **Fetch todos** from `jsonplaceholder` using TanStack Query with proper query keys
- **Offset-based pagination** — Previous / Next buttons, configurable items per page (10 / 15 / 20 / 25)
- **Toggle completed** — click the circle on any todo, UI updates instantly with no re-fetch
- **Add todo locally** — new todos integrate seamlessly into pagination alongside API todos
- **Loading state** — animated skeleton rows while fetching
- **Error state** — inline error message on fetch failure
- **Caching** — pages you've already visited are returned from cache instantly

---

## Project Architecture

### Folder Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout — mounts QueryProvider, sets metadata
│   ├── page.tsx            # Entry point — full-page background image + <TodoList />
│   └── globals.css         # Base Tailwind styles
│
├── components/
│   ├── TodoList.tsx        # Smart container — owns all state, computes page slices
│   ├── TodoItem.tsx        # Presentational — single row, toggle button, "new" badge
│   ├── AddTodo.tsx         # Controlled form — adds todos locally
│   └── Pagination.tsx      # Prev/Next buttons + per-page selector
│
├── hooks/
│   └── useTodos.ts         # Single TanStack Query hook consumed by TodoList
│
├── lib/
│   └── api.ts              # Raw fetch wrapper, exports TOTAL_API_TODOS constant
│
├── providers/
│   └── QueryProvider.tsx   # Client-side QueryClientProvider with staleTime config
│
└── types/
    └── todo.ts             # Shared Todo interface (id, userId, title, completed)
```

### Data Flow

```
page.tsx
  └── <TodoList />
        ├── useTodos(start, limit, enabled)   ← TanStack Query hook
        │     └── fetchTodos(start, limit)    ← GET /todos?_start=&_limit=
        │
        ├── <AddTodo />   onAdd → prepend to localTodos state
        ├── <TodoItem />  onToggle → update toggled map in state
        └── <Pagination /> onPrev/onNext → update page state
                           onLimitChange → update limit state, reset page to 1
```

---

## Key Implementation Decisions

### 1. Offset-based API pagination (`_start` + `_limit`)

The API is called with `_start` and `_limit` instead of `_page` and `_limit`. This is intentional — it lets us ask for _exactly_ the slice of API data needed for any page window, accounting for however many local todos currently exist.

```ts
// lib/api.ts
GET /todos?_start=${start}&_limit=${limit}
```

### 2. TanStack Query key includes both `start` and `limit`

```ts
// hooks/useTodos.ts
queryKey: ["todos", start, limit];
```

Every unique combination of `(start, limit)` is a **separate cache entry**. This means:

- Changing page → different `start` → new fetch, old pages stay cached
- Changing per-page limit → different `limit` → new fetch, page resets to 1
- Going back to a previously visited page → served from cache instantly (within `staleTime`)

### 3. `staleTime: 1000 * 60` (1 minute)

Defined globally in `QueryProvider.tsx`:

```ts
new QueryClient({
  defaultOptions: {
    queries: { staleTime: 1000 * 60 },
  },
});
```

Without this, TanStack's default `staleTime` of `0` would silently re-fetch on every component mount and window refocus — unnecessary for static data. 1 minute means cached pages feel instant while still refreshing periodically.

### 4. Local todos integrate into pagination properly

This was a deliberate design decision. Rather than pinning local todos to page 1 only, they occupy the **front of a unified virtual list**:

```
Virtual list: [ local_0, local_1, ..., local_n, api_0, api_1, ..., api_199 ]
```

For any page and limit, we compute window `[(page-1)*limit, page*limit)` and slice both local and API data proportionally:

```ts
const virtualStart = (page - 1) * limit;
const virtualEnd = page * limit;

// Local slice for this page
const localSlice = localTodos.slice(virtualStart, Math.min(virtualEnd, n));

// API offset = how far into API list to skip past local todos
const apiStart = Math.max(0, virtualStart - n);
const apiLimit = Math.max(
  0,
  Math.min(virtualEnd, n + 200) - Math.max(virtualStart, n),
);
```

This means if you add 12 todos with limit 10:

- Page 1 → 10 local todos, 0 API calls
- Page 2 → 2 local + 8 API items
- Page 3+ → purely API data

`totalPages` also grows dynamically: `Math.ceil((200 + localTodos.length) / limit)`

### 5. `enabled` flag on `useTodos`

```ts
useTodos(apiStart, apiLimit, apiLimit > 0);
```

When a page is fully covered by local todos, `apiLimit` is `0` — we pass `enabled: false` so TanStack never fires a `?_start=0&_limit=0` request.

### 6. Toggle state via a lookup map

```ts
const [toggled, setToggled] = useState<Record<number, boolean>>({});
```

Instead of mutating the API data, we keep a separate map of `{ id: overrideCompleted }`. When rendering, we merge: if an ID is in the map, use the overridden value; otherwise use whatever the API returned. This makes toggle fully local and instant.

---

## Getting Started

```bash
# Clone the repo
git clone <your-repo-url>
cd rtstodo

# Install dependencies (uses pnpm)
pnpm install

# Start the dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
pnpm build
pnpm start
```

---

## API Reference

```
Base: https://jsonplaceholder.typicode.com/todos
Pagination: ?_start=<offset>&_limit=<count>
Total records: 200
```

Example request for page 2 with 10 items per page:

```
GET /todos?_start=10&_limit=10
```
