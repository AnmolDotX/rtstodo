import { useQuery } from "@tanstack/react-query";
import { fetchTodos } from "@/lib/api";

export function useTodos(start: number, limit: number, enabled = true) {
  return useQuery({
    queryKey: ["todos", start, limit],
    queryFn: () => fetchTodos(start, limit),
    enabled: enabled && limit > 0,
  });
}
