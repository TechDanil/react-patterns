//data and login in here

export class TodoModel {
  private todos: string[];

  constructor(initial: string[] = []) {
    this.todos = initial;
  }

  getTodos() {
    return this.todos;
  }

  addTodo(todo: string) {
    this.todos.push(todo);
  }

  removeTodo(index: number) {
    this.todos = this.todos.filter((_, i) => i !== index);
  }
}
