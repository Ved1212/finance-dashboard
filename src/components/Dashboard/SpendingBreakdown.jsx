import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useApp } from '../../context/AppContext';
import { CATEGORY_COLORS } from '../../data/mockData';

export default function SpendingBreakdown() {
  const { transactions } = useApp();

  const data = Object.entries(
    transactions.filter(t => t.type === 'expense').reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);

  if (!data.length) return <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', padding: 24, border: '1px solid var(--border)', textAlign: 'center', color: 'var(--muted)' }}>No expense data</div>;

  return (
    <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', padding: '22px 20px', border: '1px solid var(--border)' }}>
      <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 18 }}>Spending by Category</p>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
            {data.map((entry) => (
              <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#8892b0'} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }}
            formatter={v => [`₹${v.toLocaleString('en-IN')}`, '']}
          />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: 'var(--muted)' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}