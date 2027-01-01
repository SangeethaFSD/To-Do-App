// Store all tasks in an array
let tasks = [];

// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

const totalTasks = document.getElementById("totalTasks");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

const filterButtons = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

// Add new task
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create task object
  const newTask = {
    id: Date.now(),
    title: taskText,
    completed: false,
  };

  // Add object to array
  tasks.push(newTask);

  taskInput.value = "";

  displayTasks();
}

// Display tasks
function displayTasks() {
  taskList.innerHTML = "";

  // Filter tasks
  let filteredTasks = tasks.filter((task) => {
    if (currentFilter === "pending") {
      return !task.completed;
    } else if (currentFilter === "completed") {
      return task.completed;
    }
    return true;
  });

  // Show empty message
  emptyMessage.style.display = filteredTasks.length === 0 ? "block" : "none";

  // Create task elements
  filteredTasks.forEach((task) => {
    const taskCard = document.createElement("div");

    taskCard.className =
      "task-card flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 border border-gray-200 rounded-lg hover:border-purple-300";

    taskCard.innerHTML = `
            <div class="flex items-center gap-3">
                <input
                    type="checkbox"
                    ${task.completed ? "checked" : ""}
                    onchange="toggleTask(${task.id})"
                    class="w-5 h-5 accent-purple-600 cursor-pointer"
                >

                <span class="${
                  task.completed
                    ? "line-through text-gray-400"
                    : "text-gray-700"
                }">
                    ${escapeHTML(task.title)}
                </span>
            </div>

            <button
                onclick="deleteTask(${task.id})"
                class="bg-red-100 hover:bg-red-200 text-red-600 px-4 py-2 rounded-lg transition">
                Delete
            </button>
        `;

    taskList.appendChild(taskCard);
  });

  updateCounts();
}

// Prevent HTML injection in task text
function escapeHTML(value) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character],
  );
}

// Mark task as completed or pending
function toggleTask(id) {
  tasks = tasks.map((task) => {
    if (task.id === id) {
      return {
        ...task,
        completed: !task.completed,
      };
    }
    return task;
  });

  displayTasks();
}

// Delete task
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);

  displayTasks();
}

// Update dashboard counts
function updateCounts() {
  const total = tasks.length;

  const completed = tasks.filter((task) => task.completed).length;

  const pending = total - completed;

  totalTasks.textContent = total;
  pendingTasks.textContent = pending;
  completedTasks.textContent = completed;
}

// Filter buttons
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    displayTasks();
  });
});

// Add button click
addTaskBtn.addEventListener("click", addTask);

// Add task using Enter key
taskInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

// Initial display
displayTasks();
