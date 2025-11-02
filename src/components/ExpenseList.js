import React from 'react';
import './ExpenseList.css';
import { CATEGORIES } from './ExpenseForm';

function ExpenseList({ expenses, onDeleteExpense, filter, setFilter }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return 'Today';
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
  };

  const getCategoryInfo = (categoryValue) => {
    return CATEGORIES.find(cat => cat.value === categoryValue) || CATEGORIES[CATEGORIES.length - 1];
  };

  return (
    <div className="expense-list-container">
      <div className="list-header">
        <h2>Recent Expenses</h2>
        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              className={filter === cat.value ? 'active' : ''}
              onClick={() => setFilter(cat.value)}
              style={{
                '--category-color': cat.color
              }}
            >
              {cat.label.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="expense-list">
        {expenses.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📊</div>
            <h3>No expenses yet</h3>
            <p>Start tracking your expenses by adding one above!</p>
          </div>
        ) : (
          expenses.map((expense, index) => {
            const categoryInfo = getCategoryInfo(expense.category);
            return (
              <div 
                key={expense.id} 
                className="expense-item"
                style={{ 
                  animationDelay: `${index * 0.05}s`,
                  '--category-color': categoryInfo.color
                }}
              >
                <div className="expense-icon" style={{ background: categoryInfo.color }}>
                  {categoryInfo.label.split(' ')[0]}
                </div>
                <div className="expense-details">
                  <div className="expense-description">{expense.description}</div>
                  <div className="expense-meta">
                    <span className="expense-category">{categoryInfo.label.split(' ').slice(1).join(' ')}</span>
                    <span className="expense-date">{formatDate(expense.date)}</span>
                  </div>
                </div>
                <div className="expense-amount">${expense.amount.toFixed(2)}</div>
                <button 
                  className="delete-btn"
                  onClick={() => onDeleteExpense(expense.id)}
                  aria-label="Delete expense"
                >
                  ×
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default ExpenseList;
