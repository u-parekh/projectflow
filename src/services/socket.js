import { io } from 'socket.io-client';

export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:4000';

export const SOCKET_EVENTS = {
  projectStatusUpdated: 'project:statusUpdated',
};

export const socket = io(SOCKET_URL, {
  autoConnect: false,
  reconnectionDelayMax: 5000,
});
