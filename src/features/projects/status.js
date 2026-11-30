export { PROJECT_STATUSES } from '../../../shared/projects.js';

// Display details per status. Each badge pairs a 700/800 text shade with a light background (WCAG AA contrast).
export const STATUS_META = {
  planned: {
    label: 'Planned',
    slug: 'planned',
    badge: 'bg-slate-100 text-slate-700 ring-slate-500/20',
    dot: 'bg-slate-400',
  },
  in_progress: {
    label: 'In Progress',
    slug: 'in-progress',
    badge: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    dot: 'bg-blue-500',
  },
  completed: {
    label: 'Completed',
    slug: 'completed',
    badge: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    dot: 'bg-emerald-500',
  },
  on_hold: {
    label: 'On Hold',
    slug: 'on-hold',
    badge: 'bg-amber-50 text-amber-800 ring-amber-600/20',
    dot: 'bg-amber-500',
  },
};

/** Maps a URL segment such as "in-progress" to its status key; undefined when unknown. */
export function statusFromSlug(slug) {
  return Object.keys(STATUS_META).find((status) => STATUS_META[status].slug === slug);
}
