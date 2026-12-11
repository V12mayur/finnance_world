import { createSlice } from '@reduxjs/toolkit';

const daysAgo = (n) => new Date(Date.now() - n * 86400000).toISOString();

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [
      { id: 'admin-1', name: 'Admin Slice', email: 'adminslice@gmail.com',
        password: 'Slice@230', role: 'admin', status: 'active', joinedAt: daysAgo(20) },
      { id: 'u1', name: 'Rahul Sharma', email: 'rahul@example.com',
        password: 'pass123', role: 'user', status: 'active', joinedAt: daysAgo(6) },
      { id: 'u2', name: 'Priya Patel', email: 'priya@example.com',
        password: 'pass123', role: 'user', status: 'blocked', joinedAt: daysAgo(4) },
      { id: 'u3', name: 'Amit Kumar', email: 'amit@example.com',
        password: 'pass123', role: 'user', status: 'active', joinedAt: daysAgo(2) },
    ],
  },
  reducers: {
    registerUser: (s, a) => {
      s.list.push({
        id: `u-${Date.now()}`, ...a.payload, role: 'user',
        status: 'active', joinedAt: new Date().toISOString(),
      });
    },
    blockUser: (s, a) => { const u = s.list.find(u => u.id === a.payload); if (u) u.status = 'blocked'; },
    unblockUser: (s, a) => { const u = s.list.find(u => u.id === a.payload); if (u) u.status = 'active'; },
    updateCredentials: (s, a) => {
      const u = s.list.find(u => u.id === a.payload.id);
      if (u) { u.email = a.payload.email; u.password = a.payload.password; }
    },
  },
});

export const { registerUser, blockUser, unblockUser, updateCredentials } = usersSlice.actions;
export default usersSlice.reducer;