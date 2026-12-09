"use client";

import { useEffect, useState } from "react";

// One todo item.
type Todo = {
  id: string;
  text: string;
  done: boolean;
};

// The name under which the todos are saved in the browser's localStorage.
const STORAGE_KEY = "todos";

// Read saved todos from localStorage (or start with an empty list).
function loadTodos(): Todo[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as Todo[]) : [];
  } catch {
    return [];
  }
}

export default function TodoList() {
  // The list of todos, starting from whatever was saved last time.
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  // What is currently typed in the input box.
  const [text, setText] = useState("");

  // Every time the list changes, save it to localStorage.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function addTodo(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page
    const trimmed = text.trim();
    if (!trimmed) return; // ignore empty todos
    setTodos([...todos, { id: crypto.randomUUID(), text: trimmed, done: false }]);
    setText("");
  }

  function toggleTodo(id: string) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTodo(id: string) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div className="w-full">
      <form onSubmit={addTodo} className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          aria-label="New todo"
          className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        />
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          Add
        </button>
      </form>

      {todos.length === 0 ? (
        <p className="mt-6 text-center text-zinc-500">No todos yet. Add one above!</p>
      ) : (
        <ul className="mt-6 divide-y divide-zinc-200 rounded-lg border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {todos.map((todo) => (
            <li key={todo.id} className="flex items-center gap-3 px-3 py-2">
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
                aria-label={`Mark "${todo.text}" as ${todo.done ? "not done" : "done"}`}
                className="h-4 w-4 accent-blue-600"
              />
              <span
                className={`flex-1 ${todo.done ? "text-zinc-400 line-through" : "text-zinc-900 dark:text-zinc-100"}`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                aria-label={`Delete "${todo.text}"`}
                className="rounded px-2 py-1 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      {todos.length > 0 && (
        <p className="mt-3 text-sm text-zinc-500">
          {remaining} of {todos.length} left to do
        </p>
      )}
    </div>
  );
}
