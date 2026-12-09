"use client";

import { useEffect, useState } from "react";

// One todo item.
type Todo = {
  id: string;
  text: string;
  done: boolean;
  important?: boolean; // optional, so todos saved before this feature still load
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

  // Button 1: star / unstar a todo as important.
  function toggleImportant(id: string) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, important: !t.important } : t)));
  }

  function deleteTodo(id: string) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  // Button 2: delete every todo that is marked done.
  function clearCompleted() {
    setTodos(todos.filter((t) => !t.done));
  }

  // Show important todos first; otherwise keep the order they were added in.
  const sorted = [...todos].sort((a, b) => Number(!!b.important) - Number(!!a.important));
  const remaining = todos.filter((t) => !t.done).length;
  const doneCount = todos.length - remaining;

  return (
    <div className="w-full">
      <form onSubmit={addTodo} className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          aria-label="New todo"
          className="flex-1 rounded-lg border border-purple-200 bg-white px-3 py-2 text-purple-950 outline-none placeholder:text-purple-300 focus:border-pink-400 focus:ring-2 focus:ring-pink-200"
        />
        <button
          type="submit"
          className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 px-4 py-2 font-medium text-white hover:from-purple-700 hover:to-pink-600"
        >
          Add
        </button>
      </form>

      {todos.length === 0 ? (
        <p className="mt-6 text-center text-purple-400">No todos yet. Add one above!</p>
      ) : (
        <ul className="mt-6 divide-y divide-purple-100 overflow-hidden rounded-lg border border-purple-100 bg-white">
          {sorted.map((todo) => (
            <li
              key={todo.id}
              className={`flex items-center gap-3 px-3 py-2 ${todo.important ? "bg-pink-50" : ""}`}
            >
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
                aria-label={`Mark "${todo.text}" as ${todo.done ? "not done" : "done"}`}
                className="h-4 w-4 accent-purple-600"
              />
              <span
                className={`flex-1 ${todo.done ? "text-purple-300 line-through" : "text-purple-950"} ${todo.important ? "font-semibold" : ""}`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => toggleImportant(todo.id)}
                aria-label={`${todo.important ? "Unmark" : "Mark"} "${todo.text}" as important`}
                title={todo.important ? "Unmark important" : "Mark important"}
                className={`rounded px-1.5 text-lg hover:bg-pink-100 ${todo.important ? "" : "opacity-30 grayscale hover:opacity-70"}`}
              >
                ⭐
              </button>
              <button
                onClick={() => deleteTodo(todo.id)}
                aria-label={`Delete "${todo.text}"`}
                className="rounded px-2 py-1 text-sm text-pink-600 hover:bg-pink-100"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      {todos.length > 0 && (
        <div className="mt-3 flex items-center justify-between">
          <p className="text-sm text-purple-500">
            {remaining} of {todos.length} left to do
          </p>
          <button
            onClick={clearCompleted}
            disabled={doneCount === 0}
            className="rounded-lg border border-pink-300 px-3 py-1 text-sm text-pink-600 hover:bg-pink-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Clear completed
          </button>
        </div>
      )}
    </div>
  );
}
