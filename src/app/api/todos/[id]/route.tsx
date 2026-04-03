// src/app/api/todos/[id]/route.ts
import { NextResponse } from 'next/server';
import { updateTodo, deleteTodo } from '@/lib/todos';

type Params = { params: { id: string } };

export async function PATCH(req: Request, context: { params: { id: string } }) {
  const { id } = await context.params;  
  const body = await req.json();

  const updated = await updateTodo(id, body);   // ✅ await
  if (!updated) {
        console.log('🔴 数据库里没找到这个 id，对应 404');
    return NextResponse.json({ message: 'Todo not found' }, { status: 404 });
  }
  return NextResponse.json(updated);
}

export async function DELETE(
  req: Request,
  context: { params: { id: string } }
) {
  const { id } = await context.params;

  console.log("DELETE 取到的 id =", id);

  const ok = await deleteTodo(id);

  if (!ok) {
    return NextResponse.json({ message: "Todo not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
