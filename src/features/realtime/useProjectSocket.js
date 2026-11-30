import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { socket, SOCKET_EVENTS } from '../../services/socket.js';
import { connectionChanged, remoteStatusReceived, selectLiveUpdatesEnabled } from './realtimeSlice.js';

export function useProjectSocket() {
  const dispatch = useDispatch();
  const enabled = useSelector(selectLiveUpdatesEnabled);

  useEffect(() => {
    if (!enabled) return undefined;

    const onConnect = () => dispatch(connectionChanged('connected'));
    const onDisconnected = () => dispatch(connectionChanged('disconnected'));
    const onStatusUpdated = (update) => dispatch(remoteStatusReceived(update));

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnected);
    socket.on('connect_error', onDisconnected);
    socket.on(SOCKET_EVENTS.projectStatusUpdated, onStatusUpdated);

    dispatch(connectionChanged('connecting'));
    socket.connect();

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnected);
      socket.off('connect_error', onDisconnected);
      socket.off(SOCKET_EVENTS.projectStatusUpdated, onStatusUpdated);
      socket.disconnect();
    };
  }, [enabled, dispatch]);
}
