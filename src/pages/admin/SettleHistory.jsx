import { useState } from 'react';
import { useSelector } from 'react-redux';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

const isSame = (d, s) => new Date(d).toISOString().slice(0, 10) === s;

export default function SettleHistory() {
  const payments = useSelector((s) => s.payments.list.filter((p) => p.status === 'approved'));
  const [range, setRange] = useState('today');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const filterFn = (p) => {
    const d = new Date(p.settledAt);
    const today = new Date().toISOString().slice(0, 10);
    if (range === 'today') return p.settledAt.slice(0, 10) === today;
    if (range === 'day') return p.settledAt.slice(0, 10) === date;
    if (range === 'month') return p.settledAt.slice(0, 7) === date.slice(0, 7);
    if (range === 'year') return p.settledAt.slice(0, 4) === date.slice(0, 4);
    return true;
  };

  const filtered = payments.filter(filterFn);
  const total = filtered.reduce((a, p) => a + p.amount, 0);

  const pendingToday = useSelector((s) =>
    s.payments.list.filter(
      (p) => p.status === 'pending' && p.createdAt.slice(0, 10) === new Date().toISOString().slice(0, 10)
    )
  );
  const pendingSum = pendingToday.reduce((a, p) => a + p.amount, 0);

  const grouped = {};
  payments.forEach((p) => {
    const k = p.settledAt.slice(0, 10);
    grouped[k] = (grouped[k] || 0) + p.amount;
  });
  const chartData = Object.entries(grouped)
    .sort()
    .slice(-10)
    .map(([d, v]) => ({ date: d.slice(5), amount: v }));

  return (
    <div>
      <h1 className="page-title">Settle History</h1>

      <div className="stat-grid">
        <div className="stat stat-blue">
          <div className="stat-value">₹{total.toLocaleString('en-IN')}</div>
          <div className="stat-label">Settled (filtered)</div>
        </div>
        <div className="stat stat-gold">
          <div className="stat-value">₹{pendingSum.toLocaleString('en-IN')}</div>
          <div className="stat-label">Pending Today</div>
        </div>
      </div>

      <div className="filter-bar">
        <select className="input" value={range} onChange={(e) => setRange(e.target.value)}>
          <option value="today">Today</option>
          <option value="day">Specific Day</option>
          <option value="month">Month</option>
          <option value="year">Year</option>
          <option value="all">All Time</option>
        </select>
        {range !== 'today' && range !== 'all' && (
          <input type="date" className="input" value={date} onChange={(e) => setDate(e.target.value)} />
        )}
      </div>

      <div className="card">
        <h3>Settled Amount — Trading View</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData}>
            <CartesianGrid stroke="rgba(0,212,255,0.15)" />
            <XAxis dataKey="date" stroke="#8a93a5" />
            <YAxis stroke="#8a93a5" />
            <Tooltip contentStyle={{ background: '#0f1520', border: '1px solid #00d4ff', borderRadius: 8 }}
              formatter={(v) => `₹${v.toLocaleString('en-IN')}`} />
            <Bar dataKey="amount" fill="url(#goldGrad)" radius={[6, 6, 0, 0]}>
              <defs>
                <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffc93c" />
                  <stop offset="100%" stopColor="#00d4ff" />
                </linearGradient>
              </defs>
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h3>Settled Payments</h3>
        <table className="table">
          <thead><tr><th>User</th><th>Amount</th><th>Settled On</th></tr></thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>{p.userName}</td>
                <td>₹{p.amount.toLocaleString('en-IN')}</td>
                <td>{new Date(p.settledAt).toLocaleString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}