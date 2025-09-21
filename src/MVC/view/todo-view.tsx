import { useRef, useState } from "react";
import { TodoModel } from "../model/todo-model";
import { TodoController } from "../controller/todo-controller";

export const TodoView = () => {
  const modelRef = useRef(new TodoModel(["Learn MVC", "Write React"]));
  const controllerRef = useRef(new TodoController(modelRef.current));
  const [todos, setTodos] = useState(modelRef.current.getTodos());

  const handleRemove = (index: number) => {
    controllerRef.current.removeTodo(index);
    setTodos([...modelRef.current.getTodos()]);
  };

  return (
    <ul>
      {todos.map((todo, index) => (
        <li key={index}>
          {todo} <button onClick={() => handleRemove(index)}>Remove</button>
        </li>
      ))}
    </ul>
  );
};
