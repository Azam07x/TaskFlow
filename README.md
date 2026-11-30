# Avenroo TaskFlow — Task Management Dashboard

A modern, responsive, production-ready **Task Management Dashboard** built with **React.js (Hooks)**, **HTML5**, **CSS3**, **JavaScript (ES6+)**, and **Browser Local Storage**. Designed and engineered for the Avenroo Technologies Web Development Internship Assessment.

---

## Project Overview

**Avenroo TaskFlow** goes beyond a basic to-do list by offering a full-featured task management workspace with live KPI summary cards, multi-criteria filtering, case-insensitive search, sorting, due-date status tracking (`Overdue`, `Due Today`, `Upcoming`), a drag-and-drop Kanban board, real-time analytics, and persistent Light/Dark theming.

---

## Features

### Core (Mandatory) Features
- **Dynamic Dashboard Overview**: Live statistics cards for **Total Tasks**, **Pending Tasks**, **In Progress Tasks**, and **Completed Tasks** with icons, contextual captions, and automatic updates.
- **Create Tasks (`Add Task` Modal)**:
  - Required **Task Title** with inline validation (blocks empty/whitespace-only titles, enforces length limits).
  - Optional **Description** (with character counter up to 600 characters).
  - **Priority** (`Low`, `Medium`, `High`) and **Status** (`Pending`, `In Progress`, `Completed`).
  - Optional **Due Date** picker.
  - Submission guard preventing duplicate tasks from rapid repeated clicks, plus automatic form reset after submission.
- **Edit Tasks**: Pre-populated modal preserving each task's unique `id` and `createdAt` timestamp while updating `updatedAt`.
- **Delete Tasks**: Custom confirmation modal (`ConfirmDeleteModal`) displaying the task title before permanent deletion.
- **Priority & Status Management**: Accessible badges combining both color and icons (`react-icons/fi`), plus a quick inline status selector on every task card.
- **Search & Multi-Filter Controls**:
  - Case-insensitive dynamic search across both task **titles** and **descriptions**.
  - Filter simultaneously by **Status** (`All Tasks`, `Pending`, `In Progress`, `Completed`) and **Priority** (`All Priorities`, `Low`, `Medium`, `High`).
  - Contextual empty states for both an empty workspace and zero search/filter matches, with one-click reset and optional sample data loader.
- **Local Storage Persistence**: Automatic read/write persistence with graceful handling of empty or corrupted Local Storage payloads.

### Bonus Features Implemented
- **Sorting**: Sort filtered tasks by `Newest First`, `Oldest First`, `Due Date (Earliest)`, or `Priority (Highest)`.
- **Due Date Intelligence**: Automatically flags active tasks as `Overdue`, `Due Today`, or `Upcoming`.
- **Productivity Analytics View**: Real-time overall completion rate bar, status breakdown, priority distribution, and deadline health summary.
- **Light / Dark Theme Toggle**: Accessible theme switcher persisted in Local Storage (`avenroo_theme_v1`) with system preference fallback.
- **Kanban Board with Drag-and-Drop**: Switch between **Grid** and **Board** views and drag tasks across `Pending`, `In Progress`, and `Completed` columns using native HTML5 drag-and-drop.
- **Responsive Design**: Optimized for desktop, laptop, tablet, and mobile viewports (collapsible mobile navigation drawer, adaptive grids, zero horizontal overflow).

---

## Technologies Used

- **HTML5** (Semantic elements, accessible dialog & form attributes)
- **CSS3** (Custom properties, CSS Grid, Flexbox, responsive media queries, Light/Dark theme tokens)
- **JavaScript (ES6+)** (Modules, array/object helpers, `crypto.randomUUID`)
- **React.js 19** (Functional components exclusively, `useState`, `useEffect`, `useRef`)
- **React Icons (`react-icons/fi`)** (Feather icon set)
- **Vite 8** (Fast development server and production bundler)

---

## Project Structure

```text
avenroo-task-dashboard/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AnalyticsSection.jsx
│   │   ├── ConfirmDeleteModal.jsx
│   │   ├── DashboardStats.jsx
│   │   ├── EmptyState.jsx
│   │   ├── FilterBar.jsx
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StatCard.jsx
│   │   ├── TaskBoard.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskList.jsx
│   │   └── ThemeToggle.jsx
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── styles/
│   │   ├── components.css
│   │   ├── dashboard.css
│   │   ├── global.css
│   │   └── responsive.css
│   ├── utils/
│   │   └── taskHelpers.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

---

## Installation Instructions

1. **Clone the repository** (or download the project folder):
   ```bash
   git clone <your-repository-url>
   cd avenroo-task-dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

---

## How to Run Locally

- **Start the development server**:
  ```bash
  npm run dev
  ```
  Open the local URL printed in the terminal (typically `http://localhost:5173`).

- **Run the linter**:
  ```bash
  npm run lint
  ```

- **Create a production build**:
  ```bash
  npm run build
  ```

- **Preview the production build locally**:
  ```bash
  npm run preview
  ```

---

## How Local Storage Works

Task and theme persistence is managed by the custom `useLocalStorage` hook in `src/hooks/useLocalStorage.js`:

1. **Lazy Initialization on Startup**: Inside `useState(() => ...)`, the hook reads `avenroo_tasks_v1` (and `avenroo_theme_v1`) synchronously on initial mount so existing saved data is never overwritten by an empty initial state.
2. **Validation & Recovery**: Loaded JSON is passed through `sanitizeTasks()` (`src/utils/taskHelpers.js`), which verifies array structure, trims fields, normalizes valid `priority`/`status` values, and safely falls back to `[]` if Local Storage is empty or contains malformed JSON.
3. **Automatic Synchronization**: A `useEffect` hook watches state changes and writes updated JSON to `window.localStorage` whenever tasks are added, edited, status-updated, or deleted.

---

## Screenshots

> _Placeholder: Add screenshots of the Desktop Dashboard (Light & Dark Mode), Kanban Board view, and Mobile responsive layout after deploying._

- **Desktop Dashboard View**: `screenshots/desktop-dashboard.png` *(placeholder)*
- **Kanban Board & Analytics**: `screenshots/analytics-board.png` *(placeholder)*
- **Mobile Responsive View**: `screenshots/mobile-view.png` *(placeholder)*

---

## Deployment (Vercel / Netlify)

This Vite + React project produces a static `dist/` bundle and is ready for one-click deployment:

- **Vercel**: Import the GitHub repository, keep the default **Framework Preset: Vite**, Build Command `npm run build`, and Output Directory `dist`.
- **Netlify**: Connect the GitHub repository, set Build Command to `npm run build`, and Publish Directory to `dist`.

---

## Future Improvements

- Task categories/tags and custom color labels.
- Subtasks / checklists inside each task card.
- JSON / CSV export and import for task backups.
- Optional cloud backend sync with user authentication.
