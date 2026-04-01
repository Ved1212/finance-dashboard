import { createContext, useContext, useState, useEffect } from 'react';
import { transactions as initialTx } from '../data/mockData';
const AppContext = createContext();

export function AppProvider({ children }) {
  const [role, setRole] = useState('admin');
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('fin_transactions');
    return saved ? JSON.parse(saved) : initialTx;
  });
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');
  const [darkMode] = useState(true);

  useEffect(() => {
    localStorage.setItem('fin_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (tx) => {
    setTransactions(prev => [{ ...tx, id: Date.now() }, ...prev]);
  };

  const editTransaction = (id, updates) => {
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpenses = Math.abs(transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0));
  const balance = totalIncome - totalExpenses;

  return (
    <AppContext.Provider value={{
      role, setRole, transactions, addTransaction, editTransaction, deleteTransaction,
      filterCategory, setFilterCategory, filterType, setFilterType,
      searchQuery, setSearchQuery, sortBy, setSortBy,
      totalIncome, totalExpenses, balance, darkMode
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);