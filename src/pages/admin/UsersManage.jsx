import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { blockUser, unblockUser } from '../../store/usersSlice';

export default function UsersManage() {
  const users = useSelector((s) => s.users.list.filter((u) => u.role === 'user'));
  const dispatch = useDispatch();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all');

  const filtered = users.filter((u) => {
    const matchQ = (u.name + u.email).toLowerCase().includes(q.toLowerCase());
    const matchS = status === 'all' || u.status === status;
    return matchQ && matchS;
  });

  return (
    <div>
      <h1 className="page-title">Users Manage</h1>

      <div className="filter-bar">
        <input className="input" placeholder="Search name or email..." value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
        </select>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr><th>Name</th><th>Email</th><th>Status</th><th>Joined</th><th>Action</th></tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td><span className={`badge badge-${u.status}`}>{u.status}</span></td>
                <td>{new Date(u.joinedAt).toLocaleDateString('en-IN')}</td>
                <td>
                  {u.status === 'active' ? (
                    <button className="btn btn-danger" onClick={() => dispatch(blockUser(u.id))}>Block</button>
                  ) : (
                    <button className="btn btn-success" onClick={() => dispatch(unblockUser(u.id))}>Unblock</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}