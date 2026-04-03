import React, { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { shouldResetTodo } from "@/lib/todoReset";

type TaskItemProps = {
  todo: any;
  onToggle: (todo: any) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updated: any) => void;
};

const TaskItem = ({ todo, onToggle, onDelete, onUpdate }: TaskItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(todo.title);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const now = useMemo(() => new Date(), []);
  const canReset = todo.resetRule ? shouldResetTodo(todo, now) : false;

  const isOverdue = (d?: string | null) => {
    if (!d) return false;
    const due = new Date(`${d}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return due < today;
  };

  const overdue = !todo.completed && isOverdue(todo.dueDate);


  const handleSave = () => {
    const trimmed = String(editedName ?? "").trim();
    if (!trimmed) {
      setEditedName(todo.title);
      setIsEditing(false);
      toast.error("Task title cannot be empty");
      return;
    }
    onUpdate(todo.id, trimmed);
    setIsEditing(false);
    toast.success("Task updated");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setIsEditing(false);
      setEditedName(todo.title);
    }
  };

  const rowBase =
    "group flex items-start gap-3 rounded-xl border border-slate-200/70 bg-white px-3 py-3 shadow-sm transition hover:shadow-md hover:bg-slate-50";
  const textState = todo.completed ? "opacity-70" : "";

  const secondaryBtn =
    "inline-flex h-9 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 active:bg-slate-100";
  const dangerBtn =
    "inline-flex h-9 items-center gap-2 rounded-md border border-rose-200 bg-rose-50 px-3 text-sm font-medium text-rose-700 shadow-sm hover:bg-rose-100 active:bg-rose-200";

  return (
    <>
      <li className={`${rowBase} ${textState}`}>
        {/* star */}
        <button
          type="button"
          onClick={() => onUpdate(todo.id, { starred: !todo.starred })}
          className={[
            "mt-0.5 grid h-9 w-9 place-items-center rounded-lg border border-transparent",
            "text-lg leading-none text-slate-600 hover:bg-slate-100",
            todo.starred ? "text-amber-500" : "",
          ].join(" ")}
          aria-label={todo.starred ? "Unstar task" : "Star task"}
          title={todo.starred ? "Unstar" : "Star"}
        >
          {todo.starred ? "★" : "☆"}
        </button>

        {/* title */}
        <div className="flex-1">
          {isEditing ? (
            <input
              className="h-9 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400"
              value={editedName}
              onChange={(e) => setEditedName(e.target.value)}
              onBlur={handleSave}
              onKeyDown={handleKeyDown}
              autoFocus
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="w-full text-left text-sm font-medium text-slate-900 hover:underline"
              title="Click to edit"
            >
              <span className={todo.completed ? "line-through text-slate-500" : ""}>
                {todo.title}
              </span>
            </button>
          )}

          {/* ✅ 可选：仅完成态展示一个小 badge（更像产品，不冗余）
          {todo.completed && (
            <div className="mt-1">
              <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                Completed
              </span>
            </div>
          )}
             */}

          {/* debug only in dev 
          {process.env.NODE_ENV !== "production" && (
            <div className="mt-2 rounded-lg bg-slate-50 p-2 text-xs text-slate-600">
              <div>🕒 now: {now.toLocaleString()}</div>
              <div>⏰ resetAtHour: {todo.resetRule?.resetAtHour}</div>
              <div>📅 lastResetAt: {todo.lastResetAt}</div>
              <div>
                🔄 shouldResetTodo:{" "}
                <span className={canReset ? "font-bold text-rose-600" : "text-emerald-600"}>
                  {String(canReset)}
                </span>
              </div>
            </div>
          )} */}


          {todo.dueDate && (
            <div className="mt-2 flex items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                Due: {todo.dueDate}
              </span>

              {overdue && (
                <span className="inline-flex items-center rounded-full bg-rose-100 px-2 py-0.5 text-xs font-semibold text-rose-700">
                  Overdue
                </span>
              )}
            </div>
          )}

        </div>

        {/* actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onToggle(todo);
              toast.success(todo.completed ? "Marked as pending" : "Marked as done");
            }}
            className={secondaryBtn}
          >
            {todo.completed ? "Undo" : "Done"}
          </button>

          <input
            type="date"
            value={todo.dueDate ?? ""}
            onChange={(e) => onUpdate(todo.id, { dueDate: e.target.value || null })}
            className="h-9 w-[150px] rounded-md border border-slate-200 bg-white px-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400"
          />


          <button type="button" onClick={() => setConfirmOpen(true)} className={dangerBtn}>
            Delete
          </button>
        </div>
      </li>

      {/* Confirm Modal */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={() => setConfirmOpen(false)}
          />
          <div className="relative w-[92%] max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-lg">
            <div className="text-base font-semibold text-slate-900">Delete task?</div>
            <div className="mt-1 text-sm text-slate-600">This action cannot be undone.</div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="h-9 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onDelete(todo.id);
                  setConfirmOpen(false);
                  toast.success("Task deleted");
                }}
                className="h-9 rounded-md bg-rose-600 px-3 text-sm font-medium text-white hover:bg-rose-500"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TaskItem;
