import { configureStore } from '@reduxjs/toolkit';
import auth from './authSlice';
import users from './usersSlice';
import payments from './paymentsSlice';

export const store = configureStore({ reducer: { auth, users, payments } });