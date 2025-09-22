export class TodoModel {
  private todos: string[];

  constructor(todos: string[]) {
    this.todos = todos;
  }

  getTodos(): string[] {
    return this.todos;
  }

  addTodo(todo: string): void {
    this.todos.push(todo);
  }

  removeTodo(index: number) {
    this.todos.filter((_, i) => i !== index);
  }
}
