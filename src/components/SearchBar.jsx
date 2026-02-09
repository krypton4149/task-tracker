import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery } from '../store/tasksSlice';
import { selectSearchQuery } from '../store/selectors';

export function SearchBar() {
  const dispatch = useDispatch();
  const searchQuery = useSelector(selectSearchQuery);

  return (
    <div className="search-bar">
      <label htmlFor="search-tasks" className="sr-only">
        Search tasks
      </label>
      <input
        id="search-tasks"
        type="search"
        className="search-input"
        placeholder="Search by title or category…"
        value={searchQuery}
        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        aria-label="Search tasks by title or category"
        autoComplete="off"
      />
    </div>
  );
}
