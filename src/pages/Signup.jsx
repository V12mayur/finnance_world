import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../store/usersSlice';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');
  const users = useSelector((s) => s.users.list);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (users.some((u) => u.email === form.email))
      return setErr('Email already registered');
    dispatch(registerUser(form));
    navigate('/login');
  };

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <div className="brand brand-center">
          <span className="brand-mark">FW</span>
          <div>
            <div className="brand-name">Finance World</div>
            <div className="brand-role">Create account</div>
          </div>
        </div>

        <label>Full name</label>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />

        <label>Email</label>
        <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />

        <label>Password</label>
        <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />

        {err && <div className="error">{err}</div>}

        <button className="btn btn-primary" type="submit">Sign up</button>
        <div className="auth-hint">
          Already have account? <Link to="/login">Login</Link>
        </div>
      </form>
    </div>
  );
}