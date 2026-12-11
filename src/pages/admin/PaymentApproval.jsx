import { useSelector, useDispatch } from 'react-redux';
import { approvePayment, rejectPayment } from '../../store/paymentsSlice';

export default function PaymentApproval() {
  const payments = useSelector((s) => s.payments.list);
  const dispatch = useDispatch();

  const pending = payments.filter((p) => p.status === 'pending');

  return (
    <div>
      <h1 className="page-title">Payment Approval</h1>
      <p className="page-sub">Approve or reject pending raise requests. Approved payments auto-settle to user.</p>

      <div className="card">
        {pending.length === 0 ? (
          <div className="empty">No pending payments 🎉</div>
        ) : (
          <table className="table">
            <thead>
              <tr><th>User</th><th>Amount</th><th>Raised On</th><th>Action</th></tr>
            </thead>
            <tbody>
              {pending.map((p) => (
                <tr key={p.id}>
                  <td>{p.userName}</td>
                  <td>₹{p.amount.toLocaleString('en-IN')}</td>
                  <td>{new Date(p.createdAt).toLocaleString('en-IN')}</td>
                  <td className="row-actions">
                    <button className="btn btn-success" onClick={() => dispatch(approvePayment(p.id))}>Approve</button>
                    <button className="btn btn-danger" onClick={() => dispatch(rejectPayment(p.id))}>Reject</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}