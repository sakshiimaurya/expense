import React from 'react';
import './Summary.css';

function Summary({ expenses }) {
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const averageExpense = expenses.length > 0 ? totalExpenses / expenses.length : 0;
  
  const getHighestCategory = () => {
    const categoryTotals = {};
    expenses.forEach(expense => {
      categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;
    });
    
    const highest = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
    return highest ? { category: highest[0], amount: highest[1] } : null;
  };

  const highestCategory = getHighestCategory();

  const getCategoryEmoji = (category) => {
    const emojiMap = {
      food: '🍔',
      transport: '🚗',
      shopping: '🛍️',
      entertainment: '🎬',
      bills: '💡',
      health: '⚕️',
      education: '📚',
      other: '📦'
    };
    return emojiMap[category] || '📦';
  };

  return (
    <div className="summary-container">
      <h2>Summary</h2>
      <div className="summary-cards">
        <div className="summary-card total">
          <div className="card-icon">💰</div>
          <div className="card-content">
            <div className="card-label">Total Spent</div>
            <div className="card-value">${totalExpenses.toFixed(2)}</div>
          </div>
        </div>

        <div className="summary-card count">
          <div className="card-icon">📊</div>
          <div className="card-content">
            <div className="card-label">Total Expenses</div>
            <div className="card-value">{expenses.length}</div>
          </div>
        </div>

        <div className="summary-card average">
          <div className="card-icon">📈</div>
          <div className="card-content">
            <div className="card-label">Average</div>
            <div className="card-value">${averageExpense.toFixed(2)}</div>
          </div>
        </div>

        {highestCategory && (
          <div className="summary-card highest">
            <div className="card-icon">{getCategoryEmoji(highestCategory.category)}</div>
            <div className="card-content">
              <div className="card-label">Top Category</div>
              <div className="card-value">${highestCategory.amount.toFixed(2)}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Summary;
