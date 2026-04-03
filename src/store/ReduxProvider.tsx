// src/lib/ReduxProvider.tsx
'use client';

import { Provider } from 'react-redux';
import { store } from './store';
import { useEffect } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { fetchTodos } from '@/store/slices/todoSlice';

function Bootstrap() {
const dispatch = useAppDispatch();

  useEffect(() => {
    // 首次进入立刻同步一次
    dispatch(fetchTodos());

    // 每分钟检查一次（是否跨过 6 点）
    const id = setInterval(() => {
      dispatch(fetchTodos());
    }, 60_000);

    return () => clearInterval(id);
  }, [dispatch]);

  return null;
}

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <Bootstrap />
      {children}
    </Provider>
  );
}


/*
export default function ReduxProvider({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
*/