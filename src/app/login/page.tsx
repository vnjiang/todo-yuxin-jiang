'use client';

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';// Redux 的 Hook，用于“派发”操作（比如发起登录）。
import { userLogin } from '@/store/slices/authSlice';//定义在 authSlice 里的登录操作（thunk）。
import { useNavigate } from 'react-router-dom';// React Router 提供的跳转函数（比如登录成功跳转首页）。
import { Anybody } from 'next/font/google';


const Login = () => {//定义一个名叫 Login 的 React 函数组件。
    //初始化工具和状态
  const dispatch = useDispatch<any>();//用来触发 Redux 的动作（比如调用登录）。
  const navigate = useNavigate();//跳转用，比如 navigate('/') 跳回主页。
  const [form, setForm] = useState({ email: '', password: '' });//form 是一个对象，包含两个字段：邮箱和密码；初始值都是空字符串

  //输入变化处理函数，用于响应输入框的值改变
  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  //表单提交处理
  const handleSubmit = async (e: any) => {
    e.preventDefault(); // 🚫 阻止表单自己刷新页面（我们想自己控制它）
    try {
      await dispatch((userLogin as any)(form)).unwrap(); // 🚀 把你输入的邮箱和密码发给后端检查
      navigate('/'); // ✅ 登录成功后，跳转到首页（比如任务列表）
    } catch (err) {
      alert('登录失败，请检查邮箱和密码');// 登录失败提示
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h2 className="text-2xl font-bold mb-4">登录</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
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
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">
          登录
        </button>
      </form>
    </div>
  );
};

export default Login;
