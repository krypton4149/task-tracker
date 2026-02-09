import { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setStateFromImport } from '../store/tasksSlice';
import { selectTasksState } from '../store/selectors';

/**
 * Export current state as JSON file; import from JSON file.
 */
export function ExportImport() {
  const dispatch = useDispatch();
  const state = useSelector(selectTasksState);
  const inputRef = useRef(null);

  const handleExport = () => {
    const data = {
      version: 1,
      exportedAt: new Date().toISOString(),
      tasks: state.tasks,
      taskOrder: state.taskOrder,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `task-tracker-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        const tasks = Array.isArray(data.tasks) ? data.tasks : [];
        const taskOrder = Array.isArray(data.taskOrder)
          ? data.taskOrder
          : tasks.map((t) => t.id);
        dispatch(setStateFromImport({ tasks, taskOrder }));
      } catch (err) {
        console.error('Import failed', err);
        alert('Invalid file. Please use an exported task-tracker JSON file.');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  };

  return (
    <div className="export-import" role="group" aria-label="Export and import data">
      <button
        type="button"
        className="btn btn-ghost"
        onClick={handleExport}
        aria-label="Export tasks as JSON file"
        title="Export"
      >
        Export
      </button>
      <input
        ref={inputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleImport}
        className="export-import-input"
        aria-label="Import tasks from JSON file"
        title="Import"
      />
      <button
        type="button"
        className="btn btn-ghost"
        onClick={() => inputRef.current?.click()}
        aria-label="Import tasks from file"
      >
        Import
      </button>
    </div>
  );
}
