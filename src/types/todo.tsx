// src/types/todo.ts

export type ResetRule =
  | { type: "DAILY"; resetAtHour: number }
  | { type: "EVERY_N_DAYS"; interval: number; resetAtHour: number }
  | { type: "WEEKLY"; daysOfWeek: number[]; resetAtHour: number };

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  starred: boolean;

  // ✅ 新增：到期日期（HTML date input 用 YYYY-MM-DD）
  dueDate?: string | null;

  resetRule: {
    type: "DAILY" | "EVERY_N_DAYS" | "WEEKLY";
    interval?: number;
    daysOfWeek?: number[];
    resetAtHour: number;
  };

  lastResetAt: string; // ISO 时间
}

// ✅ 新增：创建 Todo 时的输入类型（你报错就因为这里缺 dueDate）
export type CreateTodoInput = {
  title: string;
  resetRule?: Todo["resetRule"];
  dueDate?: string | null;
};
