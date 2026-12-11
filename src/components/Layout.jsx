import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout, selectCurrentUser } from '../store/authSlice';

const MENUS = {
  admin: [
    { to: '/admin/graph', label: 'Graph', icon: '📊' },
    { to: '/admin/payments', label: 'Payment Approval', icon: '✅' },
    { to: '/admin/users', label: 'Users Manage', icon: '👥' },
    { to: '/admin/settle-history', label: 'Settle History', icon: '📜' },
  ],
  user: [
    { to: '/user/raise', label: 'Raise Payment', icon: '💰' },
    { to: '/user/history', label: 'Payment History', icon: '📋' },
    { to: '/user/settings', label: 'Account Settings', icon: '⚙️' },
  ],
};

export default function Layout({ children }) {
  const user = useSelector(selectCurrentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const menu = MENUS[user.role] || [];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">FW</span>
          <div>
            <div className="brand-name">Finance World</div>
            <div className="brand-role">{user.role === 'admin' ? 'Admin' : 'User'}</div>
          </div>
        </div>

        <nav className="menu">
          {menu.map((m) => (
            <NavLink key={m.to} to={m.to}
              className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}>
              <span className="menu-icon">{m.icon}</span>
              {m.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-chip">
            <div className="avatar">{user.name.charAt(0)}</div>
            <div>
              <div className="chip-name">{user.name}</div>
              <div className="chip-mail">{user.email}</div>
            </div>
          </div>
          <button className="btn btn-ghost" onClick={() => { dispatch(logout()); navigate('/login'); }}>
            Logout
          </button>
        </div>
      </aside>

      <main className="content">{children}</main>
    </div>
  );
}