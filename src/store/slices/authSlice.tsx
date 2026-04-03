import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { login, register, logout } from '../api/authApi';

export const userLogin = createAsyncThunk('auth/login', async (credentials) => {
  return await login(credentials);
});

export const userRegister = createAsyncThunk('auth/register', async (userData) => {
  return await register(userData);
});

export const userLogout = createAsyncThunk('auth/logout', async () => {
  await logout();
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(userLogin.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(userRegister.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(userLogout.fulfilled, (state) => {
        state.user = null;
      });
  }
});

export default authSlice.reducer;

