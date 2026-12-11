import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectCurrentUser } from '../../store/authSlice';
import { updateCredentials } from '../../store/usersSlice';

export default function AccountSettings() {
  const user = useSelector(selectCurrentUser);
  const dispatch = useDispatch();
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState(user.password);
  const [msg, setMsg] = useState('');

  const save = (e) => {
    e.preventDefault();
    dispatch(updateCredentials({ id: user.id, email, password }));
    setMsg('Credentials updated ✔');
  };

  return (
    <div>
      <h1 className="page-title">Account Settings</h1>

      <form className="card form-narrow" onSubmit={save}>
        <label>Email</label>
        <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label>Password</label>
        <input className="input" type="text" value={password} onChange={(e) => setPassword(e.target.value)} />

        <button className="btn btn-primary" type="submit">Save Changes</button>
        {msg && <div className="success-msg">{msg}</div>}
      </form>
    </div>
  );
}