// src/lib/todoApi.ts
import type { Todo, CreateTodoInput } from "@/types/todo";

// 获取所有 todos
export async function getTodos(): Promise<Todo[]> {
  const res = await fetch("/api/todos");
  if (!res.ok) throw new Error("Failed to fetch todos");
  return res.json();
}

// ✅ 新增 todo：用 CreateTodoInput（支持 dueDate / resetRule 可选）
export async function addTodo(input: CreateTodoInput): Promise<Todo> {
  const res = await fetch("/api/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // ✅ 保证字段稳定
    body: JSON.stringify({
      title: input.title,
      resetRule: input.resetRule ?? null,
      dueDate: input.dueDate ?? null,
    }),
  });

  if (!res.ok) throw new Error("Failed to add todo");
  return res.json();
}

// ✅ 更新 todo：如果你要在 TaskItem 里改 dueDate，这里也要允许
export async function updateTodo(
  id: string,
  partial: Partial<Pick<Todo, "title" | "completed" | "starred" | "dueDate">>
): Promise<Todo> {
  const res = await fetch(`/api/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(partial),
  });
  if (!res.ok) throw new Error("Failed to update todo");
  return res.json();
}

// 删除 todo
export async function deleteTodo(id: string): Promise<void> {
  const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete todo");
}
