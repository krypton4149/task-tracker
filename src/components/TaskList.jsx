import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDispatch, useSelector } from 'react-redux';
import { reorderTasks } from '../store/tasksSlice';
import { selectFilteredTasks, selectTaskOrder } from '../store/selectors';
import { TaskItem } from './TaskItem';

/**
 * Sortable list of tasks. Drag handle to reorder; order is persisted.
 */
export function TaskList() {
  const dispatch = useDispatch();
  const tasks = useSelector(selectFilteredTasks);
  const taskOrder = useSelector(selectTaskOrder);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = taskOrder.indexOf(active.id);
    const newIndex = taskOrder.indexOf(over.id);
    if (oldIndex === -1 || newIndex === -1) return;
    const newOrder = arrayMove(taskOrder, oldIndex, newIndex);
    dispatch(reorderTasks(newOrder));
  };

  const ids = tasks.map((t) => t.id);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={ids} strategy={verticalListSortingStrategy}>
        <ul className="task-list" role="list" aria-label="Task list">
          {tasks.length === 0 ? (
            <li className="task-list-empty" aria-live="polite">
              No tasks match your filters. Add a task above or change filters.
            </li>
          ) : (
            tasks.map((task) => (
              <li key={task.id} className="task-list-item">
                <TaskItem task={task} isSortable={tasks.length > 1} />
              </li>
            ))
          )}
        </ul>
      </SortableContext>
    </DndContext>
  );
}
