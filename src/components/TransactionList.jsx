import React from 'react';

const TransactionList = ({ transactions, deleteTransaction, setEditTransaction }) => {
   return (
      <div className="glass-card list-container">
         <h3>History</h3>
         {transactions.length === 0 ? (
            <p className="no-transactions">No transactions added yet.</p>
         ) : (
            <ul className="transaction-list">
               {transactions.map(transaction => (
                  <li key={transaction.id} className={`transaction-item ${transaction.amount < 0 ? 'expense' : 'income'}`}>
                     <div className="trans-info">
                        <span className="trans-title">{transaction.title}</span>
                        <div className="trans-meta">
                           <span>{transaction.date}</span>
                           {transaction.category && <span>• {transaction.category}</span>}
                        </div>
                     </div>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span className="trans-amount">
                           {transaction.amount < 0 ? '-' : '+'}₹{Math.abs(transaction.amount).toFixed(2)}
                        </span>
                        <div style={{ display: 'flex' }}>
                           <button
                              onClick={() => setEditTransaction(transaction)}
                              style={{
                                 background: 'transparent',
                                 border: 'none',
                                 color: '#6366f1',
                                 cursor: 'pointer',
                                 fontSize: '1rem',
                                 padding: '0.2rem',
                                 marginRight: '0.5rem'
                              }}
                              title="Edit"
                           >
                              ✎
                           </button>
                           <button
                              onClick={() => deleteTransaction(transaction.id)}
                              style={{
                                 background: 'transparent',
                                 border: 'none',
                                 color: '#ef4444',
                                 cursor: 'pointer',
                                 fontSize: '1.2rem',
                                 padding: '0.2rem'
                              }}
                              title="Delete"
                           >
                              ×
                           </button>
                        </div>
                     </div>
                  </li>
               ))}
            </ul>
         )}
      </div>
   );
};

export default TransactionList;
