import { todoApi } from "../api/todo-api";
import { userApi } from "../api/user-api";

export const apiFacade = {
  getTodos: todoApi.fetchTodos,
  addTodo: todoApi.addTodo,
  removeTodo: todoApi.removeTodo,
  getUser: userApi.fetchUser,
};
