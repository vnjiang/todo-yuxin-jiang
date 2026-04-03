// src/app/api/todos/route.ts
import { NextResponse } from 'next/server';
import { getTodos, addTodo,updateTodo, deleteTodo } from '@/lib/todos';

export async function GET() {
  const todos = await getTodos();
  return NextResponse.json(todos);
}

export async function POST(req: Request) {
  const body = await req.json();
  const title: string = body.title;

  if (!title) {
    return NextResponse.json({ message: 'Title is required' }, { status: 400 });
  }

  const newTodo = await addTodo(title);
  return NextResponse.json(newTodo, { status: 201 });
}

type Params = { params: { id: string } };

// 更新某一条 todo
export async function PATCH(req: Request, { params }: Params) {
  const { id } = params;
  const body = await req.json();

  // body 里可以是 { title?, completed?, starred? }
  const updated = updateTodo(id, body); // 如果是 async，要改成 await

  if (!updated) {
    return NextResponse.json({ message: 'Todo not found' }, { status: 404 });
  }

  return NextResponse.json(updated);
}


// 删除某一条 todo
export async function DELETE(req: Request, { params }: Params) {
  const { id } = params;

  const ok = deleteTodo(id); // 如果是 async，要改成 await

  if (!ok) {
    return NextResponse.json({ message: 'Todo not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
