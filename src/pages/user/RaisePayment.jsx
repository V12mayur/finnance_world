import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectCurrentUser } from '../../store/authSlice';
import { raisePayment } from '../../store/paymentsSlice';

export default function RaisePayment() {
  const user = useSelector(selectCurrentUser);
  const payments = useSelector((s) => s.payments.list);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState('');
  const [msg, setMsg] = useState('');

  const pending = payments.find((p) => p.userId === user.id && p.status === 'pending');

  const submit = (e) => {
    e.preventDefault();
    const amt = Number(amount);
    if (!amt || amt <= 0) return setMsg('Enter a valid amount');
    dispatch(raisePayment({ userId: user.id, userName: user.name, amount: amt }));
    setMsg(`₹${amt.toLocaleString('en-IN')} raised. Waiting for admin approval.`);
    setAmount('');
  };

  return (
    <div>
      <h1 className="page-title">Raise Payment</h1>

      {pending ? (
        <div className="card notice">
          ⏳ You have a pending payment of <b>₹{pending.amount.toLocaleString('en-IN')}</b>.
          Please wait for admin to approve or reject it before raising a new one.
        </div>
      ) : (
        <form className="card form-narrow" onSubmit={submit}>
          <label>Amount (₹)</label>
          <input className="input" type="number" value={amount}
            onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 5000" />
          <button className="btn btn-primary" type="submit">Raise Payment</button>
        </form>
      )}

      {msg && <div className="success-msg">{msg}</div>}
    </div>
  );
}