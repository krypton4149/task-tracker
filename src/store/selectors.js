import { createSelector } from '@reduxjs/toolkit';
import { FILTER_STATUS } from '../constants';

/** Raw state */
export const selectTasksState = (state) => state.tasks;
export const selectTasks = (state) => state.tasks.tasks;
export const selectTaskOrder = (state) => state.tasks.taskOrder;
export const selectFilter = (state) => state.tasks.filter;
export const selectSearchQuery = (state) => state.tasks.searchQuery;
export const selectHistory = (state) => state.tasks.history;
export const selectHistoryIndex = (state) => state.tasks.historyIndex;

/** Tasks ordered by taskOrder */
export const selectOrderedTasks = createSelector(
  [selectTasks, selectTaskOrder],
  (tasks, order) => {
    const byId = Object.fromEntries(tasks.map((t) => [t.id, t]));
    const ordered = [];
    for (const id of order) {
      if (byId[id]) ordered.push(byId[id]);
    }
    ordered.push(...tasks.filter((t) => !order.includes(t.id)));
    return ordered;
  }
);

/** Filter + search applied */
export const selectFilteredTasks = createSelector(
  [selectOrderedTasks, selectFilter, selectSearchQuery],
  (tasks, filter, searchQuery) => {
    let list = tasks;
    if (filter === FILTER_STATUS.ACTIVE)
      list = list.filter((t) => !t.completed);
    if (filter === FILTER_STATUS.COMPLETED)
      list = list.filter((t) => t.completed);
    const q = (searchQuery || '').trim().toLowerCase();
    if (q)
      list = list.filter(
        (t) =>
          (t.title && t.title.toLowerCase().includes(q)) ||
          (t.category && t.category.toLowerCase().includes(q))
      );
    return list;
  }
);

/** Unique categories from all tasks */
export const selectCategories = createSelector([selectTasks], (tasks) => {
  const set = new Set();
  tasks.forEach((t) => {
    if (t.category && t.category.trim()) set.add(t.category.trim());
  });
  return Array.from(set).sort();
});

/** Stats for dashboard */
export const selectTaskStats = createSelector([selectTasks], (tasks) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const active = total - completed;
  const byPriority = { low: 0, medium: 0, high: 0 };
  tasks.forEach((t) => {
    if (byPriority[t.priority] !== undefined) byPriority[t.priority]++;
  });
  return {
    total,
    completed,
    active,
    completionRate: total ? Math.round((completed / total) * 100) : 0,
    byPriority,
  };
});

/** Can undo/redo */
export const selectCanUndo = createSelector(
  [selectHistoryIndex],
  (idx) => idx >= 0
);
export const selectCanRedo = createSelector(
  [selectHistory, selectHistoryIndex],
  (history, idx) => history.length > 0 && idx < history.length - 1
);
