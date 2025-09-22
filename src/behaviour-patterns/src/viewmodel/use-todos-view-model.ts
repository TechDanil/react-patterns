import { useCallback, useState } from "react";
import { TodoModel } from "../model/todo-model";

export const useTodosViewModel = (initial: string[]) => {
  const [model] = useState(() => new TodoModel(initial));

  const [todos, setTodos] = useState(model.getTodos());

  const addTodo = useCallback(
    (todo: string) => {
      model.addTodo(todo);
      setTodos([...model.getTodos()]);
    },
    [model],
  );

  const removeTodo = useCallback(
    (index: number) => {
      model.removeTodo(index);
      setTodos([...model.getTodos()]);
    },
    [model],
  );

  return {
    todos,
    addTodo,
    removeTodo,
  };
};
