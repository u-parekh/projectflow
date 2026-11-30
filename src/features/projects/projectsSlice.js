import { createAsyncThunk, createSlice, nanoid } from '@reduxjs/toolkit';
import { fetchProjects, getSeedProjects } from '../../services/projectsApi.js';
import { PROJECT_STATUSES } from './status.js';

export const loadProjects = createAsyncThunk('projects/load', () => fetchProjects());

const initialState = {
  items: [],
  status: 'idle', // idle | loading | succeeded | failed
  error: null,
};

const findProject = (state, id) => state.items.find((project) => project.id === id);

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    projectAdded: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },
      prepare({ name, description, status }) {
        const now = new Date().toISOString();
        return {
          payload: {
            id: `prj-${nanoid(10)}`,
            name: name.trim(),
            description: description.trim(),
            status,
            createdAt: now,
            updatedAt: now,
          },
        };
      },
    },
    projectUpdated: {
      reducer(state, action) {
        const project = findProject(state, action.payload.id);
        if (project) Object.assign(project, action.payload);
      },
      prepare({ id, name, description, status }) {
        return {
          payload: {
            id,
            name: name.trim(),
            description: description.trim(),
            status,
            updatedAt: new Date().toISOString(),
          },
        };
      },
    },
    projectDeleted(state, action) {
      state.items = state.items.filter((project) => project.id !== action.payload);
    },
    // Dispatched for realtime server events. Unknown projects and invalid statuses are ignored.
    projectStatusUpdated(state, action) {
      const { projectId, status, updatedAt } = action.payload;
      const project = findProject(state, projectId);
      if (project && PROJECT_STATUSES.includes(status)) {
        project.status = status;
        project.updatedAt = updatedAt;
      }
    },
    projectsReset: {
      reducer(state, action) {
        state.items = action.payload;
        state.status = 'succeeded';
        state.error = null;
      },
      prepare: () => ({ payload: getSeedProjects() }),
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadProjects.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadProjects.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(loadProjects.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { projectAdded, projectUpdated, projectDeleted, projectStatusUpdated, projectsReset } =
  projectsSlice.actions;

export default projectsSlice.reducer;
