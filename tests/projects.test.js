import { test } from 'node:test';
import assert from 'node:assert/strict';
import { configureStore } from '@reduxjs/toolkit';
import projectsReducer, {
  projectAdded,
  projectDeleted,
  projectStatusUpdated,
  projectUpdated,
  projectsReset,
} from '../src/features/projects/projectsSlice.js';
import realtimeReducer, { remoteStatusReceived } from '../src/features/realtime/realtimeSlice.js';
import { filterAndSortProjects, selectStatusCounts } from '../src/features/projects/projectSelectors.js';
import { validateProject } from '../src/features/projects/validateProject.js';
import { SEED_PROJECTS } from '../shared/projects.js';

const makeStore = () => {
  const store = configureStore({ reducer: { projects: projectsReducer, realtime: realtimeReducer } });
  store.dispatch(projectsReset());
  return store;
};

test('create, update and delete keep the collection and counts consistent', () => {
  const store = makeStore();
  store.dispatch(projectAdded({ name: '  Billing Revamp ', description: 'New invoices', status: 'planned' }));
  let { items } = store.getState().projects;
  assert.equal(items.length, SEED_PROJECTS.length + 1);
  assert.equal(items[0].name, 'Billing Revamp');
  assert.equal(items[0].createdAt, items[0].updatedAt);

  const created = items[0];
  store.dispatch(projectUpdated({ ...created, name: 'Billing v2', status: 'completed' }));
  items = store.getState().projects.items;
  assert.equal(items[0].name, 'Billing v2');
  assert.equal(items[0].createdAt, created.createdAt);
  assert.equal(selectStatusCounts(store.getState()).completed, 3);

  store.dispatch(projectDeleted(created.id));
  assert.equal(store.getState().projects.items.length, SEED_PROJECTS.length);
});

test('status updates ignore unknown projects and invalid statuses', () => {
  const store = makeStore();
  const before = store.getState().projects.items;
  store.dispatch(projectStatusUpdated({ projectId: 'missing', status: 'completed', updatedAt: 'x' }));
  store.dispatch(projectStatusUpdated({ projectId: 'prj-website-redesign', status: 'bogus', updatedAt: 'x' }));
  assert.equal(store.getState().projects.items, before);
});

test('remote status event updates the project and logs activity once', () => {
  const store = makeStore();
  const update = { projectId: 'prj-customer-portal', status: 'in_progress', updatedAt: '2026-11-30T10:00:00.000Z' };
  store.dispatch(remoteStatusReceived(update));
  store.dispatch(remoteStatusReceived(update)); // same status again: no-op
  const project = store.getState().projects.items.find((p) => p.id === update.projectId);
  assert.equal(project.status, 'in_progress');
  assert.equal(project.updatedAt, update.updatedAt);
  assert.equal(store.getState().realtime.activity.length, 1);
  assert.equal(store.getState().realtime.activity[0].from, 'planned');
});

test('search, filter and sort combine without mutating the source', () => {
  const source = [...SEED_PROJECTS];
  const result = filterAndSortProjects(source, { status: 'in_progress', query: 'APP', sort: 'name-asc' });
  assert.deepEqual(
    result.map((p) => p.name),
    ['Mobile App Development'],
  );
  // "component" only appears in a description
  assert.deepEqual(
    filterAndSortProjects(source, { query: 'component' }).map((p) => p.id),
    ['prj-design-system'],
  );
  const oldest = filterAndSortProjects(source, { sort: 'oldest' });
  assert.equal(oldest[0].id, 'prj-api-docs');
  assert.equal(filterAndSortProjects(source, { sort: 'name-desc' })[0].name, 'Website Redesign');
  assert.deepEqual(source, SEED_PROJECTS);
});

test('validation rejects empty and duplicate names', () => {
  const base = { name: '   ', description: '', status: 'planned' };
  assert.ok(validateProject(base).name);
  assert.ok(validateProject({ ...base, name: 'website redesign' }, SEED_PROJECTS).name);
  assert.deepEqual(validateProject({ ...base, name: 'Website Redesign' }, SEED_PROJECTS, 'prj-website-redesign'), {});
  assert.ok(validateProject({ ...base, name: 'Ok', status: 'done' }).status);
});
