import React, { useState, useEffect } from 'react';
import './App.css';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Dashboard from './components/Dashboard';
import Summary from './components/Summary';

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem('expenses');
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  const [filter, setFilter] = useState('all');
  const [timeRange, setTimeRange] = useState('month');

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now(),
      date: new Date().toISOString(),
    };
    setExpenses([newExpense, ...expenses]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  const getFilteredExpenses = () => {
    let filtered = [...expenses];

    // Filter by category
    if (filter !== 'all') {
      filtered = filtered.filter(expense => expense.category === filter);
    }

    // Filter by time range
    const now = new Date();
    filtered = filtered.filter(expense => {
      const expenseDate = new Date(expense.date);
      const diffTime = Math.abs(now - expenseDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      switch (timeRange) {
        case 'week':
          return diffDays <= 7;
        case 'month':
          return diffDays <= 30;
        case 'year':
          return diffDays <= 365;
        default:
          return true;
      }
    });

    return filtered;
  };

  const filteredExpenses = getFilteredExpenses();

  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <h1>💰 Expense Tracker</h1>
          <p>Track your spending and achieve your financial goals</p>
        </header>

        <div className="main-content">
          <div className="left-section">
            <ExpenseForm onAddExpense={addExpense} />
            <Summary expenses={filteredExpenses} />
          </div>

          <div className="right-section">
            <Dashboard 
              expenses={filteredExpenses} 
              timeRange={timeRange}
              setTimeRange={setTimeRange}
            />
            <ExpenseList 
              expenses={filteredExpenses}
              onDeleteExpense={deleteExpense}
              filter={filter}
              setFilter={setFilter}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
