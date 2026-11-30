# ProjectFlow

A small project management dashboard. You can add, edit and delete projects, search and filter them, and see status changes pushed from a Socket.IO server in real time.

Stack: React 19, Vite, Redux Toolkit, React Router, Tailwind CSS v4, Socket.IO.

## Running locally

Needs Node 18 or newer.

```bash
npm install
npm run dev
```

This starts the Vite dev server on http://localhost:5173 and the socket server on http://localhost:4000. To run them separately, use `npm run dev:web` and `npm run server`.

Other scripts:

```bash
npm test          # node --test
npm run build     # production build into dist/
npm run preview   # serve the build locally
```

## Environment variables

Copy `.env.example` to `.env` if you need to change the defaults.

| Variable | Used by | Default |
| --- | --- | --- |
| `VITE_SOCKET_URL` | frontend | `http://localhost:4000` |
| `PORT` | server | `4000` |
| `CLIENT_ORIGIN` | server (CORS, comma-separated) | `http://localhost:5173` |
| `UPDATE_INTERVAL_MS` | server | `8000` |

## Features

- Create, edit and delete projects, with validation and toast messages
- Search, status filter and sort, all working together
- Filtered views have their own URLs, e.g. `/projects/in-progress`
- Live status updates from the socket server, shown in the table, summary cards, sidebar counts and activity feed
- Connection indicator, and an option in Settings to pause live updates
- Projects are saved in `localStorage`
- Works on mobile (card layout and slide-in menu)

## How it's organised

```
server/index.js     socket server, emits project:statusUpdated
shared/projects.js  seed data and statuses, used by both client and server
src/app/            Redux store
src/features/       projects, realtime and toasts (slices, hooks, components)
src/components/     shared UI (Button, Dialog, StatusBadge, ...)
src/layout/         app shell and sidebar
src/pages/          Overview, Projects, Settings
src/services/       socket client and the localStorage "API"
tests/              reducer, selector and validation tests
```

Redux holds the project list, the socket connection state and the toast queue. Things like search text, sort order and which dialog is open stay in component state. Filtering and sorting happen in memoised selectors, so the stored list is never modified.

The socket is created once in `services/socket.js`. The `useProjectSocket` hook connects it and adds listeners, and removes them on cleanup. Incoming events go through a thunk that ignores unknown projects, invalid statuses and updates that don't change anything.

## Deploying

The frontend is a static build, and `vercel.json` is set up for Vercel.

The socket server is a long-running Node process, so it has to be hosted somewhere else, such as Render or Railway. After deploying it:

1. Set `CLIENT_ORIGIN` on the server to the frontend URL.
2. Set `VITE_SOCKET_URL` on Vercel to the server URL, then redeploy.

The app still works without the server. The indicator will just say Disconnected.

## Limitations

- There's no real backend. Data lives in each browser's `localStorage`, so it isn't shared between browsers.
- The socket server only sends updates for the seed projects, and picks statuses at random.
- Relative times like "3 days ago" only refresh when the list re-renders.
