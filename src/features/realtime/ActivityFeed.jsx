import { useSelector } from 'react-redux';
import { ConnectionIndicator } from '../../components/ConnectionIndicator.jsx';
import { StatusBadge } from '../../components/StatusBadge.jsx';
import { formatTime } from '../../utils/date.js';
import { STATUS_META } from '../projects/status.js';
import { selectActivity, selectConnectionState } from './realtimeSlice.js';

const EMPTY_COPY = {
  connected: 'Listening for status changes. New updates from the team will appear here.',
  connecting: 'Connecting to the realtime server…',
  disconnected: 'The realtime server is unreachable. Start it with “npm run server”; the app reconnects automatically.',
  paused: 'Live updates are paused. Turn them back on in Settings.',
};

export function ActivityFeed() {
  const activity = useSelector(selectActivity);
  const connection = useSelector(selectConnectionState);

  return (
    <section aria-labelledby="activity-heading" className="flex flex-col rounded-xl border border-zinc-200 bg-white">
      <div className="flex items-center justify-between border-b border-zinc-100 px-4 py-3">
        <h2 id="activity-heading" className="text-sm font-semibold text-zinc-900">
          Live activity
        </h2>
        <ConnectionIndicator />
      </div>

      {activity.length === 0 ? (
        <p className="flex flex-1 items-center px-4 py-8 text-center text-sm text-zinc-500">{EMPTY_COPY[connection]}</p>
      ) : (
        <ol className="max-h-64 flex-1 divide-y divide-zinc-100 overflow-y-auto">
          {activity.map((item) => (
            <li key={item.id} className="px-4 py-3 text-sm">
              <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-zinc-700">
                <span className="font-medium text-zinc-900">{item.projectName}</span> moved to
                <StatusBadge status={item.to} />
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Was {STATUS_META[item.from].label} · <time dateTime={item.at}>{formatTime(item.at)}</time>
              </p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
