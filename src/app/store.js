import { configureStore } from '@reduxjs/toolkit';
import projectsReducer from '../features/projects/projectsSlice.js';
import realtimeReducer from '../features/realtime/realtimeSlice.js';
import toastsReducer from '../features/toasts/toastsSlice.js';
import { saveProjects } from '../services/projectsApi.js';

export const store = configureStore({
  reducer: {
    projects: projectsReducer,
    realtime: realtimeReducer,
    toasts: toastsReducer,
  },
});

// Persist the project collection whenever it changes, so CRUD work survives a page refresh.
let lastSavedItems = null;
store.subscribe(() => {
  const { items, status } = store.getState().projects;
  if (status === 'succeeded' && items !== lastSavedItems) {
    lastSavedItems = items;
    saveProjects(items);
  }
});
