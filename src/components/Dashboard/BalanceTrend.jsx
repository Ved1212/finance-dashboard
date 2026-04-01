import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { balanceTrend } from '../../data/mockData';

export default function BalanceTrend() {
  const fmt = v => `₹${(v / 1000).toFixed(0)}k`;

  return (
    <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', padding: '22px 20px', border: '1px solid var(--border)', marginBottom: 20 }}>
      <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 18 }}>Balance Trend</p>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={balanceTrend} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c6af7" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#7c6af7" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="month" tick={{ fill: '#8892b0', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={fmt} tick={{ fill: '#8892b0', fontSize: 12 }} axisLine={false} tickLine={false} width={44} />
          <Tooltip
            contentStyle={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 13 }}
            formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Balance']}
            labelStyle={{ color: 'var(--muted)' }}
          />
          <Area type="monotone" dataKey="balance" stroke="#7c6af7" strokeWidth={2.5} fill="url(#grad)" dot={{ fill: '#7c6af7', r: 4 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}