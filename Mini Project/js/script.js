const todoInput = document.getElementById("todo-input");
const todoDate = document.getElementById("todo-date");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const deleteAllBtn = document.getElementById("delete-all");
const filters = document.querySelectorAll(".filter-container .btn");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

const text = "✨ Todo List ✨";
const typedText = document.getElementById("typed-text");
const cursor = document.querySelector(".cursor");

let index = 0;
let isDeleting = false;

function typeEffect() {
  const speed = isDeleting ? 80 : 120;
  const pause = 1500

  if (!isDeleting && index < text.length) {
    typedText.textContent += text.charAt(index);
    index++;
    setTimeout(typeEffect, speed);
  } else if (isDeleting && index > 0) {
    typedText.textContent = text.substring(0, index - 1);
    index--;
    setTimeout(typeEffect, speed);
  } else if (index === text.length) {
    setTimeout(() => (isDeleting = true, typeEffect()), pause);
  } else if (index === 0 && isDeleting) {
    isDeleting = false;
    setTimeout(typeEffect, 500);
  }
}

window.addEventListener("load", () => {
  typedText.textContent = "";
  cursor.style.display = "inline-block";
  typeEffect();
});


const today = new Date();
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2, "0");
const dd = String(today.getDate()).padStart(2, "0");
todoDate.value = `${yyyy}-${mm}-${dd}`;

function renderTodos(filter = "all") {
  todoList.innerHTML = "";

  let filtered = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  if (filtered.length === 0) {
    todoList.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
    return;
  }

  filtered.forEach((todo, index) => {
    const row = document.createElement("tr");
    row.classList.add("todo-row");
    row.innerHTML = `
      <td class="${todo.completed ? "completed" : ""}">${todo.text}</td>
      <td>${todo.date}</td>
      <td>${todo.completed ? "✅ Done" : "🕓 Pending"}</td>
      <td>
        <button class="btn small" onclick="toggleStatus(${index})">Toggle</button>
        <button class="btn danger small" onclick="deleteTodo(${index})">Delete</button>
      </td>
    `;
    todoList.appendChild(row);
  });
}

function addTodo() {
  const text = todoInput.value.trim();
  const date = todoDate.value;

  if (!text || !date) {
    alert("Please fill both fields!");
    return;
  }

  todos.push({ text, date, completed: false });
  localStorage.setItem("todos", JSON.stringify(todos));

  todoInput.value = "";
  todoDate.value = "";

  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}

function toggleStatus(index) {
  todos[index].completed = !todos[index].completed;
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}

deleteAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure to delete all tasks?")) {
    todos = [];
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
  }
});

addBtn.addEventListener("click", addTodo);

filters.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-container .active").classList.remove("active");
    btn.classList.add("active");
    renderTodos(btn.id.replace("filter-", ""));
  });
});

renderTodos();
