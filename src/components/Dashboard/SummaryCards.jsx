import { useApp } from '../../context/AppContext';
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from 'lucide-react';

const fmt = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export default function SummaryCards() {
  const { balance, totalIncome, totalExpenses, transactions } = useApp();
  const savings = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1) : 0;

  const cards = [
    { label: 'Total Balance', value: fmt(balance), icon: Wallet, color: 'var(--accent)', sub: 'Current portfolio' },
    { label: 'Total Income', value: fmt(totalIncome), icon: TrendingUp, color: 'var(--income)', sub: `${transactions.filter(t => t.type === 'income').length} transactions` },
    { label: 'Total Expenses', value: fmt(totalExpenses), icon: TrendingDown, color: 'var(--expense)', sub: `${transactions.filter(t => t.type === 'expense').length} transactions` },
    { label: 'Savings Rate', value: `${savings}%`, icon: PiggyBank, color: 'var(--accent3)', sub: 'Of total income' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
      {cards.map(({ label, value, icon: Icon, color, sub }) => (
        <div key={label} style={{
          background: 'var(--bg2)', borderRadius: 'var(--radius)', padding: '22px 20px',
          border: '1px solid var(--border)', position: 'relative', overflow: 'hidden',
          transition: 'transform var(--transition), box-shadow var(--transition)',
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 8px 30px ${color}22`; }}
          onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
        >
          <div style={{ position: 'absolute', top: -16, right: -16, width: 80, height: 80, borderRadius: '50%', background: `${color}15` }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
            <p style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 500 }}>{label}</p>
            <div style={{ padding: 8, borderRadius: 10, background: `${color}18` }}>
              <Icon size={16} color={color} />
            </div>
          </div>
          <p className="mono" style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.5px', color }}>{value}</p>
          <p style={{ fontSize: 11, color: 'var(--muted)', marginTop: 6 }}>{sub}</p>
        </div>
      ))}
    </div>
  );
}