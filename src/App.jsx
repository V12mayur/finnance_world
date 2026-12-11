import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from './store/authSlice';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import GraphPage from './pages/admin/GraphPage';
import PaymentApproval from './pages/admin/PaymentApproval';
import UsersManage from './pages/admin/UsersManage';
import SettleHistory from './pages/admin/SettleHistory';
import RaisePayment from './pages/user/RaisePayment';
import PaymentHistory from './pages/user/PaymentHistory';
import AccountSettings from './pages/user/AccountSettings';

function Protected({ role, children }) {
  const user = useSelector(selectCurrentUser);
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role)
    return <Navigate to={user.role === 'admin' ? '/admin/graph' : '/user/raise'} />;
  return <Layout>{children}</Layout>;
}

export default function App() {
  const user = useSelector(selectCurrentUser);
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/admin/graph" element={<Protected role="admin"><GraphPage /></Protected>} />
      <Route path="/admin/payments" element={<Protected role="admin"><PaymentApproval /></Protected>} />
      <Route path="/admin/users" element={<Protected role="admin"><UsersManage /></Protected>} />
      <Route path="/admin/settle-history" element={<Protected role="admin"><SettleHistory /></Protected>} />

      <Route path="/user/raise" element={<Protected role="user"><RaisePayment /></Protected>} />
      <Route path="/user/history" element={<Protected role="user"><PaymentHistory /></Protected>} />
      <Route path="/user/settings" element={<Protected role="user"><AccountSettings /></Protected>} />

      <Route path="*" element={
        <Navigate to={!user ? '/login' : user.role === 'admin' ? '/admin/graph' : '/user/raise'} />
      } />
    </Routes>
  );
}