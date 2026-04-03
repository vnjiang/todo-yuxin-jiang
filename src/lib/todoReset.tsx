// src/lib/todoReset.ts
import { differenceInCalendarDays, isAfter, setHours, setMinutes, setSeconds } from 'date-fns';
import type { Todo } from '@/types/todo';

function getResetTime(date: Date, hour: number) {
  return setSeconds(setMinutes(setHours(date, hour), 0), 0);
}

export function shouldResetTodo(todo: Todo, now: Date): boolean {
  const { resetRule, lastResetAt } = todo;
  if (!resetRule || !lastResetAt) return false;

  const last = new Date(lastResetAt);

 // 还没到今天的 reset 时间，一律不 reset
  const todayResetTime = getResetTime(now, resetRule.resetAtHour);
  if (!isAfter(now, todayResetTime)) return false;

  // ===== DAILY =====
  if (resetRule.type === 'DAILY') {
    return differenceInCalendarDays(now, last) >= 1;
  }

  // ===== EVERY N DAYS =====
  if (resetRule.type === 'EVERY_N_DAYS') {
    const interval = resetRule.interval ?? 1;
    return differenceInCalendarDays(now, last) >= interval;
  }

  // ===== WEEKLY =====
  if (resetRule.type === 'WEEKLY') {
    const today = now.getDay(); // 0-6
    if (!resetRule.daysOfWeek?.includes(today)) return false;

    // 防止同一天重复 reset
    return differenceInCalendarDays(now, last) >= 1;
  }

  return false;
}