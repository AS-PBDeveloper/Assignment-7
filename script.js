const taskForm = document.getElementById("taskForm");
const taskTitleInput = document.getElementById("taskTitle");
const taskCategorySelect = document.getElementById("taskCategory");
const tasksContainer = document.getElementById("tasksContainer");
const emptyState = document.getElementById("emptyState");
const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const pendingCount = document.getElementById("pendingCount");
const themeToggle = document.getElementById("themeToggle");
const searchInput = document.getElementById("searchInput");
const filterCategory = document.getElementById("filterCategory");
const clearTasksButton = document.getElementById("clearTasks");
const grandparent = document.getElementById("grandparent");
const parentElement = document.getElementById("parent");
const childButton = document.getElementById("childButton");

let tasks = []; // In-memory task list, persisted to local storage.

const STORAGE_KEY = "task-manager-tasks";

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    tasks = JSON.parse(saved);
  }
}

function updateCounters() {
  const visibleTasks = tasks.filter((task) => shouldShowTask(task));
  const completed = visibleTasks.filter(
    (task) => task.status === "completed",
  ).length;
  const pending = visibleTasks.filter(
    (task) => task.status === "pending",
  ).length;
  totalCount.textContent = visibleTasks.length;
  completedCount.textContent = completed;
  pendingCount.textContent = pending;
}

function shouldShowTask(task) {
  const searchText = searchInput.value.trim().toLowerCase();
  const filter = filterCategory.value;
  const matchesSearch = task.title.toLowerCase().includes(searchText);
  const matchesCategory = filter === "all" || task.category === filter;
  return matchesSearch && matchesCategory;
}

function createTaskElement(task) {
  const card = document.createElement("article");
  card.className =
    "task-card rounded-3xl border p-5 shadow-sm transition hover:border-secondary/70";
  card.dataset.id = task.id;
  card.dataset.status = task.status;
  card.dataset.category = task.category;

  const title = document.createElement("h3");
  title.className = "text-xl font-semibold";
  title.textContent = task.title;

  const meta = document.createElement("div");
  meta.className =
    "mt-3 flex flex-wrap items-center gap-2 text-sm";
  meta.innerHTML = `<span class="category-badge rounded-full px-3 py-1">${task.category}</span><span>Status: ${task.status}</span>`;

  const buttonGroup = document.createElement("div");
  buttonGroup.className = "mt-5 flex flex-wrap gap-3";

  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.className =
    "rounded-2xl border px-4 py-2 text-sm font-semibold transition hover:border-primary hover:text-primary";
  editButton.textContent = "Edit";
  editButton.dataset.action = "edit";

  const completeButton = document.createElement("button");
  completeButton.type = "button";
  completeButton.className =
    "rounded-2xl border px-4 py-2 text-sm font-semibold transition hover:border-emerald-500 hover:text-emerald-500";
  completeButton.textContent =
    task.status === "completed" ? "Mark Pending" : "Complete";
  completeButton.dataset.action = "toggle-complete";

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className =
    "rounded-2xl bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600";
  deleteButton.textContent = "Delete";
  deleteButton.dataset.action = "delete";

  buttonGroup.append(editButton, completeButton, deleteButton);
  card.append(title, meta, buttonGroup);

  if (task.status === "completed") {
    card.classList.add("opacity-80");
  }

  return card;
}

function renderTasks() {
  tasksContainer.innerHTML = "";
  const fragment = document.createDocumentFragment();

  const visibleTasks = tasks.filter((task) => shouldShowTask(task));
  visibleTasks.forEach((task) => {
    fragment.appendChild(createTaskElement(task));
  });

  tasksContainer.appendChild(fragment);
  emptyState.style.display = visibleTasks.length === 0 ? "block" : "none";
  updateCounters();
}

function addTask(title, category) {
  const task = {
    id: crypto.randomUUID(),
    title,
    category,
    status: "pending",
  };

  tasks.unshift(task); // Use prepend equivalent for new tasks.
  saveTasks();
  renderTasks();
}

function handleTaskAction(event) {
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;
  const taskCard = button.closest("article");
  if (!taskCard) return;
  const taskId = taskCard.dataset.id;
  const taskIndex = tasks.findIndex((task) => task.id === taskId);
  if (taskIndex === -1) return;
  const task = tasks[taskIndex];

  if (action === "delete") {
    tasks.splice(taskIndex, 1);
    saveTasks();
    taskCard.remove();
    renderTasks();
    return;
  }

  if (action === "toggle-complete") {
    task.status = task.status === "completed" ? "pending" : "completed";
    taskCard.dataset.status = task.status;
    saveTasks();
    renderTasks();
    return;
  }

  if (action === "edit") {
    const newTitle = prompt("Edit task title:", task.title);
    if (newTitle === null) return;
    task.title = newTitle.trim() || task.title;
    saveTasks();
    renderTasks();
  }
}

function initializePropagationDemo() {
  grandparent.addEventListener("click", () =>
    console.log("Grandparent bubbling"),
  ); // Bubbling listener
  parentElement.addEventListener("click", () => console.log("Parent bubbling")); // Bubbling listener
  childButton.addEventListener("click", () =>
    console.log("Child button clicked"),
  ); // Child action

  // Capturing listeners execute in reverse order compared to bubbling.
  grandparent.addEventListener(
    "click",
    () => console.log("Grandparent capturing"),
    true,
  );
  parentElement.addEventListener(
    "click",
    () => console.log("Parent capturing"),
    true,
  );
  childButton.addEventListener(
    "click",
    () => console.log("Child capturing"),
    true,
  );
}

function initializeThemeToggle() {
  // Load theme from localStorage or default to light
  const savedTheme = localStorage.getItem("theme") || "light";
  document.body.dataset.theme = savedTheme;
  updateThemeButton(savedTheme);

  themeToggle.addEventListener("click", () => {
    const body = document.body;
    const currentTheme = body.dataset.theme;
    const nextTheme = currentTheme === "light" ? "dark" : "light";
    
    body.dataset.theme = nextTheme;
    localStorage.setItem("theme", nextTheme);
    updateThemeButton(nextTheme);
  });
}

function updateThemeButton(theme) {
  themeToggle.textContent = theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
  themeToggle.className = theme === "dark" 
    ? "rounded-full bg-yellow-500 px-4 py-2 text-slate-900 font-semibold transition hover:bg-yellow-600"
    : "rounded-full bg-primary px-4 py-2 text-white font-semibold transition hover:bg-indigo-600";
}

function setupForm() {
  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = taskTitleInput.value.trim();
    const category = taskCategorySelect.value;
    if (!title) return;

    addTask(title, category);
    taskForm.reset();
    taskTitleInput.focus();
  });

  // Demonstration of attributes vs properties
  // input.value reflects the current user-typed value.
  // input.getAttribute('value') returns the original HTML attribute value.
  // If the input starts blank, input.value is "" while getAttribute('value') may be null.
  console.log("Form input property:", taskTitleInput.value);
  console.log("Form input attribute:", taskTitleInput.getAttribute("value"));
}

function wireControls() {
  tasksContainer.addEventListener("click", handleTaskAction);
  searchInput.addEventListener("input", renderTasks);
  filterCategory.addEventListener("change", renderTasks);
  clearTasksButton.addEventListener("click", () => {
    if (!confirm("Clear all tasks?")) return;
    tasks = [];
    saveTasks();
    renderTasks();
  });
}

loadTasks();
setupForm();
wireControls();
initializeThemeToggle();
initializePropagationDemo();
renderTasks();
