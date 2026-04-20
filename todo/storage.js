import { Todo } from "./model.js";

class TodoService {
  constructor() {
    this.todos = [];
  }

  addTodo(title, deadline) {
    this.todos.push(new Todo(title, deadline));
  }

  removeTodo(todo) {
    const index = this.todos.findIndex((all) => all === todo);
    if (index !== -1) {
      this.todos.splice(index, 1);
    }
  }
}

const todoService = new TodoService();

export { TodoService, todoService };
