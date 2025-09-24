import { API_URL } from "../shared/config/env";

export const todoApi = {
  fetchTodos() {
    return fetch(`${API_URL}/posts`).then((res) => res.json());
  },

  addTodo(text: string) {
    return fetch(`${API_URL}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
  },

  removeTodo(id: string) {
    return fetch(`${API_URL}/posts/${id}`, {
      method: "DELETE",
    });
  },
};
