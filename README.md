# ProjectFlow

A project management dashboard for a small software team. Track projects, find them quickly by status or keyword, and watch status changes arrive in real time over WebSockets.

Built with **React 19 + Vite**, **Redux Toolkit**, **React Router**, **Tailwind CSS v4** and **Socket.IO**.

---

## Features

- **Overview dashboard**: a greeting, summary cards (total, in progress, completed, planned), a live activity feed and the full project list.
- **Full CRUD**:
  - Create and edit projects in an accessible modal with validation (required name, duplicate-name check, length limits).
  - Delete with a confirmation dialog.
  - Toast notifications on every change.
- **Search, filter and sort together**:
  - Search matches names and descriptions as you type, case-insensitive.
  - Status filter: All / Planned / In Progress / Completed / On Hold.
  - Sort: newest, oldest, A–Z, Z–A.
  - The result count always matches what is shown.
- **Linkable filtered views**: `/projects/in-progress`, `/projects/completed`, and so on. The sidebar shows live counts.
- **Real-time status updates**: a local Socket.IO server emits `project:statusUpdated` events. They update Redux, so the whole UI changes at once: table, summary cards, sidebar counts and the activity feed.
- **Connection indicator**: Connected, Connecting or Disconnected, plus Paused when you turn live updates off in Settings. Reconnection is automatic.
- **Settings**: pause or resume live updates (this really disconnects the socket), and restore the sample projects.
- **Persistence**: projects are saved to `localStorage`, so your changes survive a refresh.
- **Responsive**: a table on tablet and desktop, cards on phones, and a slide-in navigation drawer below 1024px.
- **Accessible**:
  - Native `<dialog>` gives a focus trap, closes on Escape, and returns focus to the button that opened it.
  - Form fields have labels, and errors are linked with `aria-describedby`.
  - Icon buttons have labels, and focus rings are visible.
  - Animations respect reduced-motion settings.

## Tech stack

| Concern | Choice |
| --- | --- |
| UI | React 19 (JavaScript, function components + hooks) |
| Build / dev server | Vite |
| State | Redux Toolkit + React Redux |
| Routing | React Router |
| Styling | Tailwind CSS v4 |
| Icons | lucide-react |
| Dates | date-fns |
| Realtime | socket.io (server) + socket.io-client |
| Tests | Node's built-in test runner (`node --test`), no extra dependency |

## Getting started

Requirements: **Node.js 18+**.

```bash
git clone <your-repo-url> projectflow
cd projectflow
npm install
npm run dev
```

`npm run dev` starts **both** processes:

- Frontend: http://localhost:5173
- Socket.IO server: http://localhost:4000 (open it in a browser for a JSON health check)

To run them separately, use two terminals:

```bash
npm run server     # terminal 1: realtime server on :4000
npm run dev:web    # terminal 2: Vite dev server on :5173
```

### Other scripts

```bash
npm test           # reducer, selector and validation tests
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

### Configuration (optional)

The defaults work out of the box. To change them, copy `.env.example` to `.env`:

| Variable | Used by | Default |
| --- | --- | --- |
| `VITE_SOCKET_URL` | frontend | `http://localhost:4000` |
| `PORT` | server | `4000` |
| `CLIENT_ORIGIN` | server (CORS, comma-separated) | `http://localhost:5173` |
| `UPDATE_INTERVAL_MS` | server | `8000` |

The server reads plain environment variables. For example, on macOS or Linux, `UPDATE_INTERVAL_MS=3000 npm run server` speeds up the demo.

## Project structure

