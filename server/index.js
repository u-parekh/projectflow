import { createServer } from 'node:http';
import { Server } from 'socket.io';
import { PROJECT_STATUSES, SEED_PROJECTS } from '../shared/projects.js';

const PORT = Number(process.env.PORT) || 4000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const UPDATE_INTERVAL_MS = Number(process.env.UPDATE_INTERVAL_MS) || 8000;

const httpServer = createServer((req, res) => {
  // Plain health check so it is easy to confirm the server is up.
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: true, clients: io.engine.clientsCount }));
});

const io = new Server(httpServer, {
  cors: { origin: CLIENT_ORIGIN.split(',').map((origin) => origin.trim()) },
});

// The server remembers the last status it sent for each project so every update is a real change.
const currentStatus = new Map(SEED_PROJECTS.map((project) => [project.id, project.status]));

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function createStatusUpdate() {
  const projectId = pickRandom([...currentStatus.keys()]);
  const status = pickRandom(PROJECT_STATUSES.filter((s) => s !== currentStatus.get(projectId)));
  currentStatus.set(projectId, status);
  return { projectId, status, updatedAt: new Date().toISOString() };
}

io.on('connection', (socket) => {
  console.log(`[socket] client connected   ${socket.id} (total: ${io.engine.clientsCount})`);
  socket.on('disconnect', (reason) => {
    console.log(`[socket] client disconnected ${socket.id} (${reason})`);
  });
});

setInterval(() => {
  if (io.engine.clientsCount === 0) return;
  const update = createStatusUpdate();
  io.emit('project:statusUpdated', update);
  console.log(`[socket] project:statusUpdated ${update.projectId} -> ${update.status}`);
}, UPDATE_INTERVAL_MS);

httpServer.listen(PORT, () => {
  console.log(`[socket] ProjectFlow realtime server on http://localhost:${PORT}`);
  console.log(`[socket] accepting ${CLIENT_ORIGIN}, emitting every ${UPDATE_INTERVAL_MS / 1000}s`);
});
