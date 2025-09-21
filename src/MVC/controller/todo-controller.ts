import { TodoModel } from "../model/todo-model";

export class TodoController {
  private readonly model: TodoModel;

  constructor(model: TodoModel) {
    this.model = model;
  }

  removeTodo(index: number) {
    this.model.removeTodo(index);
  }
}
