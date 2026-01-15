import React, { useState, useEffect } from 'react';

const TransactionForm = ({ addTransaction, updateTransaction, edit, cancelEdit }) => {
   const [title, setTitle] = useState('');
   const [amount, setAmount] = useState('');
   const [type, setType] = useState('expense');
   const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
   const [category, setCategory] = useState('');

   useEffect(() => {
      if (edit) {
         setTitle(edit.title);
         setAmount(Math.abs(edit.amount));
         setType(edit.amount < 0 ? 'expense' : 'income');
         setDate(edit.date);
         setCategory(edit.category || '');
      } else {
         setTitle('');
         setAmount('');
         setType('expense');
         setDate(new Date().toISOString().split('T')[0]);
         setCategory('');
      }
   }, [edit]);

   const onSubmit = e => {
      e.preventDefault();

      if (!title || !amount || !date) {
         alert('Please complete all required fields');
         return;
      }

      const transactionData = {
         id: edit ? edit.id : Math.floor(Math.random() * 100000000),
         title,
         amount: type === 'expense' ? -Math.abs(parseFloat(amount)) : Math.abs(parseFloat(amount)),
         type,
         date,
         category
      };

      if (edit) {
         updateTransaction(transactionData);
      } else {
         addTransaction(transactionData);
      }

      if (!edit) {
         setTitle('');
         setAmount('');
         setCategory('');
      }
   };

   return (
      <div className="glass-card form-container">
         <h3>{edit ? 'Edit Transaction' : 'Add New Transaction'}</h3>
         <form onSubmit={onSubmit} className="transaction-form">
            <div className="form-group">
               <label htmlFor="title">Title</label>
               <input
                  type="text"
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Salary, Rent"
               />
            </div>

            <div className="form-group">
               <label htmlFor="amount">Amount</label>
               <input
                  type="number"
                  id="amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
               />
            </div>

            <div className="form-group">
               <label htmlFor="type">Type</label>
               <select id="type" value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
               </select>
            </div>

            <div className="form-group">
               <label htmlFor="date">Date</label>
               <input
                  type="date"
                  id="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
               />
            </div>

            <div className="form-group full-width">
               <label htmlFor="category">Category (Optional)</label>
               <input
                  type="text"
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="e.g. Food, Travel"
               />
            </div>

            <div style={{ gridColumn: 'span 2', display: 'flex', gap: '1rem' }}>
               {edit && (
                  <button
                     type="button"
                     onClick={cancelEdit}
                     style={{
                        flex: 1,
                        background: 'transparent',
                        border: '1px solid #94a3b8',
                        color: '#94a3b8',
                        padding: '0.75rem',
                        borderRadius: '0.5rem',
                        cursor: 'pointer',
                        fontWeight: 600
                     }}
                  >
                     Cancel
                  </button>
               )}
               <button
                  type="submit"
                  className="add-btn"
                  style={{ marginTop: 0, flex: 1 }}
               >
                  {edit ? 'Update Transaction' : 'Add Transaction'}
               </button>
            </div>
         </form>
      </div>
   );
};

export default TransactionForm;
