import React from 'react';

const Summary = ({ transactions }) => {
  const amounts = transactions.map(transaction => transaction.amount);

  const income = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => acc + item, 0);

  const expense = (
    amounts
    .filter(item => item < 0)
    .reduce((acc, item) => acc + item, 0) * -1
  );

  const total = income - expense;

  const formatCurrency = (amount) => {
    return `₹${amount.toFixed(2)}`;
  };

  return (
    <div className="summary-container">
      <div className="glass-card summary-item">
        <span className="summary-label">Income</span>
        <span className="summary-value income">{formatCurrency(income)}</span>
      </div>
      <div className="glass-card summary-item">
        <span className="summary-label">Expense</span>
        <span className="summary-value expense">{formatCurrency(expense)}</span>
      </div>
      <div className="glass-card summary-item">
        <span className="summary-label">Balance</span>
        <span className="summary-value balance">{formatCurrency(total)}</span>
      </div>
    </div>
  );
};

export default Summary;
