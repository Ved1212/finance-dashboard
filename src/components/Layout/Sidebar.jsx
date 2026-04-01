
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Wallet } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const nav = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
];

export default function Sidebar({ page, setPage }) {
  const { role, setRole } = useApp();

  return (
    <aside style={{
      width: 220, background: 'var(--bg2)', borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', padding: '24px 16px',
      position: 'sticky', top: 0, height: '100vh'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 36 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <Wallet size={18} color="#fff" />
        </div>
        <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: '-0.3px' }}>FinTrack</span>
      </div>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
        {nav.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setPage(id)} style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px',
            borderRadius: 10, border: 'none', cursor: 'pointer', textAlign: 'left',
            fontFamily: 'inherit', fontSize: 13, fontWeight: page === id ? 600 : 400,
            background: page === id ? 'rgba(124,106,247,0.15)' : 'transparent',
            color: page === id ? 'var(--accent)' : 'var(--muted)',
            transition: 'all var(--transition)'
          }}>
            <Icon size={16} />
            {label}
          </button>
        ))}
      </nav>

      <div style={{ marginTop: 'auto' }}>
        <p style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 8, paddingLeft: 4 }}>ROLE</p>
        <select value={role} onChange={e => setRole(e.target.value)} style={{
          width: '100%', padding: '8px 12px', borderRadius: 8, border: '1px solid var(--border)',
          background: 'var(--bg3)', color: 'var(--text)', fontFamily: 'inherit', fontSize: 13,
          cursor: 'pointer', outline: 'none'
        }}>
          <option value="admin">👑 Admin</option>
          <option value="viewer">👁 Viewer</option>
        </select>
        <p style={{ fontSize: 11, color: 'var(--muted)', marginTop: 8, paddingLeft: 4 }}>
          {role === 'admin' ? 'Can add & edit transactions' : 'Read-only access'}
        </p>
      </div>
    </aside>
  );
}