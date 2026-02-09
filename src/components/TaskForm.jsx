import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask } from '../store/tasksSlice';
import { PRIORITIES, PRIORITY_LABELS } from '../constants';
import { selectCategories } from '../store/selectors';

/**
 * Form to create a new task. Supports title, priority, and category.
 */
export function TaskForm() {
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState(PRIORITIES.MEDIUM);
  const [category, setCategory] = useState('');
  const [customCategory, setCustomCategory] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const cat = (customCategory || category || '').trim();
    dispatch(addTask({ title: title.trim() || 'Untitled Task', priority, category: cat }));
    setTitle('');
    setCategory('');
    setCustomCategory('');
    setPriority(PRIORITIES.MEDIUM);
  };

  return (
    <form
      className="task-form"
      onSubmit={handleSubmit}
      aria-label="Add new task"
    >
      <div className="task-form-row">
        <label htmlFor="task-title" className="sr-only">
          Task title
        </label>
        <input
          id="task-title"
          type="text"
          className="task-form-input"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoComplete="off"
          aria-describedby="task-title-hint"
        />
        <button type="submit" className="btn btn-primary" aria-label="Add task">
          Add
        </button>
      </div>
      <div id="task-title-hint" className="sr-only">
        Enter task title and press Add or Enter
      </div>
      <div className="task-form-options">
        <div className="task-form-group">
          <label htmlFor="task-priority">Priority</label>
          <select
            id="task-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            aria-label="Task priority"
          >
            {Object.entries(PRIORITY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="task-form-group">
          <label htmlFor="task-category">Category</label>
          <select
            id="task-category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              if (!e.target.value) setCustomCategory('');
            }}
            aria-label="Task category"
          >
            <option value="">— None —</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div className="task-form-group">
          <label htmlFor="task-custom-category">Or new category</label>
          <input
            id="task-custom-category"
            type="text"
            className="task-form-input task-form-input--sm"
            placeholder="New category"
            value={customCategory}
            onChange={(e) => {
              setCustomCategory(e.target.value);
              if (e.target.value) setCategory('');
            }}
            autoComplete="off"
            aria-label="New category name"
          />
        </div>
      </div>
    </form>
  );
}
