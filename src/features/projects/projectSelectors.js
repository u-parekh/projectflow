import { createSelector } from '@reduxjs/toolkit';
import { PROJECT_STATUSES } from './status.js';

export const selectProjects = (state) => state.projects.items;
export const selectProjectsLoadStatus = (state) => state.projects.status;
export const selectProjectsError = (state) => state.projects.error;
export const selectProjectById = (state, id) => state.projects.items.find((project) => project.id === id);

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'name-asc', label: 'Name A–Z' },
  { value: 'name-desc', label: 'Name Z–A' },
];

const byName = (a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
const byCreatedAt = (a, b) => new Date(a.createdAt) - new Date(b.createdAt);

const COMPARATORS = {
  newest: (a, b) => byCreatedAt(b, a),
  oldest: byCreatedAt,
  'name-asc': byName,
  'name-desc': (a, b) => byName(b, a),
};

/** Pure: filter() returns a new array before sort(), so the Redux collection is never mutated. */
export function filterAndSortProjects(projects, { status = 'all', query = '', sort = 'newest' } = {}) {
  const needle = query.trim().toLowerCase();
  return projects
    .filter((project) => status === 'all' || project.status === status)
    .filter(
      (project) =>
        !needle ||
        project.name.toLowerCase().includes(needle) ||
        project.description.toLowerCase().includes(needle),
    )
    .sort(COMPARATORS[sort] ?? COMPARATORS.newest);
}

export const selectVisibleProjects = createSelector(
  [selectProjects, (_, criteria) => criteria.status, (_, criteria) => criteria.query, (_, criteria) => criteria.sort],
  (projects, status, query, sort) => filterAndSortProjects(projects, { status, query, sort }),
);

export const selectStatusCounts = createSelector([selectProjects], (projects) => {
  const counts = Object.fromEntries(PROJECT_STATUSES.map((status) => [status, 0]));
  for (const project of projects) counts[project.status] += 1;
  return { all: projects.length, ...counts };
});

export const selectRecentlyUpdated = createSelector([selectProjects], (projects) =>
  [...projects].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 5),
);
