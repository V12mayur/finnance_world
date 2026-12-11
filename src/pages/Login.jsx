import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { loginSuccess, loginFail } from '../store/authSlice';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const users = useSelector((s) => s.users.list);
  const error = useSelector((s) => s.auth.error);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return dispatch(loginFail('Invalid email or password'));
    if (found.status === 'blocked') return dispatch(loginFail('Your account is blocked by admin'));
    dispatch(loginSuccess(found.id));
    navigate(found.role === 'admin' ? '/admin/graph' : '/user/raise');
  };

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <div className="brand brand-center">
          <span className="brand-mark">FW</span>
          <div>
            <div className="brand-name">Finance World</div>
            <div className="brand-role">Login</div>
          </div>
        </div>

        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />

        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />

        {error && <div className="error">{error}</div>}

        <button className="btn btn-primary" type="submit">Login</button>
        <div className="auth-hint">
          New user? <Link to="/signup">Create account</Link>
        </div>
      </form>
    </div>
  );
}