"use client";

import type { Todo } from "@/types/todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  isLocal?: boolean;
}

export default function TodoItem({ todo, onToggle, isLocal }: TodoItemProps) {
  return (
    <div
      className={`flex items-start gap-3 px-4 py-3 transition-colors ${
        todo.completed ? "bg-slate-50" : "bg-white"
      }`}
    >
      <button
        onClick={() => onToggle(todo.id)}
        className={`mt-0.5 flex-shrink-0 w-4 h-4 rounded-full border-2 transition-all ${
          todo.completed
            ? "bg-emerald-400 border-emerald-400"
            : "border-slate-300 bg-transparent hover:border-slate-500"
        }`}
        aria-label={todo.completed ? "Mark incomplete" : "Mark complete"}
      />
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm leading-relaxed break-words capitalize transition-colors ${
            todo.completed
              ? "line-through text-emerald-600/60"
              : "text-slate-700"
          }`}
        >
          {todo.title}
        </p>
      </div>
      {isLocal && (
        <span className="flex-shrink-0 text-[9px] tracking-wider uppercase text-slate-500 bg-slate-100 rounded px-1.5 py-0.5 mt-0.5 leading-none">
          new
        </span>
      )}
    </div>
  );
}
