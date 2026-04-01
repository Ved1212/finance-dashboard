import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES, CATEGORY_COLORS } from '../../data/mockData';
import { Edit2, Trash2, Plus, Search } from 'lucide-react';
import TransactionModal from './TransactionModal';

export default function TransactionList({ limit }) {
  const { transactions, deleteTransaction, role, filterCategory, setFilterCategory, filterType, setFilterType, searchQuery, setSearchQuery, sortBy, setSortBy } = useApp();
  const [modal, setModal] = useState(null);
  const isAdmin = role === 'admin';

  let filtered = transactions.filter(t => {
    const catMatch = filterCategory === 'All' || t.category === filterCategory;
    const typeMatch = filterType === 'All' || t.type === filterType;
    const searchMatch = t.description.toLowerCase().includes(searchQuery.toLowerCase());
    return catMatch && typeMatch && searchMatch;
  });

  filtered = [...filtered].sort((a, b) => {
    if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
    if (sortBy === 'amount-desc') return Math.abs(b.amount) - Math.abs(a.amount);
    if (sortBy === 'amount-asc') return Math.abs(a.amount) - Math.abs(b.amount);
    return 0;
  });

  if (limit) filtered = filtered.slice(0, limit);

  const selStyle = { padding: '8px 12px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--bg3)', color: 'var(--text)', fontFamily: 'inherit', fontSize: 12, outline: 'none', cursor: 'pointer' };

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 160 }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
          <input placeholder="Search..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            style={{ ...selStyle, paddingLeft: 32, width: '100%' }} />
        </div>
        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} style={selStyle}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={filterType} onChange={e => setFilterType(e.target.value)} style={selStyle}>
          <option>All</option><option value="income">Income</option><option value="expense">Expense</option>
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={selStyle}>
          <option value="date-desc">Newest</option>
          <option value="date-asc">Oldest</option>
          <option value="amount-desc">Highest</option>
          <option value="amount-asc">Lowest</option>
        </select>
        {isAdmin && (
          <button onClick={() => setModal('new')} style={{
            display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 8, border: 'none',
            background: 'var(--accent)', color: '#fff', cursor: 'pointer', fontFamily: 'inherit', fontSize: 12, fontWeight: 600
          }}>
            <Plus size={14} /> Add
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--muted)', background: 'var(--bg2)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
          No transactions found
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map(t => (
            <div key={t.id} style={{
              background: 'var(--bg2)', borderRadius: 10, padding: '14px 16px', border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', gap: 14, transition: 'border-color var(--transition)',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              <div style={{
                width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                background: `${CATEGORY_COLORS[t.category] || '#7c6af7'}22`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16
              }}>
                {t.type === 'income' ? '↑' : '↓'}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.description}</p>
                <p style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{t.date} · {t.category}</p>
              </div>
              <span className="mono" style={{ fontSize: 14, fontWeight: 600, color: t.type === 'income' ? 'var(--income)' : 'var(--expense)', whiteSpace: 'nowrap' }}>
                {t.type === 'income' ? '+' : ''}₹{Math.abs(t.amount).toLocaleString('en-IN')}
              </span>
              {isAdmin && (
                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={() => setModal(t)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', padding: 4 }}><Edit2 size={14} /></button>
                  <button onClick={() => deleteTransaction(t.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--expense)', padding: 4 }}><Trash2 size={14} /></button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {modal && <TransactionModal existing={modal === 'new' ? null : modal} onClose={() => setModal(null)} />}
    </div>
  );
}