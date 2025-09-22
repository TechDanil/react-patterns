import { useRef } from "react";
import { useTodosViewModel } from "../../viewmodel/use-todos-view-model";

export const Todos = () => {
  const { todos, addTodo, removeTodo } = useTodosViewModel([
    "Learn MVVM",
    "Build React App",
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);

  return (
    <>
      <h1>MVVM Todo App</h1>

      <input ref={inputRef} placeholder="Add task..." />

      <button
        onClick={() => {
          if (inputRef.current?.value) {
            addTodo(inputRef.current.value);
            inputRef.current.value = "";
          }
        }}
      >
        Add
      </button>

      <ul>
        {todos.map((todo, i) => (
          <li key={i}>
            {todo} <button onClick={() => removeTodo(i)}>❌</button>
          </li>
        ))}
      </ul>
    </>
  );
};
