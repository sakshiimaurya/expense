import React from 'react';
import './Dashboard.css';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { CATEGORIES } from './ExpenseForm';

function Dashboard({ expenses, timeRange, setTimeRange }) {
  const getCategoryData = () => {
    const categoryTotals = {};
    
    CATEGORIES.forEach(cat => {
      categoryTotals[cat.value] = {
        name: cat.label.split(' ').slice(1).join(' '),
        value: 0,
        color: cat.color,
        icon: cat.label.split(' ')[0]
      };
    });

    expenses.forEach(expense => {
      if (categoryTotals[expense.category]) {
        categoryTotals[expense.category].value += expense.amount;
      }
    });

    return Object.values(categoryTotals).filter(cat => cat.value > 0);
  };

  const getDailyData = () => {
    const dailyTotals = {};
    
    expenses.forEach(expense => {
      const date = new Date(expense.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      dailyTotals[date] = (dailyTotals[date] || 0) + expense.amount;
    });

    return Object.entries(dailyTotals)
      .map(([date, amount]) => ({ date, amount }))
      .slice(-7)
      .reverse();
  };

  const categoryData = getCategoryData();
  const dailyData = getDailyData();

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="label">{payload[0].name}</p>
          <p className="value">${payload[0].value.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Spending Overview</h2>
        <div className="time-range-buttons">
          <button 
            className={timeRange === 'week' ? 'active' : ''} 
            onClick={() => setTimeRange('week')}
          >
            Week
          </button>
          <button 
            className={timeRange === 'month' ? 'active' : ''} 
            onClick={() => setTimeRange('month')}
          >
            Month
          </button>
          <button 
            className={timeRange === 'year' ? 'active' : ''} 
            onClick={() => setTimeRange('year')}
          >
            Year
          </button>
          <button 
            className={timeRange === 'all' ? 'active' : ''} 
            onClick={() => setTimeRange('all')}
          >
            All Time
          </button>
        </div>
      </div>

      {expenses.length === 0 ? (
        <div className="empty-dashboard">
          <div className="empty-icon">📈</div>
          <p>Add expenses to see your spending visualization</p>
        </div>
      ) : (
        <div className="charts-container">
          <div className="chart-section">
            <h3>Spending by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {dailyData.length > 0 && (
            <div className="chart-section">
              <h3>Daily Spending Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: '0.85rem' }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '0.85rem' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="amount" fill="#6366f1" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
