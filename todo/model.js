class Todo {
  constructor(title, deadline) {
    this.title = title;
    this.deadline = deadline;
    this.createdAt = new Date();
    this.completed = false;
  }

  markCompleted() {
    this.completed = true;
  }

  get timeUntilDeadline() {
    const now = Date.now();
    const then = this.deadline.getTime();
    return then - now;
  }
}

export { Todo };
