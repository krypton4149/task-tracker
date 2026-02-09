import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './tasksSlice';
import { STORAGE_KEY } from '../constants';

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
});

// Persist to localStorage on state changes
store.subscribe(() => {
  try {
    const state = store.getState();
    const toPersist = {
      tasks: state.tasks.tasks,
      taskOrder: state.tasks.taskOrder,
      filter: state.tasks.filter,
      searchQuery: state.tasks.searchQuery,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toPersist));
  } catch (e) {
    console.warn('Failed to persist state', e);
  }
});

export default store;
