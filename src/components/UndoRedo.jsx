import { useDispatch, useSelector } from 'react-redux';
import { undo, redo } from '../store/tasksSlice';
import { selectCanUndo, selectCanRedo } from '../store/selectors';

export function UndoRedo() {
  const dispatch = useDispatch();
  const canUndo = useSelector(selectCanUndo);
  const canRedo = useSelector(selectCanRedo);

  return (
    <div className="undo-redo" role="group" aria-label="Undo and redo">
      <button
        type="button"
        className="btn btn-ghost"
        onClick={() => dispatch(undo())}
        disabled={!canUndo}
        aria-label="Undo last action"
        title="Undo"
      >
        Undo
      </button>
      <button
        type="button"
        className="btn btn-ghost"
        onClick={() => dispatch(redo())}
        disabled={!canRedo}
        aria-label="Redo"
        title="Redo"
      >
        Redo
      </button>
    </div>
  );
}
