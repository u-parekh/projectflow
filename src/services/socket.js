import { io } from 'socket.io-client';

export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:4000';

export const SOCKET_EVENTS = {
  projectStatusUpdated: 'project:statusUpdated',
};

// One shared socket for the whole app. useProjectSocket opens and closes it,
// so React re-renders never create a second connection.
export const socket = io(SOCKET_URL, {
  autoConnect: false,
  reconnectionDelayMax: 5000,
});
