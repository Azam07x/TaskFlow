/**
 * Domain constants, validation helpers, date utilities, and task filtering/sorting
 * functions for the Avenroo TaskFlow application.
 */

export const PRIORITIES = ['Low', 'Medium', 'High'];
export const STATUSES = ['Pending', 'In Progress', 'Completed'];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'dueDate', label: 'Due Date (Earliest)' },
  { value: 'priority', label: 'Priority (Highest)' },
];

const PRIORITY_RANK = {
  High: 3,
  Medium: 2,
  Low: 1,
};

/**
 * Generates a unique identifier for a task using crypto.randomUUID when available,
 * falling back to a timestamp + random string combination.
 * @returns {string}
 */
export function generateTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Validates and normalizes an array of tasks loaded from Local Storage.
 * Drops malformed entries instead of crashing on corrupted storage data.
 * @param {unknown} rawData
 * @returns {Array<object>}
 */
export function sanitizeTasks(rawData) {
  if (!Array.isArray(rawData)) {
    return [];
  }

  return rawData
    .filter((item) => item && typeof item === 'object' && typeof item.title === 'string')
    .map((item) => {
      const trimmedTitle = item.title.trim();
      if (!trimmedTitle) return null;

      return {
        id: typeof item.id === 'string' && item.id.trim() ? item.id : generateTaskId(),
        title: trimmedTitle,
        description: typeof item.description === 'string' ? item.description.trim() : '',
        priority: PRIORITIES.includes(item.priority) ? item.priority : 'Medium',
        status: STATUSES.includes(item.status) ? item.status : 'Pending',
        dueDate: typeof item.dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item.dueDate)
          ? item.dueDate
          : '',
        createdAt: typeof item.createdAt === 'string' && !Number.isNaN(Date.parse(item.createdAt))
          ? item.createdAt
          : new Date().toISOString(),
        updatedAt: typeof item.updatedAt === 'string' && !Number.isNaN(Date.parse(item.updatedAt))
          ? item.updatedAt
          : new Date().toISOString(),
      };
    })
    .filter(Boolean);
}

/**
 * Validates task form fields and returns an errors object.
 * @param {{ title: string, description?: string, priority: string, status: string, dueDate?: string }} values
 * @returns {{ title?: string, description?: string, priority?: string, status?: string, dueDate?: string }}
 */
export function validateTaskForm(values) {
  const errors = {};
  const trimmedTitle = (values.title || '').trim();

  if (!trimmedTitle) {
    errors.title = 'Task title is required and cannot be empty.';
  } else if (trimmedTitle.length < 2) {
    errors.title = 'Task title must be at least 2 characters long.';
  } else if (trimmedTitle.length > 120) {
    errors.title = 'Task title cannot exceed 120 characters.';
  }

  if (values.description && values.description.trim().length > 600) {
    errors.description = 'Description cannot exceed 600 characters.';
  }

  if (!PRIORITIES.includes(values.priority)) {
    errors.priority = 'Please select a valid priority level.';
  }

  if (!STATUSES.includes(values.status)) {
    errors.status = 'Please select a valid task status.';
  }

  if (values.dueDate && !/^\d{4}-\d{2}-\d{2}$/.test(values.dueDate)) {
    errors.dueDate = 'Please provide a valid date (YYYY-MM-DD).';
  }

  return errors;
}

/**
 * Computes dashboard summary counts dynamically from the tasks list.
 * @param {Array<object>} tasks
 */
export function calculateTaskStats(tasks) {
  const total = tasks.length;
  let pending = 0;
  let inProgress = 0;
  let completed = 0;

  for (const task of tasks) {
    if (task.status === 'Pending') pending += 1;
    else if (task.status === 'In Progress') inProgress += 1;
    else if (task.status === 'Completed') completed += 1;
  }

  return { total, pending, inProgress, completed };
}

/**
 * Returns today's local date formatted as YYYY-MM-DD for accurate date comparisons.
 * @returns {string}
 */
export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Evaluates a task's due date status relative to today.
 * Completed tasks are never marked overdue.
 * @param {string} dueDate - YYYY-MM-DD string
 * @param {string} status
 * @returns {{ state: 'none' | 'completed' | 'overdue' | 'today' | 'upcoming', label: string }}
 */
export function getDueDateMeta(dueDate, status) {
  if (!dueDate) {
    return { state: 'none', label: '' };
  }

  if (status === 'Completed') {
    return { state: 'completed', label: 'Completed' };
  }

  const today = getTodayDateString();
  if (dueDate < today) {
    return { state: 'overdue', label: 'Overdue' };
  }
  if (dueDate === today) {
    return { state: 'today', label: 'Due Today' };
  }
  return { state: 'upcoming', label: 'Upcoming' };
}

