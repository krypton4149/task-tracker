import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../store/tasksSlice';
import { selectFilter } from '../store/selectors';
import { FILTER_STATUS } from '../constants';
import { cn } from '../utils/cn';

const FILTERS = [
  { value: FILTER_STATUS.ALL, label: 'All' },
  { value: FILTER_STATUS.ACTIVE, label: 'Active' },
  { value: FILTER_STATUS.COMPLETED, label: 'Completed' },
];

export function FilterBar() {
  const dispatch = useDispatch();
  const current = useSelector(selectFilter);

  return (
    <div className="filter-bar" role="group" aria-label="Filter tasks by status">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className={cn('filter-btn', current === value && 'filter-btn--active')}
          onClick={() => dispatch(setFilter(value))}
          aria-pressed={current === value}
          aria-label={`Show ${label.toLowerCase()} tasks`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
