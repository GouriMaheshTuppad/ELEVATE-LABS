const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

// 1. Add a new task
todoForm.addEventListener("submit", (event) => {
  event.preventDefault(); // Prevents page reload on form submit

  const taskText = todoInput.value.trim();
  if (!taskText) return;

  addTaskToDOM(taskText);
  todoInput.value = "";
  todoInput.focus();
});

// 2. Create and append list item dynamically
function addTaskToDOM(text) {
  const li = document.createElement("li");
  li.className = "todo-item";

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = text; // textContent prevents XSS injection

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Delete";

  li.append(span, deleteBtn);
  todoList.appendChild(li);
}

// 3. Handle Complete (toggle) and Delete via Event Delegation
todoList.addEventListener("click", (event) => {
  const target = event.target;
  const listItem = target.closest(".todo-item");

  if (!listItem) return;

  // Delete button clicked
  if (target.classList.contains("delete-btn")) {
    listItem.remove();
    return;
  }

  // Task text clicked -> toggle complete state
  if (target.classList.contains("task-text")) {
    listItem.classList.toggle("completed");
  }
});