"use client";

import dynamic from "next/dynamic";

// The todo list reads from localStorage, which only exists in the browser,
// so we tell Next.js not to render it on the server (ssr: false).
const TodoList = dynamic(() => import("./TodoList"), {
  ssr: false,
  loading: () => <p className="text-center text-zinc-500">Loading…</p>,
});

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-4 py-16">
      <h1 className="mb-8 text-3xl font-bold text-zinc-900 dark:text-zinc-100">My Todos</h1>
      <TodoList />
    </main>
  );
}
