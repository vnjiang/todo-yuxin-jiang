'use client';

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';//Redux 有关的工具，我们用它来“发送注册的请求”。
import { userRegister } from '@/store/slices/authSlice';//从 Redux 里“拿来一个叫 userRegister 的注册请求函数”，等会用它来发注册请求。
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const dispatch = useDispatch<any>();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
 //用 Redux 的 dispatch 去“发送一个注册请求”，把用户填好的 form（里面有名字邮箱密码）传给后端。
 //unwrap() 的作用是：直接拿到返回的结果，或者出错就让它抛出来（方便用 try/catch）
      await (dispatch((userRegister as any)(form)) as any).unwrap();
      navigate('/');
    } catch (err) {
      alert('注册失败，请重试');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h2 className="text-2xl font-bold mb-4">注册</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="姓名"
          className="w-full p-2 border rounded"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="邮箱"
          className="w-full p-2 border rounded"
        />
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="密码"
          className="w-full p-2 border rounded"
        />
        <button type="submit" className="w-full bg-green-600 text-white p-2 rounded">
          注册
        </button>
      </form>
    </div>
  );
};

export default Register;
