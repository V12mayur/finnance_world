import { useSelector } from 'react-redux';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
         PieChart, Pie, Cell, Legend } from 'recharts';

export default function GraphPage() {
  const users = useSelector((s) => s.users.list.filter((u) => u.role === 'user'));
  const payments = useSelector((s) => s.payments.list);

  const active = users.filter((u) => u.status === 'active').length;
  const blocked = users.filter((u) => u.status === 'blocked').length;
  const pending = payments.filter((p) => p.status === 'pending').length;

  const last7 = [...Array(7)].map((_, i) => {
    const d = new Date(Date.now() - (6 - i) * 86400000);
    const key = d.toISOString().slice(0, 10);
    return {
      day: d.toLocaleDateString('en-IN', { weekday: 'short' }),
      new: users.filter((u) => u.joinedAt.slice(0, 10) === key).length,
    };
  });

  const pieData = [
    { name: 'Active', value: active },
    { name: 'Blocked', value: blocked },
  ];
  const pieColors = ['#00d4ff', '#ff5470'];

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>

      <div className="stat-grid">
        <Stat label="Total Users" value={users.length} accent="blue" />
        <Stat label="Active Right Now" value={active} accent="green" />
        <Stat label="Blocked" value={blocked} accent="red" />
        <Stat label="Pending Payments" value={pending} accent="gold" />
      </div>

      <div className="card-grid">
        <div className="card">
          <h3>New Users (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={last7}>
              <CartesianGrid stroke="rgba(0,212,255,0.15)" />
              <XAxis dataKey="day" stroke="#8a93a5" />
              <YAxis stroke="#8a93a5" allowDecimals={false} />
              <Tooltip contentStyle={{ background: '#0f1520', border: '1px solid #00d4ff', borderRadius: 8 }} />
              <Line type="monotone" dataKey="new" stroke="#ffc93c" strokeWidth={3} dot={{ fill: '#00d4ff', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3>Active vs Blocked</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={90} label>
                {pieData.map((_, i) => <Cell key={i} fill={pieColors[i]} />)}
              </Pie>
              <Legend />
              <Tooltip contentStyle={{ background: '#0f1520', border: '1px solid #ffc93c', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, accent }) {
  return (
    <div className={`stat stat-${accent}`}>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}