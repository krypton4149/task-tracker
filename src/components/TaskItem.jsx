import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { updateTask, deleteTask, toggleTask } from '../store/tasksSlice';
import { PRIORITY_LABELS } from '../constants';
import { cn } from '../utils/cn';

const PRIORITY_CLASS = {
  low: 'priority-low',
  medium: 'priority-medium',
  high: 'priority-high',
};

/**
 * Single task row: checkbox, title, category, priority, edit/delete.
 * Used inside a sortable context.
 */
export function TaskItem({ task, isSortable = true }) {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    disabled: !isSortable,
  });

  const style = transform
    ? {
        transform: CSS.Transform.toString(transform),
        transition,
      }
    : undefined;

  const handleSaveEdit = () => {
    const t = editTitle.trim();
    if (t && t !== task.title) {
      dispatch(updateTask({ id: task.id, title: t }));
    }
    setEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSaveEdit();
    if (e.key === 'Escape') {
      setEditTitle(task.title);
      setEditing(false);
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'task-item',
        task.completed && 'task-item--completed',
        isDragging && 'task-item--dragging',
        PRIORITY_CLASS[task.priority] || 'priority-medium'
      )}
      data-task-id={task.id}
      role="listitem"
    >
      <div className="task-item-drag" {...(isSortable ? { ...attributes, ...listeners } : {})} aria-label="Drag to reorder">
        <span className="drag-handle" aria-hidden>⋮⋮</span>
      </div>
      <button
        type="button"
        className="task-item-checkbox"
        onClick={() => dispatch(toggleTask(task.id))}
        aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
        aria-pressed={task.completed}
      >
        {task.completed ? '✓' : ''}
      </button>
      <div className="task-item-body">
        {editing ? (
          <input
            type="text"
            className="task-item-edit"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleSaveEdit}
            onKeyDown={handleKeyDown}
            autoFocus
            aria-label="Edit task title"
          />
        ) : (
          <button
            type="button"
            className="task-item-title"
            onClick={() => setEditing(true)}
            aria-label={`Edit task: ${task.title}`}
          >
            {task.title}
          </button>
        )}
        {(task.category || task.priority) && (
          <div className="task-item-meta">
            {task.category && (
              <span className="task-item-category">{task.category}</span>
            )}
            <span className="task-item-priority" title="Priority">
              {PRIORITY_LABELS[task.priority] || task.priority}
            </span>
          </div>
        )}
      </div>
      <button
        type="button"
        className="task-item-delete"
        onClick={() => dispatch(deleteTask(task.id))}
        aria-label={`Delete task: ${task.title}`}
      >
        ×
      </button>
    </div>
  );
}
