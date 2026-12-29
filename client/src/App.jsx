import { useEffect, useState } from "react";
import { createTodo, deleteTodo, fetchHealth, fetchTodos, toggleTodo } from "./api";

export default function App() {
  const [health, setHealth] = useState(null);
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadData() {
    setLoading(true);
    setError("");
    try {
      const [h, list] = await Promise.all([fetchHealth(), fetchTodos()]);
      setHealth(h);
      setTodos(list);
    } catch (err) {
      setError(err.message || "Could not reach backend API");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const created = await createTodo(title.trim());
      setTodos((prev) => [created, ...prev]);
      setTitle("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggle(todo) {
    try {
      const updated = await toggleTodo(todo._id, !todo.completed);
      setTodos((prev) => prev.map((t) => (t._id === todo._id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page">
      <div className="card">
        <header className="header">
          <div>
            <span className="eyebrow">CSE343 Web Development · Lab 10</span>
            <h1>Cloud Task Manager</h1>
            <p className="subtitle">Dockerized React + Express + MongoDB deployed on Railway</p>
          </div>
          <div className="status-group">
            <span className={`pill ${health?.status === "ok" ? "pill-ok" : "pill-err"}`}>
              API: {health?.status === "ok" ? "Online" : "Offline"}
            </span>
            <span className={`pill ${health?.database === "connected" ? "pill-ok" : "pill-warn"}`}>
              DB: {health?.database || "unknown"}
            </span>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="todo-form">
          <input
            type="text"
            placeholder="Add a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button type="submit">Add Task</button>
        </form>

        {error && <div className="alert">{error}</div>}

        {loading ? (
          <p className="empty">Loading tasks from API...</p>
        ) : todos.length === 0 ? (
          <p className="empty">No tasks yet. Add one above to test MongoDB persistence!</p>
        ) : (
          <ul className="todo-list">
            {todos.map((todo) => (
              <li key={todo._id} className={todo.completed ? "done" : ""}>
                <label>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => handleToggle(todo)}
                  />
                  <span>{todo.title}</span>
                </label>
                <button className="delete-btn" onClick={() => handleDelete(todo._id)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}

        <footer className="footer">
          <span>Student: Ahmed Tamer Ahmed Elabd</span>
          <span>ID: 24p0189</span>
        </footer>
      </div>
    </div>
  );
}
