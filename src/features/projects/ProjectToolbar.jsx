import { Search, X } from 'lucide-react';
import { inputClass } from '../../components/formStyles.js';
import { SORT_OPTIONS } from './projectSelectors.js';
import { PROJECT_STATUSES, STATUS_META } from './status.js';

const FILTERS = [
  { value: 'all', label: 'All' },
  ...PROJECT_STATUSES.map((status) => ({ value: status, label: STATUS_META[status].label })),
];

export function ProjectToolbar({ status, onStatusChange, query, onQueryChange, sort, onSortChange, counts }) {
  return (
    <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
      <div role="group" aria-label="Filter by status" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <div className="inline-flex gap-1 rounded-lg bg-zinc-100 p-1">
          {FILTERS.map((filter) => {
            const isActive = filter.value === status;
            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => onStatusChange(filter.value)}
                className={`focus-ring inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive ? 'bg-white text-zinc-900 shadow-xs ring-1 ring-zinc-900/5' : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {filter.label}
                <span className={`text-xs tabular-nums ${isActive ? 'text-zinc-500' : 'text-zinc-400'}`}>
                  {counts[filter.value]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative sm:w-72">
          <label htmlFor="project-search" className="sr-only">
            Search projects
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-400"
            aria-hidden="true"
          />
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search name or description"
            autoComplete="off"
            className={`${inputClass} pr-9 pl-9`}
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Clear search"
              className="focus-ring absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-zinc-700"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="project-sort" className="text-sm whitespace-nowrap text-zinc-500">
            Sort by
          </label>
          <select
            id="project-sort"
            value={sort}
            onChange={(event) => onSortChange(event.target.value)}
            className={`${inputClass} sm:w-40`}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
