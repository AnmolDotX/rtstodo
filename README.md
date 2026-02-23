# RTS Todo Dashboard

A clean, minimal todo dashboard built for the **RoundTechSquare Frontend Internship Assignment**.

## Tech Stack

- **Next.js 16** (App Router)
- **TanStack Query v5** — data fetching, caching, loading/error states
- **Tailwind CSS v4** — utility-first styling
- **TypeScript**

## Features

| Feature       | Details                                                            |
| ------------- | ------------------------------------------------------------------ |
| Fetch todos   | `GET /todos?_page=<n>&_limit=10` via TanStack Query                |
| Query keys    | `['todos', page]` — each page is independently cached              |
| Loading state | Skeleton shimmer rows while fetching                               |
| Error state   | Inline error message on fetch failure                              |
| Pagination    | Previous / Next buttons · current page / total displayed           |
| Toggle status | Click the circle to toggle completed — instant optimistic UI       |
| Add todo      | Input field adds a new todo locally to the top of the current page |

## Folder Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout — wraps children in QueryProvider
│   ├── page.tsx         # Entry page — renders <TodoList />
│   └── globals.css
├── components/
│   ├── TodoList.tsx     # Smart container — manages page/toggle/local state
│   ├── TodoItem.tsx     # Single todo row
│   ├── AddTodo.tsx      # Controlled input form
│   └── Pagination.tsx   # Prev / Next / page indicator
├── hooks/
│   └── useTodos.ts      # TanStack Query hook — fetchTodos(page)
├── lib/
│   └── api.ts           # fetch wrapper for jsonplaceholder API
├── providers/
│   └── QueryProvider.tsx # Client-side QueryClientProvider wrapper
└── types/
    └── todo.ts          # Todo interface
```

## Getting Started

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## API

```
https://jsonplaceholder.typicode.com/todos?_page=1&_limit=10
```

10 items per page · 200 total todos · 20 pages.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
