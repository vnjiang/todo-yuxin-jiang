//闲置了，没用上

'use client';

import { useSelector, useDispatch } from 'react-redux';
import TaskItem from '@/components/TaskItem';
import editTodo from '@/store/slices/todoSlice';

const StarredTasks = () => {
  const todos = useSelector((state: any) => state.todos.todos);
  const starredUncompleted = todos.filter((t: any) =>  !t.isCompleted);
    const dispatch = useDispatch<any>();

    function fetchTodos(): any {
        throw new Error('Function not implemented.');
    }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">⭐ 收藏夹</h2>
      {starredUncompleted.length === 0 ? (
        <p className="text-gray-500">暂无收藏任务</p>
      ) : (
        <ul>
          {starredUncompleted.map((todo: any) => (
            <TaskItem
              key={todo.id}
              todo={todo}
              onToggle={() => { }} // 可以留空
              onDelete={() => { }} // 可以留空
              onUpdate={(id: any, updatedData: any) => dispatch(editTodo as any)({ id, updatedTodo: updatedData }).then(() => dispatch(fetchTodos()))}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default StarredTasks;
