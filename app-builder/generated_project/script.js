// script.js - Todo List Application
// Implements task persistence, rendering, and UI interactions.
// All logic is encapsulated in an IIFE to avoid polluting the global scope.

(() => {
  // ---------- Constants & Data Model ----------
  const STORAGE_KEY = 'todo-list-tasks';

  /**
   * Task constructor.
   * @param {string} id - Unique identifier.
   * @param {string} text - Task description.
   * @param {boolean} completed - Completion status.
   */
  function Task(id, text, completed = false) {
    this.id = id;
    this.text = text;
    this.completed = completed;
  }

  // ---------- Persistence ----------
  /**
   * Load tasks from localStorage.
   * @returns {Task[]} Array of task objects (empty array if none).
   */
  function loadTasks() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      // Ensure objects conform to Task shape.
      return parsed.map(t => new Task(t.id, t.text, t.completed));
    } catch (e) {
      console.error('Failed to parse tasks from storage:', e);
      return [];
    }
  }

  /**
   * Save tasks array to localStorage.
   * @param {Task[]} tasks
   */
  function saveTasks(tasks) {
    try {
      const serialized = JSON.stringify(tasks);
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch (e) {
      console.error('Failed to save tasks to storage:', e);
    }
  }

  // ---------- DOM Caching ----------
  const taskListEl = document.getElementById('task-list');
  const newTaskInput = document.getElementById('new-task-input');
  const itemsLeftEl = document.getElementById('items-left');
  const filterAllBtn = document.getElementById('filter-all');
  const filterActiveBtn = document.getElementById('filter-active');
  const filterCompletedBtn = document.getElementById('filter-completed');
  const clearCompletedBtn = document.getElementById('clear-completed');

  // Current filter state – 'all', 'active', 'completed'
  let currentFilter = 'all';

  // ---------- Rendering ----------
  /**
   * Render tasks according to the provided filter.
   * @param {string} [filter] - One of 'all', 'active', 'completed'.
   */
  function renderTasks(filter = currentFilter) {
    const tasks = loadTasks();
    let filtered = tasks;
    if (filter === 'active') {
      filtered = tasks.filter(t => !t.completed);
    } else if (filter === 'completed') {
      filtered = tasks.filter(t => t.completed);
    }

    // Clear existing list
    taskListEl.innerHTML = '';

    filtered.forEach(task => {
      const li = document.createElement('li');
      li.className = 'task-item';
      li.dataset.id = task.id;
      if (task.completed) li.classList.add('completed');

      // Checkbox
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'toggle';
      if (task.completed) checkbox.checked = true;

      // Text span
      const span = document.createElement('span');
      span.className = 'task-text';
      span.textContent = task.text;

      // Delete button
      const delBtn = document.createElement('button');
      delBtn.className = 'delete';
      delBtn.textContent = '✕';

      // Assemble
      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(delBtn);

      taskListEl.appendChild(li);
    });

    // Update items left count
    const itemsLeft = tasks.filter(t => !t.completed).length;
    itemsLeftEl.textContent = `${itemsLeft} item${itemsLeft !== 1 ? 's' : ''} left`;

    // Update filter button active state
    updateFilterButtons();
  }

  /**
   * Update visual active state of filter buttons.
   */
  function updateFilterButtons() {
    const btnMap = {
      all: filterAllBtn,
      active: filterActiveBtn,
      completed: filterCompletedBtn,
    };
    Object.values(btnMap).forEach(btn => btn.classList.remove('active'));
    if (btnMap[currentFilter]) btnMap[currentFilter].classList.add('active');
  }

  // ---------- Task Creation ----------
  /**
   * Generate a unique identifier for a task.
   * @returns {string}
   */
  function generateId() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    // Fallback – timestamp + random number
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
  }

  /**
   * Create a new task and persist it.
   * @param {string} text
   */
  function createTask(text) {
    const tasks = loadTasks();
    const newTask = new Task(generateId(), text, false);
    tasks.push(newTask);
    saveTasks(tasks);
    renderTasks();
  }

  // ---------- Event Handlers ----------
  function bindEvents() {
    // Adding a task via Enter key
    newTaskInput.addEventListener('keypress', e => {
      if (e.key === 'Enter' && newTaskInput.value.trim()) {
        createTask(newTaskInput.value.trim());
        newTaskInput.value = '';
      }
    });

    // Delegated events for toggle & delete
    taskListEl.addEventListener('click', e => {
      const target = e.target;
      const li = target.closest('li.task-item');
      if (!li) return; // click outside a task item
      const taskId = li.dataset.id;
      const tasks = loadTasks();
      const idx = tasks.findIndex(t => t.id === taskId);
      if (idx === -1) return;

      if (target.matches('.toggle')) {
        // Toggle completion
        tasks[idx].completed = target.checked;
        saveTasks(tasks);
        renderTasks();
      } else if (target.matches('.delete')) {
        // Delete task
        tasks.splice(idx, 1);
        saveTasks(tasks);
        renderTasks();
      }
    });

    // Filter buttons
    filterAllBtn.addEventListener('click', () => {
      currentFilter = 'all';
      renderTasks();
    });
    filterActiveBtn.addEventListener('click', () => {
      currentFilter = 'active';
      renderTasks();
    });
    filterCompletedBtn.addEventListener('click', () => {
      currentFilter = 'completed';
      renderTasks();
    });

    // Clear completed tasks
    clearCompletedBtn.addEventListener('click', () => {
      const remaining = loadTasks().filter(t => !t.completed);
      saveTasks(remaining);
      renderTasks();
    });
  }

  // ---------- Initialisation ----------
  function init() {
    currentFilter = 'all';
    renderTasks();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);

  // Exported API (if needed by other modules)
  window.TodoApp = {
    loadTasks,
    saveTasks,
    createTask,
    renderTasks,
  };
})();
