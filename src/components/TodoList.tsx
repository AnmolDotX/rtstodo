"use client";

import { useState } from "react";
import { useTodos } from "@/hooks/useTodos";
import { TOTAL_API_TODOS } from "@/lib/api";
import type { Todo } from "@/types/todo";
import TodoItem from "./TodoItem";
import AddTodo from "./AddTodo";
import Pagination from "./Pagination";

export default function TodoList() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [localTodos, setLocalTodos] = useState<Todo[]>([]);
  const [toggled, setToggled] = useState<Record<number, boolean>>({});

  const n = localTodos.length;
  const totalTodos = TOTAL_API_TODOS + n;
  const totalPages = Math.ceil(totalTodos / limit);

  // For a given page window [virtualStart, virtualEnd):
  const virtualStart = (page - 1) * limit;
  const virtualEnd = page * limit;

  // Local todos that fall inside this page window
  const localSlice = localTodos
    .slice(virtualStart, Math.min(virtualEnd, n))
    .map((t) => ({
      ...t,
      completed: t.id in toggled ? toggled[t.id] : t.completed,
    }));

  const apiStart = Math.max(0, virtualStart - n);

  const apiFetchLimit = Math.min(
    limit,
    Math.max(0, TOTAL_API_TODOS - apiStart),
  );

  const { data, isLoading, isError } = useTodos(
    apiStart,
    apiFetchLimit,
    apiFetchLimit > 0,
  );

  function handleToggle(id: number) {
    setToggled((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleAdd(title: string) {
    const newTodo: Todo = {
      id: Date.now(),
      userId: 0,
      title,
      completed: false,
    };
    setLocalTodos((prev) => [newTodo, ...prev]);
    setPage(1);
  }

  function handleLimitChange(n: number) {
    setLimit(n);
    setPage(1);
  }

  const slotsForApi = limit - localSlice.length;
  const apiTodos: Todo[] = (data ?? []).slice(0, slotsForApi).map((t) => ({
    ...t,
    completed: t.id in toggled ? toggled[t.id] : t.completed,
  }));

  const allTodos = [...localSlice, ...apiTodos];

  const completedCount = [
    ...localTodos.map((t) => ({
      ...t,
      completed: t.id in toggled ? toggled[t.id] : t.completed,
    })),
    ...apiTodos,
  ].filter((t) => t.completed).length;

  return (
    <div className="h-full w-full bg-slate-950/50 backdrop-blur">
      <div className="w-full max-w-2xl mx-auto px-5  py-6 space-y-4">
        {/* ── Hero ── */}
        <div className="space-y-1">
          <p className="text-[11px] tracking-widest uppercase text-white/50 font-semibold">
            dashboard
          </p>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Your todos
          </h1>
          <p className="text-xs flex items-center gap-2">
            <span className="text-blue-400 font-medium">
              {totalTodos} tasks
            </span>
            <span className="text-white/30">&middot;</span>
            <span className="text-emerald-400 font-medium">
              {completedCount} completed
            </span>
          </p>
        </div>

        {/* ── Add Todo ── */}
        <div className="bg-white/70 p-2 backdrop-blur-md rounded-2xl shadow-lg shadow-black/10">
          <AddTodo onAdd={handleAdd} />
        </div>

        {/* ── List ── */}
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg shadow-black/10 overflow-hidden">
          {/* page label */}

          <div className="px-4 pt-4 pb-2">
            <span className="text-[10px] tracking-widest uppercase text-slate-400 font-medium">
              page {!isLoading && !isError ? page : "loading..."}
            </span>
          </div>

          {isLoading && (
            <div className="space-y-px p-4 h-[55vh]">
              {Array.from({ length: limit }).map((_, i) => (
                <div
                  key={i}
                  className="h-10 rounded-xl bg-linear-to-br from-slate-300 to-slate-100 animate-pulse"
                />
              ))}
            </div>
          )}

          {isError && (
            <p className="text-sm text-slate-500 text-center py-12">
              Something went wrong. Please try again.
            </p>
          )}

          {!isLoading && !isError && allTodos.length === 0 && (
            <p className="text-sm text-slate-400 text-center py-12">
              No todos on this page.
            </p>
          )}

          {!isLoading && !isError && (
            <div className="divide-y divide-slate-50 h-[55vh] overflow-y-auto">
              {allTodos.map((todo, idx) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={handleToggle}
                  isLocal={idx < localSlice.length}
                />
              ))}
            </div>
          )}

          {/* Pagination inside the card */}
          {!isError && (
            <div className="px-4 pt-3 pb-4">
              <Pagination
                page={page}
                totalPages={totalPages}
                limit={limit}
                onLimitChange={handleLimitChange}
                onPrev={() => setPage((p) => Math.max(1, p - 1))}
                onNext={() => setPage((p) => Math.min(totalPages, p + 1))}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
