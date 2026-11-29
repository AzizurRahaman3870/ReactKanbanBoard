# Kanban Board

A task management board built with React. Create tasks, set priorities, and drag cards between **To-Do**, **In-Progress**, and **Completed** columns. Everything is saved in the browser, so your board is still there after a refresh. No backend required.

![Kanban Board screenshot](./screenshot.png)

## Features

- **Add tasks** through a modal form (title, details, priority) into any column
- **Edit tasks** with the same form, pre-filled with the task's current values
- **Delete tasks** with a confirmation modal that names the task you're about to remove
- **Drag and drop** cards between columns using the native HTML5 drag events (no libraries)
- **Priority levels** (Low, Mid, High) shown through color-coded cards
- **Persistent storage** with `localStorage`, so tasks survive page refreshes
- **Unique task IDs** generated with `crypto.randomUUID()`

## Tech Stack

- **React** (functional components and hooks)
- **Context API** for global task state
- **Plain CSS** with CSS variables for the color palette
- **localStorage** for persistence

## What I Practiced

| Concept                   | Where it shows up                                                                                |
| ------------------------- | ------------------------------------------------------------------------------------------------ |
| Component composition     | `Board`, `Column`, `TaskCard`, `TaskForm`, `ConfirmationModal`                                   |
| Single source of truth    | One `tasks` array in state. The three columns are derived by filtering it, not stored separately |
| Context API               | `TaskProvider` and a custom `useTasks` hook replaced prop drilling                               |
| Controlled inputs         | The add and edit form                                                                            |
| Conditional rendering     | Modals open and close based on state                                                             |
| Lazy state initialization | Loading tasks from `localStorage` on the first render                                            |
| `useEffect`               | Saving tasks to storage whenever they change                                                     |
| Immutable updates         | Add, edit, delete, and move all return new arrays instead of mutating                            |
| Native drag and drop      | `dragstart`, `dragover`, `drop`, and `dragend` events                                            |

## Getting Started

```bash
# Clone the repository
git clone "https://github.com/AzizurRahaman3870/ReactKanbanBoard.git"
cd KanbanProject

# Install dependencies
npm install

# Start the development server
npm run dev
```

Then open the local URL printed in your terminal.

## Project Structure

```
src/
├── components/
│   ├── Board.jsx
│   ├── Column.jsx
│   ├── TaskCard.jsx
│   ├── TaskFormModal.jsx
│   └── ConfirmationModal.jsx
|
├── TaskContext.jsx
├── Tasks.js          # Seed data
├── Status.js         # Status constants
├── Priority.js       # Priority constants
└── utilities.js      # Helpers (e.g. formatDate)
```

## Known Limitations

- Cards can move between columns, but their order **within** a column can't be rearranged
- No search or filtering
- Light theme only
- The layout is designed for desktop screens and isn't fully responsive
- Data lives in one browser's `localStorage`, so it isn't shared across devices

## Possible Improvements

- Reorder cards within a column
- Search and a header showing total and completed counts
- Dark mode through a second context
- Responsive layout for tablets and phones
- Undo for the last action
- Backend integration for syncing across devices

## What I'd Do Differently

Starting with a single `tasks` state instead of one state per column would have saved me a refactor. I originally split tasks into three states with an effect, which caused empty-prop bugs and made moving a card between columns a two-step update. Deriving the column lists from one array fixed both problems.
