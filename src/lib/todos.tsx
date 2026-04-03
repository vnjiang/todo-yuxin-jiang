// src/lib/todos.tsx
import type { Todo } from '@/types/todo';
import { getPool } from './db';
import sql from 'mssql'; // 看你之前怎么引的

// 读取所有 Todos
export async function getTodos(): Promise<Todo[]> {
  const pool = await getPool();
  const result = await pool.request().query(`
    SELECT 
      Id AS id,
      Title AS title,
      Completed AS completed,
      Starred AS starred,
      ResetType,
      ResetInterval,
      ResetDaysOfWeek,
      ResetAtHour,
      LastResetAt
    FROM Todos
    ORDER BY CreatedAt DESC
  `);

  return result.recordset.map((row: any) => ({
    id: row.id,
    title: row.title,
    completed: row.completed,
    starred: row.starred,
    resetRule: {
      type: row.ResetType,
      interval: row.ResetInterval ?? undefined,
      daysOfWeek: row.ResetDaysOfWeek
        ? row.ResetDaysOfWeek.split(',').map(Number)
        : undefined,
      resetAtHour: row.ResetAtHour,
    },
    lastResetAt: row.LastResetAt?.toISOString(),
  }));
}


// 新增 Todo
export async function addTodo(title: string): Promise<Todo> {
  const pool = await getPool();
  const id = Date.now().toString(); // 简单用时间戳当 id

await pool.request()
  .input('Id', sql.VarChar, id)
  .input('Title', sql.NVarChar, title)
  .input('ResetType', sql.NVarChar, 'DAILY')
  .input('ResetAtHour', sql.Int, 6)
  .input('LastResetAt', sql.DateTime, new Date())
  .query(`
    INSERT INTO Todos (
      Id,
      Title,
      Completed,
      Starred,
      CreatedAt,
      ResetType,
      ResetAtHour,
      LastResetAt
    )
    VALUES (
      @Id,
      @Title,
      0,
      0,
      SYSDATETIME(),
      @ResetType,
      @ResetAtHour,
      @LastResetAt
    )
  `);


  // 返回刚插入的这条
  return {
    id,
    title,
    completed: false,
    starred: false,
    resetRule: {
      type: 'DAILY',
      resetAtHour: 6,
    },
    lastResetAt: new Date().toISOString(),
  };
}

// 更新 Todo（部分字段）
export async function updateTodo(
  id: string,
  partial: Partial<Pick<Todo, 'title' | 'completed' | 'starred'>>
): Promise<Todo | null> {
  const pool = await getPool();

  console.log('🟡 updateTodo 入参:', { id, partial });

  await pool.request()
    .input('Id', sql.VarChar, id)
    .input('Title', sql.NVarChar, partial.title ?? null)
    .input('Completed', sql.Bit, partial.completed ?? null)
    .input('Starred', sql.Bit, partial.starred ?? null)
    .query(`
      UPDATE Todos
      SET
        Title     = COALESCE(@Title, Title),
        Completed = COALESCE(@Completed, Completed),
        Starred   = COALESCE(@Starred, Starred)
      WHERE Id = @Id
    `);

  const res = await pool.request()
    .input('Id', sql.VarChar, id)
    .query(`
SELECT
  Id AS id,
  Title AS title,
  Completed AS completed,
  Starred AS starred,
  ResetType,
  ResetInterval,
  ResetDaysOfWeek,
  ResetAtHour,
  LastResetAt
FROM Todos
WHERE Id = @Id

    `);
  console.log('📦 查询结果行数 =', res.recordset.length);

if (res.recordset.length === 0) return null;

const row = res.recordset[0];

return {
  id: row.id,
  title: row.title,
  completed: row.completed,
  starred: row.starred,
  resetRule: {
    type: row.ResetType,
    interval: row.ResetInterval ?? undefined,
    daysOfWeek: row.ResetDaysOfWeek
      ? row.ResetDaysOfWeek.split(',').map(Number)
      : undefined,
    resetAtHour: row.ResetAtHour,
  },
  lastResetAt: row.LastResetAt?.toISOString(),
};


}

// 删除 Todo
export async function deleteTodo(id: string): Promise<boolean> {
  const pool = await getPool();
  const result = await pool.request()
    .input('Id', sql.VarChar, id)   // ✅ varchar
    .query(`
      DELETE FROM Todos WHERE Id = @Id
    `);

  return result.rowsAffected[0] > 0;
}