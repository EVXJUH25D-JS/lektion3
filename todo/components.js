import { todoService } from "./storage.js";
import { formatTimeString } from "./utility.js";

function renderCreateForm() {
  const h2 = document.createElement("h2");
  h2.textContent = "Skapa todo";

  const form = document.createElement("form");

  const titleInput = document.createElement("input");
  const deadlineInput = document.createElement("input");

  deadlineInput.type = "date";

  const titleLabel = document.createElement("label");
  const deadlineLabel = document.createElement("label");

  titleLabel.textContent = "Titel";
  deadlineLabel.textContent = "Deadline";

  const submitButton = document.createElement("button");
  submitButton.textContent = "Skapa";

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = titleInput.value;
    const deadline = new Date(Date.parse(deadlineInput.value));

    todoService.addTodo(title, deadline);
    renderTodoList();

    titleInput.value = "";
    deadlineInput.value = "";
  });

  form.append(
    titleLabel,
    titleInput,
    deadlineLabel,
    deadlineInput,
    submitButton,
  );

  document.body.append(h2, form);
}

function renderTodoList() {
  let todoList = document.getElementById("todo-list");
  if (todoList === null) {
    todoList = document.createElement("ul");
    todoList.id = "todo-list";
    document.body.append(todoList);
  }

  todoList.innerHTML = "";

  for (const todo of todoService.todos) {
    const item = createTodoItem(todo);

    todoList.append(item);
  }
}

function createTodoItem(todo) {
  const li = document.createElement("li");

  const article = document.createElement("article");

  const title = document.createElement("h3");
  title.textContent = todo.title;

  const deadline = document.createElement("p");
  const timeUntilDeadline = document.createElement("p");
  const completed = document.createElement("p");

  deadline.textContent = todo.deadline.toLocaleString();
  timeUntilDeadline.textContent = formatTimeString(todo.timeUntilDeadline);
  completed.textContent = "Avklarad: " + todo.completed;

  const completeButton = document.createElement("button");
  completeButton.textContent = "Klar";

  completeButton.addEventListener("click", () => {
    todo.markCompleted();
    renderTodoList();
  });

  const removeButton = document.createElement("button");
  removeButton.textContent = "Ta bort";

  removeButton.addEventListener("click", () => {
    todoService.removeTodo(todo);
    renderTodoList();
  });

  article.append(
    title,
    deadline,
    timeUntilDeadline,
    completed,
    completeButton,
    removeButton,
  );
  li.append(article);
  return li;
}

export { renderCreateForm, renderTodoList };