/**
 * Formats a YYYY-MM-DD date string into a readable local display string.
 * @param {string} dateString
 * @returns {string}
 */
export function formatDisplayDate(dateString) {
  if (!dateString) return '';
  const [year, month, day] = dateString.split('-').map(Number);
  if (!year || !month || !day) return dateString;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Filters and sorts tasks according to search query, status, priority, and sort option.
 * @param {Array<object>} tasks
 * @param {{ searchQuery: string, statusFilter: string, priorityFilter: string, sortBy: string }} criteria
 * @returns {Array<object>}
 */
export function filterAndSortTasks(tasks, criteria) {
  const {
    searchQuery = '',
    statusFilter = 'All',
    priorityFilter = 'All',
    sortBy = 'newest',
  } = criteria;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = tasks.filter((task) => {
    const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;

    if (!matchesStatus || !matchesPriority) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const inTitle = task.title.toLowerCase().includes(normalizedQuery);
    const inDescription = (task.description || '').toLowerCase().includes(normalizedQuery);
    return inTitle || inDescription;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'oldest') {
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    }
    if (sortBy === 'dueDate') {
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return a.dueDate.localeCompare(b.dueDate);
    }
    if (sortBy === 'priority') {
      const rankDiff = (PRIORITY_RANK[b.priority] || 0) - (PRIORITY_RANK[a.priority] || 0);
      if (rankDiff !== 0) return rankDiff;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    // Default: newest first
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return sorted;
}

/**
 * Computes analytics breakdown dynamically from all tasks.
 * @param {Array<object>} tasks
 */
export function calculateAnalytics(tasks) {
  const total = tasks.length;
  const stats = calculateTaskStats(tasks);
  const completionRate = total === 0 ? 0 : Math.round((stats.completed / total) * 100);

  const priorityCounts = {
    High: tasks.filter((t) => t.priority === 'High').length,
    Medium: tasks.filter((t) => t.priority === 'Medium').length,
    Low: tasks.filter((t) => t.priority === 'Low').length,
  };

  let overdueCount = 0;
  let dueTodayCount = 0;
  let upcomingCount = 0;

  for (const task of tasks) {
    const meta = getDueDateMeta(task.dueDate, task.status);
    if (meta.state === 'overdue') overdueCount += 1;
    else if (meta.state === 'today') dueTodayCount += 1;
    else if (meta.state === 'upcoming') upcomingCount += 1;
  }

  return {
    total,
    completionRate,
    stats,
    priorityCounts,
    overdueCount,
    dueTodayCount,
    upcomingCount,
  };
}

/**
 * Provides sample starter tasks if the user explicitly clicks "Load Sample Tasks".
 * Uses relative dates from today so due date badges remain accurate.
 */
export function createSampleTasks() {
  const addDays = (offset) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const now = Date.now();

  return [
    {
      id: generateTaskId(),
      title: 'Finalize Q4 product roadmap presentation',
      description: 'Align engineering milestones, design deliverables, and release schedule for stakeholder review.',
      priority: 'High',
      status: 'In Progress',
      dueDate: addDays(0),
      createdAt: new Date(now - 1000 * 60 * 60 * 5).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 30).toISOString(),
    },
    {
      id: generateTaskId(),
      title: 'Audit dashboard accessibility & keyboard focus states',
      description: 'Verify WCAG contrast ratios, modal Escape handling, and ARIA labels across all interactive controls.',
      priority: 'High',
      status: 'Pending',
      dueDate: addDays(-1),
      createdAt: new Date(now - 1000 * 60 * 60 * 24).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 12).toISOString(),
    },
    {
      id: generateTaskId(),
      title: 'Implement responsive navigation drawer for tablet & mobile',
      description: 'Ensure smooth slide-over sidebar behavior and zero horizontal overflow on 375px viewports.',
      priority: 'Medium',
      status: 'Completed',
      dueDate: addDays(-2),
      createdAt: new Date(now - 1000 * 60 * 60 * 48).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 20).toISOString(),
    },
    {
      id: generateTaskId(),
      title: 'Write unit & integration test checklist for Local Storage',
      description: 'Confirm tasks persist reliably after browser refresh and handle malformed storage payloads gracefully.',
      priority: 'Medium',
      status: 'In Progress',
      dueDate: addDays(3),
      createdAt: new Date(now - 1000 * 60 * 60 * 10).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 2).toISOString(),
    },
    {
      id: generateTaskId(),
      title: 'Clean up unused icon assets and update README',
      description: 'Document local setup steps, project architecture, and deployment instructions for GitHub.',
      priority: 'Low',
      status: 'Pending',
      dueDate: addDays(6),
      createdAt: new Date(now - 1000 * 60 * 60 * 3).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 3).toISOString(),
    },
  ];
}
