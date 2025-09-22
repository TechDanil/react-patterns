import type { TodoModel } from "../model/todo-modal";

export class TodoPresenter {
  private readonly model: TodoModel;
  private readonly updateView: (todos: string[]) => void;

  constructor(model: TodoModel, updateView: (todos: string[]) => void) {
    this.model = model;
    this.updateView = updateView;
  }

  init() {
    this.updateView(this.model.getTodos());
  }

  addTodo(todo: string) {
    this.model.addTodo(todo);
    this.updateView(this.model.getTodos());
  }
  
  removeTodo(index: number) {
    this.model.removeTodo(index);
    this.updateView(this.model.getTodos());
  }
}