```
projectflow/
├── server/
│   └── index.js                 # Socket.IO server that emits project:statusUpdated
├── shared/
│   └── projects.js              # Seed projects + status list, imported by BOTH client and server
├── src/
│   ├── app/store.js             # configureStore + localStorage persistence
│   ├── features/
│   │   ├── projects/
│   │   │   ├── projectsSlice.js       # CRUD reducers, status updates, async load thunk
│   │   │   ├── projectSelectors.js    # memoised selectors + pure filterAndSortProjects()
│   │   │   ├── validateProject.js     # form validation rules
│   │   │   ├── status.js              # status labels, colours, URL slugs
│   │   │   ├── useProjectDialogs.jsx  # create/edit/delete dialog state + dispatches
│   │   │   ├── ProjectManager.jsx     # toolbar + count + list + empty states
│   │   │   ├── ProjectToolbar.jsx     # status filter, search, sort
│   │   │   ├── ProjectList.jsx        # table on md+, cards on mobile
│   │   │   ├── ProjectTable.jsx / ProjectCard.jsx / ProjectActions.jsx
│   │   │   ├── ProjectFormDialog.jsx  # create/edit form
│   │   │   ├── ProjectsGate.jsx       # loading skeleton / error state
│   │   │   └── SummaryCards.jsx
│   │   ├── realtime/
│   │   │   ├── realtimeSlice.js       # connection state, activity feed, remoteStatusReceived thunk
│   │   │   ├── useProjectSocket.js    # socket lifecycle → Redux
│   │   │   └── ActivityFeed.jsx
│   │   └── toasts/toastsSlice.js
│   ├── components/              # Button, Dialog, ConfirmDialog, StatusBadge, Toaster, EmptyState, ...
│   ├── layout/                  # AppLayout (sidebar, mobile drawer) and Sidebar
│   ├── pages/                   # OverviewPage, ProjectsPage, SettingsPage
│   ├── services/
│   │   ├── socket.js            # the single socket.io-client instance
│   │   └── projectsApi.js       # simulated API (localStorage + latency)
│   ├── utils/date.js
│   ├── App.jsx                  # routes
│   └── main.jsx                 # entry: Provider, initial data load
└── tests/projects.test.js
```

The code is grouped **by feature** (projects, realtime, toasts), so everything about one concern sits together. Generic UI pieces live in `components/`.

## Redux state management

The store has three slices:

| Slice | State | Why it is global |
| --- | --- | --- |
| `projects` | `items`, `status` (idle/loading/succeeded/failed), `error` | Shared by the table, cards, sidebar counts, the dashboard and the socket. This is the single source of truth. |
| `realtime` | `connection`, `enabled`, `activity` | The connection indicator appears in three places, and Settings controls it. |
| `toasts` | a queue of notifications | Any feature can show a toast by dispatching one action. |

- **Actions**: `projectAdded`, `projectUpdated`, `projectDeleted`, `projectStatusUpdated`, `projectsReset` and `loadProjects` (an async thunk with loading and error states).
  - `prepare` callbacks generate IDs and timestamps, so the reducers stay pure.
- **Derived data is computed, never stored**:
  - `selectVisibleProjects(state, { status, query, sort })` is a memoised selector over the pure function `filterAndSortProjects()`.
  - Filtering returns a new array, so search, filters and sorting never change the stored projects.
  - `selectStatusCounts` feeds the summary cards, filter tabs and sidebar.
- **UI-only state stays local**: search text, sort order and which dialog is open. The status filter lives in the URL on the project pages.
- **Logic stays out of components**: `useProjectDialogs` holds the dispatch and toast logic for create, edit and delete. Components receive data and callbacks.

## WebSocket implementation

```
server/index.js ──emit "project:statusUpdated" { projectId, status, updatedAt }──▶ socket.io-client
                                                                                      │
useProjectSocket (mounted once in AppLayout) ─ socket.on(...) ─▶ dispatch(remoteStatusReceived(update))
                                                                                      │
remoteStatusReceived thunk: ignores unknown/deleted projects, invalid statuses and no-op changes
   ├─ dispatch(projectStatusUpdated(update))  → table, cards, counts re-render
   └─ dispatch(activityLogged({...}))         → live activity feed
```

- **Server**:
  - Every `UPDATE_INTERVAL_MS` it picks a project and moves it to a different status. It only does this while at least one client is connected.
  - It remembers what it last sent, so every event is a real change.
