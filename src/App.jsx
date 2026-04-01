import { useState } from 'react';
import { AppProvider } from './context/AppContext'; 

import Sidebar from './components/Layout/Sidebar';   
import Topbar from './components/Layout/Topbar';
import DashboardPage from './pages/DashboardPage';
import TransactionsPage from './pages/TransactionsPage';
import InsightsPage from './pages/InsightsPage';

export default function App() {
  const [page, setPage] = useState('dashboard');

  return (
    <AppProvider>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        
        <Sidebar page={page} setPage={setPage} />

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          
          <Topbar page={page} />

          <main style={{ flex: 1, padding: '28px 32px', overflowY: 'auto' }}>
            {page === 'dashboard' && <DashboardPage />}
            {page === 'transactions' && <TransactionsPage />}
            {page === 'insights' && <InsightsPage />}
          </main>

        </div>
      </div>
    </AppProvider>
  );
}