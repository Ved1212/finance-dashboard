import TransactionList from "../components/Transactions/TransactionList";
export default function TransactionsPage() {
  return (
    <div style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', padding: '22px 20px', border: '1px solid var(--border)' }}>
      <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>All Transactions</p>
      <TransactionList />
    </div>
  );
}