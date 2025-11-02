import React, { useState } from 'react';
import './ExpenseForm.css';

const CATEGORIES = [
  { value: 'food', label: '🍔 Food & Dining', color: '#ef4444' },
  { value: 'transport', label: '🚗 Transportation', color: '#f59e0b' },
  { value: 'shopping', label: '🛍️ Shopping', color: '#ec4899' },
  { value: 'entertainment', label: '🎬 Entertainment', color: '#8b5cf6' },
  { value: 'bills', label: '💡 Bills & Utilities', color: '#3b82f6' },
  { value: 'health', label: '⚕️ Healthcare', color: '#10b981' },
  { value: 'education', label: '📚 Education', color: '#06b6d4' },
  { value: 'other', label: '📦 Other', color: '#6b7280' },
];

function ExpenseForm({ onAddExpense }) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('food');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!amount || !description) {
      return;
    }

    setIsSubmitting(true);

    const expense = {
      amount: parseFloat(amount),
      description: description.trim(),
      category,
    };

    onAddExpense(expense);

    // Reset form
    setAmount('');
    setDescription('');
    setCategory('food');
    
    setTimeout(() => {
      setIsSubmitting(false);
    }, 300);
  };

  return (
    <div className="expense-form-container">
      <h2>Add New Expense</h2>
      <form onSubmit={handleSubmit} className="expense-form">
        <div className="form-group">
          <label htmlFor="amount">Amount ($)</label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            step="0.01"
            min="0"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <input
            type="text"
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What did you spend on?"
            maxLength="50"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <button 
          type="submit" 
          className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
          disabled={isSubmitting}
        >
          {isSubmitting ? '✓ Added!' : '+ Add Expense'}
        </button>
      </form>
    </div>
  );
}

export default ExpenseForm;
export { CATEGORIES };
