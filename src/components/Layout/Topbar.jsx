
import { useApp } from '../../context/AppContext';
import { Bell, Download } from 'lucide-react';

const titles = { dashboard: 'Overview', transactions: 'Transactions', insights: 'Insights' };

export default function Topbar({ page }) {
  const { role, transactions } = useApp();

  const exportCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = transactions.map(t => [t.date, t.description, t.category, t.type, t.amount]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'transactions.csv'; a.click();
  };

  return (
    <header style={{
      padding: '18px 32px', background: 'var(--bg)', borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 10
    }}>
      <div>
        <h1 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.5px' }}>{titles[page]}</h1>
        <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={exportCSV} style={{
          display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px',
          borderRadius: 8, border: '1px solid var(--border)', background: 'transparent',
          color: 'var(--muted)', cursor: 'pointer', fontSize: 12, fontFamily: 'inherit'
        }}>
          <Download size={14} /> Export CSV
        </button>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 700, color: '#fff'
        }}>
          {role === 'admin' ? 'A' : 'V'}
        </div>
      </div>
    </header>
  );
}