import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../../store/authSlice';

export default function PaymentHistory() {
  const user = useSelector(selectCurrentUser);
  const payments = useSelector((s) => s.payments.list.filter((p) => p.userId === user.id));

  const approved = payments.filter((p) => p.status === 'approved');
  const total = approved.reduce((a, p) => a + p.amount, 0);

  return (
    <div>
      <h1 className="page-title">Payment History</h1>

      <div className="stat-grid">
        <div className="stat stat-blue">
          <div className="stat-value">₹{total.toLocaleString('en-IN')}</div>
          <div className="stat-label">Total Approved</div>
        </div>
        <div className="stat stat-gold">
          <div className="stat-value">{payments.length}</div>
          <div className="stat-label">Total Requests</div>
        </div>
      </div>

      <div className="card">
        {payments.length === 0 ? (
          <div className="empty">No payments yet.</div>
        ) : (
          <table className="table">
            <thead><tr><th>Amount</th><th>Status</th><th>Raised</th><th>Settled</th></tr></thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id}>
                  <td>₹{p.amount.toLocaleString('en-IN')}</td>
                  <td><span className={`badge badge-${p.status}`}>{p.status}</span></td>
                  <td>{new Date(p.createdAt).toLocaleString('en-IN')}</td>
                  <td>{p.settledAt ? new Date(p.settledAt).toLocaleString('en-IN') : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}