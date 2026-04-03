// src/lib/date.ts

// 统一的“今天”key，整个系统都用它
export function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10)
}
