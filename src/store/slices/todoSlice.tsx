//Redux thunk所在地

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getTodos, addTodo, updateTodo, deleteTodo } from '@/lib/todoApi';


import { shouldResetTodo } from '@/lib/todoReset';


import type { Todo, CreateTodoInput } from '@/types/todo';



type EditDailyTaskPayload = {
  id: string;
  // 这里根据你的后端字段来，如果是 title/completed 就写这两个
  updatedTodo: Partial<Todo>;
};




type TodosState = {
  todos: Todo[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
};

const initialState: TodosState = {
  todos: [],
  status: 'idle',
};




// 获取任务列表
export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
  return await getTodos();
});





export const createTodo = createAsyncThunk<Todo, CreateTodoInput>(
  'todos/createTodo',
  async (payload) => {
    return await addTodo(payload);
  }
);


// 更新任务
export const editDailyTask = createAsyncThunk<
  Todo,
  EditDailyTaskPayload
>(
  'todos/editDailyTask',
  async ({ id, updatedTodo }) => {
    return await updateTodo(id, updatedTodo);
  }
);
// 删除任务
export const removeTodo = createAsyncThunk('todos/removeTodo', async (id: any) => {
  await deleteTodo(id);
  return id;
});


const todoSlice = createSlice({
  name: 'todos',
  initialState,   // ✅ 用上面已经声明好类型的 initialState
  reducers: {
    markTaskDone(state, action) {
      const task = state.todos.find(t => t.id === action.payload);
      if (task) {
        task.completed = true;
        task.lastResetAt = new Date().toISOString();
      }
    }

  }
  ,
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.status = 'loading';
      })

      .addCase(fetchTodos.fulfilled, (state, action) => {
        const now = new Date();

        state.todos = action.payload.map(todo => {
          if (shouldResetTodo(todo, now)) {
            return {
              ...todo,
              completed: false,
              lastResetAt: now.toISOString(),
            };
          }
          return todo;
        });

        state.status = 'succeeded';
      })



      .addCase(fetchTodos.rejected, (state) => {
        state.status = 'failed';
      })

      .addCase(createTodo.fulfilled, (state, action) => {
        state.todos.push(action.payload);
      })


      .addCase(editDailyTask.fulfilled, (state, action) => {
        console.log("✅ 后端返回更新：", action.payload);
        state.todos = state.todos.map((todo) =>
          todo.id === action.payload.id ?  { ...todo, ...action.payload } : todo
        );
      })

      .addCase(removeTodo.fulfilled, (state, action) => {
        state.todos = state.todos.filter((todo) => todo.id !== action.payload);
      });
  }
});

export default todoSlice.reducer;
