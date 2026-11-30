import { createSlice, nanoid } from '@reduxjs/toolkit';
import { projectStatusUpdated } from '../projects/projectsSlice.js';
import { selectProjectById } from '../projects/projectSelectors.js';
import { PROJECT_STATUSES } from '../projects/status.js';

const MAX_ACTIVITY = 8;

const initialState = {
  connection: 'connecting',
  enabled: true,
  activity: [],
};

const realtimeSlice = createSlice({
  name: 'realtime',
  initialState,
  reducers: {
    connectionChanged(state, action) {
      state.connection = action.payload;
    },
    liveUpdatesToggled(state) {
      state.enabled = !state.enabled;
    },
    activityLogged(state, action) {
      state.activity = [action.payload, ...state.activity].slice(0, MAX_ACTIVITY);
    },
  },
});

export const { connectionChanged, liveUpdatesToggled, activityLogged } = realtimeSlice.actions;

export const remoteStatusReceived = (update) => (dispatch, getState) => {
  const project = selectProjectById(getState(), update?.projectId);
  if (!project || !PROJECT_STATUSES.includes(update.status) || project.status === update.status) return;

  dispatch(projectStatusUpdated(update));
  dispatch(
    activityLogged({
      id: nanoid(),
      projectId: project.id,
      projectName: project.name,
      from: project.status,
      to: update.status,
      at: update.updatedAt,
    }),
  );
};

export const selectLiveUpdatesEnabled = (state) => state.realtime.enabled;
export const selectConnectionState = (state) => (state.realtime.enabled ? state.realtime.connection : 'paused');
export const selectActivity = (state) => state.realtime.activity;

export default realtimeSlice.reducer;
