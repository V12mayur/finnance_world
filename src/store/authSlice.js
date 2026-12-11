import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: { userId: null, error: null },
  reducers: {
    loginSuccess: (s, a) => { s.userId = a.payload; s.error = null; },
    loginFail: (s, a) => { s.error = a.payload; },
    logout: (s) => { s.userId = null; s.error = null; },
  },
});

export const { loginSuccess, loginFail, logout } = authSlice.actions;
export const selectCurrentUser = (s) =>
  s.users.list.find((u) => u.id === s.auth.userId) || null;
export default authSlice.reducer;