- **Matching IDs**: the client and the server both import `shared/projects.js`, so they agree on project IDs and status values.
- **One connection, no duplicate listeners**:
  - `services/socket.js` creates one socket with `autoConnect: false`.
  - The hook registers named handlers and removes exactly those in its cleanup, then disconnects.
  - React StrictMode mounts the hook, cleans it up and mounts it again, and that still leaves one connection and one set of listeners.
- **Connection state**:
  - The UI shows `connecting` before the first connection and `connected` on success.
  - It shows `disconnected` on a disconnect or connection error. Socket.IO's built-in retries (backoff up to 5s) bring it back to `connected` when the server returns.
  - Turning live updates off in Settings removes the listeners and closes the socket.
- **Untrusted input**: the payload is checked in the thunk and again in the reducer, so a bad event can't corrupt the state.

## Key technical decisions (interview notes)

1. **Redux holds only shared data.** The project list is used by many components, so it lives in Redux. Search text and the open dialog belong to a single screen, so they stay in local state. Putting everything in Redux would only add boilerplate.
2. **Filter and sort with selectors, never inside reducers.** The stored list is never changed by viewing it. `filterAndSortProjects` is a pure function, so it is easy to test, and `createSelector` memoises it.
3. **The socket lives outside React; the hook only connects it.** Creating the socket in a module means re-renders can't create new connections. The hook just attaches listeners and removes them on cleanup. That is the standard way to avoid duplicate listeners.
4. **Socket events go through a thunk.** The thunk can read the current state, for example to skip a project the user just deleted or to record the old status for the activity feed. Then it dispatches ordinary actions.
5. **Shared seed data between client and server** guarantees that the IDs match, which the assignment requires, with no database.
6. **The native `<dialog>` element** gives a focus trap, Escape handling and a modal backdrop with very little code. Mounting the component opens it, and unmounting closes it.
7. **The URL drives the status filter on project pages**, so "In Progress" is a real, shareable page. The browser's back button works too.
8. **The initial load runs outside React** (`store.dispatch(loadProjects())` in `main.jsx`), so it needs no `useEffect` and StrictMode can't trigger a second request.

## Testing

- `npm test` runs 5 tests covering:
  - CRUD reducers and status counts
  - Rejection of invalid or unknown socket payloads
  - The `remoteStatusReceived` thunk
  - Search, filter and sort working together (and not mutating the source)
  - Form validation
- During development the app was also checked in a real browser (Edge, driven by Playwright) at desktop, tablet and phone sizes. The checks covered:
  - Seed data rendering, create, edit and delete with toasts and updated counts
  - Validation messages and the Escape key
  - Combined search, filter and sort, including the empty state
  - Live socket updates reaching the table and the activity feed
  - Pausing and resuming in Settings
  - Killing the server (shows Disconnected) and restarting it (reconnects automatically)
  - Persistence after reload, and the mobile drawer
  - No console errors

  That browser script isn't part of this repository.

## Deployment

The frontend is a static Vite build (`npm run build` → `dist/`). `vercel.json` adds the SPA rewrite for hosts such as Vercel.

The realtime server is a long-running Node process, so it needs a host that supports WebSockets (for example Render, Railway or Fly.io). Serverless functions won't work. When you deploy both:

1. Set `VITE_SOCKET_URL` to the server's public URL before you build the frontend.
2. Set `CLIENT_ORIGIN` on the server to the frontend's URL.

Without the server, the app still works fully. The indicator just shows Disconnected.

## Known limitations

- **No backend persistence.** Projects are stored in each browser's `localStorage`, so two browsers don't share CRUD changes. Replacing the two functions in `services/projectsApi.js` with `fetch` calls is the upgrade path.
- **The simulated server only knows the seed projects.** Projects you create never get live updates, and events for deleted projects are ignored.
- **The server's status changes are random and in memory.** Restarting it resets its view of the statuses.
- **In development, StrictMode briefly opens and then closes an extra handshake** when the page loads. The server drops it within its ping timeout. This doesn't happen in production builds.
- **Relative times** ("3 days ago") refresh when the list re-renders (which happens on every live update), not on a timer.
- **No authentication, multi-user presence or dark mode.** These are out of scope for this assignment.
