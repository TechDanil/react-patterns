import { useEffect, useState } from "react";
import { apiFacade } from "../../facade/api-facade";

export const Todos = () => {
  const [todos, setTodos] = useState<{ id: string; title: string }[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    apiFacade.getTodos().then(setTodos);
  }, []);

  const handleAdd = async () => {
    if (!text) return;

    await apiFacade.addTodo(text);
    const updatedTodos = await apiFacade.getTodos();
    setTodos(updatedTodos);
    setText("");
  };

  const handleRemove = async (id: string) => {
    await apiFacade.removeTodo(id);
    const updatedTodos = await apiFacade.getTodos();
    setTodos(updatedTodos);
  };

  return (
    <>
      <h1>Todos with Facade</h1>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={handleAdd}>Add</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.title}
            <button onClick={() => handleRemove(todo.id)}>❌</button>
          </li>
        ))}
      </ul>
    </>
  );
};
