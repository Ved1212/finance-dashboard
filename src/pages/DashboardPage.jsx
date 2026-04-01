import SummaryCards from "../components/Dashboard/SummaryCards";
import BalanceTrend from "../components/Dashboard/BalanceTrend";
import SpendingBreakdown from "../components/Dashboard/SpendingBreakdown";import TransactionList from '../components/Transactions/TransactionList';

export default function DashboardPage() {
  return (
    <div>
      <SummaryCards />
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 20, marginBottom: 28 }}>
        <BalanceTrend />
        <SpendingBreakdown />
      </div>
      <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', padding: '22px 20px', border: '1px solid var(--border)' }}>
        <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Recent Transactions</p>
        <TransactionList limit={5} />
      </div>
    </div>
  );
}