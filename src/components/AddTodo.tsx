"use client";

import { useState } from "react";

interface AddTodoProps {
  onAdd: (title: string) => void;
}

export default function AddTodo({ onAdd }: AddTodoProps) {
  const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1 text-sm px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 placeholder-slate-400 outline-none focus:bg-white focus:ring-2 focus:ring-slate-300 transition-all"
      />
      <button
        type="submit"
        disabled={!value.trim()}
        className="text-sm px-5 py-2.5 rounded-xl font-medium transition-all whitespace-nowrap disabled:opacity-30 disabled:cursor-not-allowed bg-slate-900 text-white hover:bg-black"
      >
        Add
      </button>
    </form>
  );
}
