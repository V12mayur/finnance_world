import { createSlice } from '@reduxjs/toolkit';

const daysAgo = (n) => new Date(Date.now() - n * 86400000).toISOString();

const paymentsSlice = createSlice({
  name: 'payments',
  initialState: {
    list: [
      { id: 'p1', userId: 'u1', userName: 'Rahul Sharma', amount: 5000, status: 'approved', createdAt: daysAgo(5), settledAt: daysAgo(4) },
      { id: 'p2', userId: 'u3', userName: 'Amit Kumar', amount: 12000, status: 'pending', createdAt: daysAgo(1), settledAt: null },
      { id: 'p3', userId: 'u1', userName: 'Rahul Sharma', amount: 3000, status: 'approved', createdAt: daysAgo(2), settledAt: daysAgo(2) },
      { id: 'p4', userId: 'u3', userName: 'Amit Kumar', amount: 7500, status: 'approved', createdAt: daysAgo(1), settledAt: daysAgo(0) },
    ],
  },
  reducers: {
    raisePayment: (s, a) => {
      s.list.push({ id: `p-${Date.now()}`, ...a.payload, status: 'pending',
        createdAt: new Date().toISOString(), settledAt: null });
    },
    approvePayment: (s, a) => {
      const p = s.list.find(p => p.id === a.payload);
      if (p) { p.status = 'approved'; p.settledAt = new Date().toISOString(); }
    },
    rejectPayment: (s, a) => {
      const p = s.list.find(p => p.id === a.payload);
      if (p) p.status = 'rejected';
    },
  },
});

export const { raisePayment, approvePayment, rejectPayment } = paymentsSlice.actions;
export default paymentsSlice.reducer;