import { useEffect, useRef, useState } from "react";
import { TodoPresenter } from "../presenter/todo-presenter";
import { TodoModel } from "../model/todo-modal";

export const TodoView = () => {
  const [todos, setTodos] = useState<string[]>([]);
  const [text, setText] = useState("");

  const modelRef = useRef(new TodoModel(["Learn MVP", "Write code"]));
  const presenterRef = useRef(new TodoPresenter(modelRef.current, setTodos));

  useEffect(() => {
    presenterRef.current.init();
  }, []);

  const handleAdd = () => {
    if (text.trim()) {
      presenterRef.current.addTodo(text);
      setText("");
    }
  };

  console.log("todos", todos);

  return (
    <div>
      <h3>Todo (MVP)</h3>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add task"
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {todos.map((todo, i) => (
          <li key={i}>
            {todo}{" "}
            <button onClick={() => presenterRef.current.removeTodo(i)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
