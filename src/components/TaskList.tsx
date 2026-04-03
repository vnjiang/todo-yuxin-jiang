// components/TaskList.jsx
import React from "react";
import TaskItem from "./TaskItem";
import type { Todo } from "@/types/todo";

type TaskListProps = {
  todos: Todo[];
  isStarredFilter?: boolean;
  onClearStarredFilter?: () => void;
  onToggle: (todo: Todo) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updated: Partial<Todo> | string) => void;
};


const TaskList: React.FC<TaskListProps> = ({
  todos,
  isStarredFilter = false,
  onClearStarredFilter,
  onToggle,
  onDelete,
  onUpdate,
}) => {

  if (!todos || todos.length === 0) {
    if (isStarredFilter) {
      return (
        <div className="rounded-2xl border border-slate-200/70 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-amber-50 text-amber-600">
              ★
            </div>
  
            <div className="flex-1">
              <div className="text-sm font-semibold text-slate-900">No starred tasks</div>
              <div className="mt-1 text-sm text-slate-600">
                Star a task to pin it here for quick access.
              </div>
              <div className="mt-2 text-xs text-slate-500">
                Tip: Click ☆ next to a task to star it.
              </div>
            </div>
  
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClearStarredFilter}
                className="h-9 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                disabled={!onClearStarredFilter}
                title={!onClearStarredFilter ? "No clear handler provided" : "Show all tasks"}
              >
                Show all
              </button>
  
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="h-9 rounded-md bg-slate-900 px-3 text-sm font-medium text-white hover:bg-slate-800"
              >
                Add a task
              </button>
            </div>
          </div>
        </div>
      );
    }
  
    // 默认 empty state（非 starred）
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-slate-100 text-slate-600">
          🔍
        </div>
        <div className="mt-4 text-sm font-semibold text-slate-900">Nothing here yet</div>
        <div className="mt-1 text-sm text-slate-600">
          Add a task above, or adjust your search/filter.
        </div>
      </div>
    );
  }
  
  const isOverdue = (d?: string | null) => {
    if (!d) return false;
    const due = new Date(`${d}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return due < today;
  };
  
  

  const sorted = todos
    .slice()
    .sort((a, b) => {
      // 未完成在上
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
    
      // ✅ 未完成中：overdue 置顶（更像产品）
      if (!a.completed && !b.completed) {
        const ao = isOverdue((a as any).dueDate);
        const bo = isOverdue((b as any).dueDate);
        if (ao !== bo) return ao ? -1 : 1;
      }
    
      // 未完成中，starred置顶
      if (!a.completed && !b.completed && a.starred !== b.starred) {
        return (b.starred ? 1 : 0) - (a.starred ? 1 : 0);
      }
    
      // 新的在上（id是数字字符串才成立）
      return Number(b.id) - Number(a.id);
    });
    
  return (
    <ul className="space-y-2">
      {sorted.map((todo) => (
        <TaskItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  );
};

export default TaskList;
