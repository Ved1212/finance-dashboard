import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X } from 'lucide-react';
import { CATEGORIES } from '../../data/mockData';

const cats = CATEGORIES.filter(c => c !== 'All' && c !== 'Income');

export default function TransactionModal({ existing, onClose }) {
  const { addTransaction, editTransaction } = useApp();
  const [form, setForm] = useState(existing || {
    date: new Date().toISOString().split('T')[0],
    description: '', amount: '', category: 'Food', type: 'expense'
  });

  const inp = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = () => {
    if (!form.description || !form.amount) return;
    const amt = parseFloat(form.amount);
    const final = { ...form, amount: form.type === 'expense' ? -Math.abs(amt) : Math.abs(amt), category: form.type === 'income' ? 'Income' : form.category };
    if (existing) editTransaction(existing.id, final);
    else addTransaction(final);
    onClose();
  };

  const inputStyle = {
    width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border)',
    background: 'var(--bg3)', color: 'var(--text)', fontFamily: 'inherit', fontSize: 13, outline: 'none'
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, backdropFilter: 'blur(4px)' }}>
      <div style={{ background: 'var(--bg2)', borderRadius: 16, padding: 28, width: 380, border: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h3 style={{ fontSize: 16, fontWeight: 600 }}>{existing ? 'Edit Transaction' : 'Add Transaction'}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)' }}><X size={18} /></button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            {['expense', 'income'].map(t => (
              <button key={t} onClick={() => setForm(f => ({ ...f, type: t }))} style={{
                flex: 1, padding: '9px 0', borderRadius: 8, border: '1px solid var(--border)',
                background: form.type === t ? (t === 'income' ? 'rgba(78,205,196,0.2)' : 'rgba(255,107,107,0.2)') : 'transparent',
                color: form.type === t ? (t === 'income' ? 'var(--income)' : 'var(--expense)') : 'var(--muted)',
                cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600, textTransform: 'capitalize'
              }}>{t}</button>
            ))}
          </div>
          <input placeholder="Description" value={form.description} onChange={inp('description')} style={inputStyle} />
          <input placeholder="Amount (₹)" type="number" value={form.amount} onChange={inp('amount')} style={inputStyle} />
          <input type="date" value={form.date} onChange={inp('date')} style={inputStyle} />
          {form.type === 'expense' && (
            <select value={form.category} onChange={inp('category')} style={inputStyle}>
              {cats.map(c => <option key={c}>{c}</option>)}
            </select>
          )}
          <button onClick={handleSubmit} style={{
            padding: '11px', borderRadius: 8, border: 'none', cursor: 'pointer',
            background: 'linear-gradient(135deg, var(--accent), #9b59b6)',
            color: '#fff', fontFamily: 'inherit', fontSize: 14, fontWeight: 600
          }}>
            {existing ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  );
}