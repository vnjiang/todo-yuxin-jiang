/* todo-next-ts\src\app\todolist\page.tsx */
/*tailwind */

'use client';

import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTodos, createTodo, editDailyTask, removeTodo } from '@/store/slices/todoSlice';
import TaskFilter from '@/components/TaskFilter';
import TaskChart from '@/components/TaskChart';
import TaskList from '@/components/TaskList';
import type { ResetRule,CreateTodoInput } from '@/types/todo';



const TodoList = () => {
  const dispatch = useDispatch<any>();
  const todos = useSelector((state: any) => state.todos.todos);
  const [taskName, setTaskName] = useState('');
  const [filteredTodos, setFilteredTodos] = useState(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [dueDate, setDueDate] = useState<string>("");


  const [resetRule, setResetRule] = useState<ResetRule>({
    type: 'DAILY',
    resetAtHour: 6,
  });



  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);//直接写[]也一样，不过next.js要求加dispatch

  const handleAdd = async () => {
    if (!taskName.trim()) return;
    await dispatch(
      createTodo({
        title: taskName,
        resetRule,
        dueDate: dueDate || null,
      })
    );
    setTaskName('');
    setDueDate("");
  };



  const handleUpdate = async (id: string, updatedData: any) => {
    const updatedTodo =
      typeof updatedData === 'string'
        ? { title: updatedData }          // ✅ 改标题
        : updatedData;                    // ✅ 可以直接传 { starred: true } 之类

    await dispatch(
      editDailyTask({
        id,
        updatedTodo,
      }) as any
    );
    dispatch(fetchTodos());
  };


  const handleToggle = async (todo: any) => {
    await dispatch(editDailyTask({
      id: todo.id,
      updatedTodo: { completed: !todo.completed },
    }) as any
    );
    dispatch(fetchTodos());
  };


  const handleDelete = (id: string) => {
    dispatch(removeTodo(id));
  };


  const isOverdue = (d?: string | null) => {
    if (!d) return false;
    const due = new Date(`${d}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return due < today;
  };

  const overdue = todos.filter((t: any) => !t.completed && isOverdue(t.dueDate)).length;


  const total = todos.length;
  const completed = todos.filter((t: any) => t.completed).length;
  const pending = total - completed;
  const card = "rounded-2xl border border-slate-200/60 bg-white p-5 shadow-sm transition hover:shadow-md";
  const starredCount = todos.filter((t: any) => t.starred).length;



  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-8 space-y-6">

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Tasks</h1>
            <p className="text-sm text-slate-500">Track what matters and stay consistent.</p>
          </div>

          <div className="w-full sm:w-[420px]">
            <TaskFilter
              onFilter={(q: string | null) => {
                if (q === null) setFilteredTodos(null);
                else {
                  const filtered = todos.filter((todo: any) =>
                    todo.title.toLowerCase().includes(q.toLowerCase())
                  );
                  setFilteredTodos(filtered);
                }
              }}
            />
          </div>
          <button
            type="button"
            onClick={() => setShowFavoritesOnly((prev) => !prev)}
            className={[
              "h-11 rounded-xl border px-3 text-sm font-medium shadow-sm transition",
              showFavoritesOnly
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            ].join(" ")}
          >
            ⭐ Starred {starredCount > 0 ? `(${starredCount})` : ""}
          </button>

        </div>

        {/* Stats + Chart */}
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-2">
            {/* Total */}
            <div className={card + " min-h-[130px] flex flex-col justify-between"}>
              <div>
                <div className="text-sm text-slate-500">Total</div>
                <div className="mt-2 text-3xl font-semibold text-slate-900">{total}</div>

                <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                  <span>⭐ Starred <span className="font-medium text-slate-700">{starredCount}</span></span>

                </div>
              </div>
            </div>


            {/* Completed */}
            <div className={card + " min-h-[130px]"}>
              <div className="text-sm text-slate-500">Completed</div>
              <div className="mt-2 text-3xl font-semibold text-slate-900">{completed}</div>
              <div className="mt-2 text-xs text-slate-500">{pending} remaining</div>
            </div>

            {/* Pending */}
            <div className={card + " min-h-[130px]"}>
              <div className="text-sm text-slate-500">Pending</div>
              <div className="mt-2 text-3xl font-semibold text-slate-900">{pending}</div>
              <div className="mt-2 text-xs text-slate-500">
                {overdue > 0 ? (
                  <span className="text-rose-600 font-medium">{overdue} overdue</span>
                ) : (
                  "Not finished yet"
                )}
              </div>

            </div>
          </div>



          <div className={card}>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-slate-900">Progress</div>
                <div className="text-xs text-slate-500">Completion overview</div>
              </div>

            </div>

            <div className="mt-2">
              <TaskChart />
            </div>
          </div>
        </div>

        {/* Add Task */}
        <div className={card}>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAdd();
              }}
              placeholder="Add a task..."
              className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400"
            />
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="h-11 w-full sm:w-[200px] rounded-lg border border-slate-200 bg-white px-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400"
            />

            <button
              onClick={handleAdd}
              className="h-11 shrink-0 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white hover:bg-slate-800"
            >
              Add
            </button>
          </div>

        </div>

        {/* List */}
        <div className={card + " p-0"}>
          <div className="border-b border-slate-200/60 px-4 py-3">

            <div className="text-sm font-medium text-slate-900">Task list</div>
            <div className="text-xs text-slate-500">
              Sorted by newest

            </div>
          </div>

          <div className="p-2">
            {/* 先把搜索过滤 + starred 过滤合在一起，避免逻辑冲突 */}
            {(() => {
              const base = ((filteredTodos as any) ?? todos) as any[];
              const visibleTodos = base.filter((todo: any) => {
                if (showFavoritesOnly) return todo.starred;
                return true;
              });

              return (
                <TaskList
                  todos={visibleTodos}
                  isStarredFilter={showFavoritesOnly}
                  onClearStarredFilter={() => setShowFavoritesOnly(false)}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                  onUpdate={handleUpdate}
                />
              );
            })()}


          </div>
        </div>
      </div>
    </div>
  );

};

export default TodoList;