import { createSlice, nanoid } from '@reduxjs/toolkit';

const toastsSlice = createSlice({
  name: 'toasts',
  initialState: [],
  reducers: {
    toastShown: {
      reducer(state, action) {
        state.push(action.payload);
      },
      prepare: ({ message, tone = 'success' }) => ({ payload: { id: nanoid(), message, tone } }),
    },
    toastDismissed(state, action) {
      return state.filter((toast) => toast.id !== action.payload);
    },
  },
});

export const { toastShown, toastDismissed } = toastsSlice.actions;
export const selectToasts = (state) => state.toasts;
export default toastsSlice.reducer;
