import { useApp } from '../../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { CATEGORY_COLORS } from '../../data/mockData';
import { AlertTriangle, TrendingUp, Award } from 'lucide-react';

export default function InsightsPanel() {
  const { transactions } = useApp();

  const byCategory = transactions.filter(t => t.type === 'expense').reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
    return acc;
  }, {});
  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];

  const byMonth = transactions.reduce((acc, t) => {
    const m = t.date.slice(0, 7);
    if (!acc[m]) acc[m] = { income: 0, expense: 0 };
    if (t.type === 'income') acc[m].income += t.amount;
    else acc[m].expense += Math.abs(t.amount);
    return acc;
  }, {});

  const monthData = Object.entries(byMonth).sort().map(([m, v]) => ({
    month: new Date(m).toLocaleString('default', { month: 'short' }),
    Income: v.income, Expenses: v.expense
  }));

  const catData = Object.entries(byCategory).sort((a, b) => b[1] - a[1]).map(([name, value]) => ({ name, value }));

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = Object.values(byCategory).reduce((s, v) => s + v, 0);
  const savingsRate = totalIncome ? ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1) : 0;

  const insights = [
    { icon: AlertTriangle, color: 'var(--expense)', label: 'Top Spending Category', value: topCategory ? `${topCategory[0]} — ₹${topCategory[1].toLocaleString('en-IN')}` : 'N/A' },
    { icon: TrendingUp, color: 'var(--accent)', label: 'Savings Rate', value: `${savingsRate}% of income saved` },
    { icon: Award, color: 'var(--accent3)', label: 'Best Month', value: (() => { const best = monthData.sort((a,b)=>(b.Income-b.Expenses)-(a.Income-a.Expenses))[0]; return best ? `${best.month} — ₹${(best.Income-best.Expenses).toLocaleString('en-IN')} surplus` : 'N/A'; })() },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
        {insights.map(({ icon: Icon, color, label, value }) => (
          <div key={label} style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', padding: '20px', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={{ padding: 8, borderRadius: 8, background: `${color}18` }}><Icon size={16} color={color} /></div>
              <p style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 500 }}>{label}</p>
            </div>
            <p style={{ fontSize: 14, fontWeight: 600, color }}>{value}</p>
          </div>
        ))}
      </div>

      <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', padding: '22px 20px', border: '1px solid var(--border)' }}>
        <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 18 }}>Monthly Income vs Expenses</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={monthData} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" tick={{ fill: '#8892b0', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} tick={{ fill: '#8892b0', fontSize: 12 }} axisLine={false} tickLine={false} width={44} />
            <Tooltip contentStyle={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }} formatter={v => `₹${v.toLocaleString('en-IN')}`} />
            <Bar dataKey="Income" fill="#4ecdc4" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Expenses" fill="#ff6b6b" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', padding: '22px 20px', border: '1px solid var(--border)' }}>
        <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Expense Breakdown Ranking</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {catData.map(({ name, value }, i) => {
            const pct = Math.round(value / totalExpense * 100);
            const color = CATEGORY_COLORS[name] || '#8892b0';
            return (
              <div key={name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 12, color: 'var(--muted)' }}>{i + 1}. {name}</span>
                  <span className="mono" style={{ fontSize: 12, color }}>{pct}% · ₹{value.toLocaleString('en-IN')}</span>
                </div>
                <div style={{ height: 6, borderRadius: 3, background: 'var(--bg3)' }}>
                  <div style={{ height: '100%', borderRadius: 3, background: color, width: `${pct}%`, transition: 'width 0.6s ease' }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}