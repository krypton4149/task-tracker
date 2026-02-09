# Task Tracker

A React + Redux Task Tracker application for managing daily tasks with filtering, search, categories, priorities, drag-and-drop reordering, and persistence.

## Features

### Core
- **Task CRUD** — Create, read, update, and delete tasks
- **Task status** — Toggle completion via checkbox
- **Filtering** — Filter by All, Active, or Completed
- **Search** — Search by task title or category
- **Categories** — Assign categories; choose existing or create new
- **Priority levels** — Low, Medium, High with visual color coding

### Bonus
- **Statistics dashboard** — Total, active, completed counts; completion rate; priority breakdown (toggle via "Stats")
- **Undo / Redo** — History for task and order changes (in-memory, last 50 actions)
- **Share (mock)** — Copy current filtered task list as text to clipboard
- **Export / Import** — Export state as JSON; import from JSON file
- **Accessibility** — Semantic HTML, ARIA labels, keyboard navigation, focus visible, screen-reader hints
- **Responsive** — Mobile-first layout

### Technical
- **State** — Redux (Redux Toolkit) with a single `tasks` slice
- **Persistence** — `localStorage`; state is saved on every change and restored on load
- **Drag-and-drop** — @dnd-kit for reordering tasks (order persisted)

## Setup

```bash
cd task-tracker
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Build

```bash
npm run build
npm run preview   # preview production build
```

## Project structure

```
src/
├── components/       # UI components
│   ├── TaskForm.jsx
│   ├── TaskList.jsx
│   ├── TaskItem.jsx
│   ├── FilterBar.jsx
│   ├── SearchBar.jsx
│   ├── Dashboard.jsx
│   ├── UndoRedo.jsx
│   ├── ExportImport.jsx
│   └── ShareMock.jsx
├── store/
│   ├── index.js      # Redux store + localStorage subscribe
│   ├── tasksSlice.js # Tasks state and reducers
│   └── selectors.js  # Memoized selectors
├── constants.js
├── utils/
│   └── cn.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Usage

1. **Add task** — Type in the input, set priority and category, click Add (or press Enter).
2. **Complete** — Click the checkbox on a task.
3. **Edit** — Click the task title to edit inline; Enter to save, Escape to cancel.
4. **Reorder** — Drag the ⋮⋮ handle to reorder; order is saved.
5. **Filter** — Use All / Active / Completed.
6. **Search** — Type in the search box to filter by title or category.
7. **Stats** — Click "Stats" to show/hide the overview and priority chart.
8. **Undo / Redo** — Use header buttons after making changes.
9. **Export** — Download current tasks as JSON. **Import** — Choose a previously exported JSON file.

## Deployment

Build and deploy the `dist` folder to any static host (e.g. Netlify, Vercel):

```bash
npm run build
# Upload dist/ or connect repo for automatic deploys
```

## License

MIT
