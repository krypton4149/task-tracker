import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';
import { FILTER_STATUS, PRIORITIES, HISTORY_MAX_SIZE, STORAGE_KEY } from '../constants';

/**
 * Deep clone state for history (undo/redo)
 */
function cloneForHistory(state) {
  return {
    tasks: state.tasks.map((t) => ({ ...t })),
    taskOrder: [...state.taskOrder],
  };
}

const loadInitialState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        tasks: parsed.tasks ?? [],
        taskOrder: parsed.taskOrder ?? (parsed.tasks ?? []).map((t) => t.id),
        filter: parsed.filter ?? FILTER_STATUS.ALL,
        searchQuery: parsed.searchQuery ?? '',
        history: [],
        historyIndex: -1,
      };
    }
  } catch (e) {
    console.warn('Failed to load state from localStorage', e);
  }
  return {
    tasks: [],
    taskOrder: [],
    filter: FILTER_STATUS.ALL,
    searchQuery: '',
    history: [],
    historyIndex: -1,
  };
};

const initialState = loadInitialState();

const pushHistory = (state) => {
  const snapshot = cloneForHistory(state);
  state.history = state.history.slice(0, state.historyIndex + 1);
  state.history.push(snapshot);
  if (state.history.length > HISTORY_MAX_SIZE) state.history.shift();
  else state.historyIndex = state.history.length - 1;
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: {
      prepare: ({ title, priority = PRIORITIES.MEDIUM, category = '' }) => ({
        payload: {
          id: uuidv4(),
          title: title?.trim() || 'Untitled Task',
          completed: false,
          priority,
          category: category?.trim() ?? '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      }),
      reducer: (state, action) => {
        pushHistory(state);
        state.tasks.push(action.payload);
        state.taskOrder.push(action.payload.id);
      },
    },
    updateTask: (state, action) => {
      const { id, ...updates } = action.payload;
      const task = state.tasks.find((t) => t.id === id);
      if (task) {
        pushHistory(state);
        Object.assign(task, updates, { updatedAt: new Date().toISOString() });
      }
    },
    deleteTask: (state, action) => {
      const id = action.payload;
      pushHistory(state);
      state.tasks = state.tasks.filter((t) => t.id !== id);
      state.taskOrder = state.taskOrder.filter((x) => x !== id);
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) {
        pushHistory(state);
        task.completed = !task.completed;
        task.updatedAt = new Date().toISOString();
      }
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload ?? '';
    },
    reorderTasks: (state, action) => {
      const orderedIds = action.payload;
      if (!Array.isArray(orderedIds) || orderedIds.length === 0) return;
      pushHistory(state);
      state.taskOrder = orderedIds.filter((id) =>
        state.tasks.some((t) => t.id === id)
      );
      const existingIds = new Set(state.taskOrder);
      state.taskOrder.push(
        ...state.tasks.filter((t) => !existingIds.has(t.id)).map((t) => t.id)
      );
    },
    undo: (state) => {
      if (state.historyIndex < 0) return;
      const snapshot = state.history[state.historyIndex];
      state.tasks = snapshot.tasks.map((t) => ({ ...t }));
      state.taskOrder = [...snapshot.taskOrder];
      state.historyIndex -= 1;
    },
    redo: (state) => {
      if (state.historyIndex >= state.history.length - 1) return;
      state.historyIndex += 1;
      const snapshot = state.history[state.historyIndex];
      state.tasks = snapshot.tasks.map((t) => ({ ...t }));
      state.taskOrder = [...snapshot.taskOrder];
    },
    setStateFromImport: (state, action) => {
      const { tasks, taskOrder } = action.payload;
      pushHistory(state);
      state.tasks = Array.isArray(tasks) ? tasks : [];
      state.taskOrder = Array.isArray(taskOrder)
        ? taskOrder
        : state.tasks.map((t) => t.id);
    },
    clearHistory: (state) => {
      state.history = [];
      state.historyIndex = -1;
    },
  },
});

export const {
  addTask,
  updateTask,
  deleteTask,
  toggleTask,
  setFilter,
  setSearchQuery,
  reorderTasks,
  undo,
  redo,
  setStateFromImport,
  clearHistory,
} = tasksSlice.actions;

export default tasksSlice.reducer;
