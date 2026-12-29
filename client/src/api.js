const API = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

export async function fetchHealth() {
  const res = await fetch(`${API}/api/health`);
  if (!res.ok) throw new Error("Health check failed");
  return res.json();
}

export async function fetchTodos() {
  const res = await fetch(`${API}/api/todos`);
  if (!res.ok) throw new Error("Failed to fetch tasks");
  return res.json();
}

export async function createTodo(title) {
  const res = await fetch(`${API}/api/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) throw new Error("Failed to create task");
  return res.json();
}

export async function toggleTodo(id, completed) {
  const res = await fetch(`${API}/api/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed }),
  });
  if (!res.ok) throw new Error("Failed to update task");
  return res.json();
}

export async function deleteTodo(id) {
  const res = await fetch(`${API}/api/todos/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete task");
  return res.json();
}
