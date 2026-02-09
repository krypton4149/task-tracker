import { useState } from 'react';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { FilterBar } from './components/FilterBar';
import { SearchBar } from './components/SearchBar';
import { Dashboard } from './components/Dashboard';
import { UndoRedo } from './components/UndoRedo';
import { ExportImport } from './components/ExportImport';
import { ShareMock } from './components/ShareMock';
import './App.css';

function App() {
  const [showDashboard, setShowDashboard] = useState(false);

  return (
    <div className="app" role="application" aria-label="Task Tracker">
      <header className="header">
        <h1 className="header-title">Task Tracker</h1>
        <nav className="header-actions" aria-label="Actions">
          <UndoRedo />
          <ExportImport />
          <ShareMock />
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setShowDashboard((v) => !v)}
            aria-expanded={showDashboard}
            aria-label={showDashboard ? 'Hide dashboard' : 'Show statistics dashboard'}
          >
            {showDashboard ? 'Hide stats' : 'Stats'}
          </button>
        </nav>
      </header>

      <main className="main">
        {showDashboard && (
          <Dashboard />
        )}
        <section className="tasks-section" aria-label="Tasks">
          <TaskForm />
          <SearchBar />
          <FilterBar />
          <TaskList />
        </section>
      </main>

      <footer className="footer">
        <p>Drag tasks to reorder. Use keyboard: Tab to navigate, Enter to activate.</p>
      </footer>
    </div>
  );
}

export default App;
