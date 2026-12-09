"use client";

import dynamic from "next/dynamic";

// The todo list reads from localStorage, which only exists in the browser,
// so we tell Next.js not to render it on the server (ssr: false).
const TodoList = dynamic(() => import("./TodoList"), {
  ssr: false,
  loading: () => <p className="text-center text-purple-400">Loading…</p>,
});

export default function Home() {
  return (
    <div className="flex w-full flex-1 bg-gradient-to-br from-purple-200 via-pink-100 to-pink-200">
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-4 py-16">
        <h1 className="mb-8 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-4xl font-extrabold text-transparent">
          My Todos
        </h1>
        <div className="w-full rounded-2xl bg-white/80 p-5 shadow-lg shadow-purple-200">
          <TodoList />
        </div>
      </main>
    </div>
  );
}
