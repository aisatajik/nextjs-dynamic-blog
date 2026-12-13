# Dynamic Blog — Next.js

A responsive, component-based blog using Next.js App Router, React Server Components, and JSONPlaceholder.

## Features
- Lists the latest five posts.
- Dynamic post pages at /posts/[id].
- Centralized API helpers and reusable components.
- Dynamic metadata, loading, not-found, and error states.
- Responsive desktop/mobile styling.

## Run locally
Requires Node.js 20.9+.

```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production
```bash
npm run build
npm start
```

## Structure
- app/: routes, layouts, loading and error states
- components/: reusable UI components
- lib/posts.js: API/data-access functions

API: https://jsonplaceholder.typicode.com
