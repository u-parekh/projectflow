import { Link } from 'react-router';
import { useSelector } from 'react-redux';
import { selectProjectsLoadStatus, selectStatusCounts } from './projectSelectors.js';
import { STATUS_META } from './status.js';

const CARDS = [
  { key: 'all', label: 'Total projects', to: '/projects' },
  { key: 'in_progress', label: 'In progress', to: '/projects/in-progress' },
  { key: 'completed', label: 'Completed', to: '/projects/completed' },
  { key: 'planned', label: 'Planned', to: '/projects/planned' },
];

export function SummaryCards() {
  const counts = useSelector(selectStatusCounts);
  const loaded = useSelector(selectProjectsLoadStatus) === 'succeeded';

  const caption = (key) => {
    if (key === 'all') return `${counts.on_hold} on hold`;
    const share = counts.all ? Math.round((counts[key] / counts.all) * 100) : 0;
    return `${share}% of all projects`;
  };

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {CARDS.map((card) => (
        <Link
          key={card.key}
          to={card.to}
          className="focus-ring rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300"
        >
          <p className="flex items-center gap-2 text-sm text-zinc-500">
            {card.key !== 'all' && (
              <span className={`size-2 rounded-full ${STATUS_META[card.key].dot}`} aria-hidden="true" />
            )}
            {card.label}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 tabular-nums">
            {loaded ? counts[card.key] : '–'}
          </p>
          <p className="mt-0.5 text-xs text-zinc-500">{loaded ? caption(card.key) : 'Loading…'}</p>
        </Link>
      ))}
    </div>
  );
}
