import type { Todo } from "@/types/todo";

const BASE_URL = "https://jsonplaceholder.typicode.com";
export const TOTAL_API_TODOS = 200;

// Uses offset-based pagination (_start + _limit) so we can ask for
// exactly the slice we need regardless of how many local todos exist.
export async function fetchTodos(start: number, limit: number): Promise<Todo[]> {
  const res = await fetch(
    `${BASE_URL}/todos?_start=${start}&_limit=${limit}`
  );
  if (!res.ok) throw new Error("Failed to fetch todos");
  return res.json();
}
