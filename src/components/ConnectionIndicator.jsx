import { useSelector } from 'react-redux';
import { selectConnectionState } from '../features/realtime/realtimeSlice.js';

const STATES = {
  connected: { label: 'Connected', dot: 'bg-emerald-500', hint: 'Receiving live status updates' },
  connecting: { label: 'Connecting', dot: 'bg-amber-400 motion-safe:animate-pulse', hint: 'Connecting to the realtime server' },
  disconnected: { label: 'Disconnected', dot: 'bg-red-500', hint: 'Realtime server unreachable, retrying automatically' },
  paused: { label: 'Paused', dot: 'bg-zinc-400', hint: 'Live updates are paused in Settings' },
};

export function ConnectionIndicator({ className = '' }) {
  const meta = STATES[useSelector(selectConnectionState)];
  return (
    <span title={meta.hint} className={`inline-flex items-center gap-2 text-xs font-medium text-zinc-600 ${className}`}>
      <span className={`size-2 rounded-full ${meta.dot}`} aria-hidden="true" />
      {meta.label}
      <span className="sr-only">: {meta.hint}</span>
    </span>
  );
}
