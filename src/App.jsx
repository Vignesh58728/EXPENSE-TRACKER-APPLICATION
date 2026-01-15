import React, { useState, useEffect } from 'react';
// Wait, I removed this import in previous step but need to be consistent if I add it back or not. I'll remove it as I haven't created the file.
// Actually I replaced the whole file content previously, so I should be careful.
// Let's stick to the inline header.
import Summary from './components/Summary';
import TransactionList from './components/TransactionList';
import TransactionForm from './components/TransactionForm';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    if (saved) {
      return JSON.parse(saved);
    }
    return [];
  });

  const [filter, setFilter] = useState('all');
  const [edit, setEdit] = useState(null);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const updateTransaction = (updatedTransaction) => {
    setTransactions(transactions.map(t => t.id === updatedTransaction.id ? updatedTransaction : t));
    setEdit(null);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const setEditTransaction = (transaction) => {
    setEdit(transaction);
  };

  const filteredTransactions = transactions.filter(t => {
    if (filter === 'income') return t.amount > 0;
    if (filter === 'expense') return t.amount < 0;
    return true;
  });

  return (
    <div className="container">
      <header>
        <h1>Expense Tracker</h1>
        <p style={{ color: '#94a3b8' }}>Manage your finances efficiently</p>
      </header>

      <Summary transactions={transactions} />
      <TransactionForm
        addTransaction={addTransaction}
        updateTransaction={updateTransaction}
        edit={edit}
        cancelEdit={() => setEdit(null)}
      />

      <div className="glass-card" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h4 style={{ color: '#e2e8f0', margin: 0 }}>Filter History</h4>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['all', 'income', 'expense'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                border: 'none',
                background: filter === f ? '#6366f1' : 'rgba(30, 41, 59, 0.6)',
                color: filter === f ? 'white' : '#94a3b8',
                cursor: 'pointer',
                textTransform: 'capitalize',
                transition: 'all 0.2s'
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <TransactionList
        transactions={filteredTransactions}
        deleteTransaction={deleteTransaction}
        setEditTransaction={setEditTransaction}
      />
    </div>
  );
}

export default App;
