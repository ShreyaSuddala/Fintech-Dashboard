import React, { useState, useEffect } from 'react';
import { getTransactionsData } from '../services/apiService';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await getTransactionsData();
        setTransactions(data);
      } catch (error) {
        console.error('Error fetching transactions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  const filteredTransactions = transactions.filter(transaction => {
    const matchesFilter = filter === 'all' || transaction.category.toLowerCase() === filter.toLowerCase();
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          transaction.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  };

  const getCategoryIcon = (category) => {
    const icons = {
      Food: '🍔',
      Income: '💵',
      Utilities: '⚡',
      Shopping: '🛍️',
      Transportation: '🚗'
    };
    return icons[category] || '📦';
  };

  const getStatusColor = (status) => {
    return status === 'Completed' ? 'green' : 'orange';
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading transactions...</div>
      </div>
    );
  }

  return (
    <div className="transactions-page">
      <div className="page-header">
        <h1>Transactions</h1>
        <div className="filter-controls">
          <select 
            className="filter-select" 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Transactions</option>
            <option value="food">Food</option>
            <option value="income">Income</option>
            <option value="utilities">Utilities</option>
            <option value="shopping">Shopping</option>
            <option value="transportation">Transportation</option>
          </select>
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="search-button">🔍</button>
          </div>
        </div>
      </div>

      <div className="transactions-grid">
        {/* Transactions List */}
        <div className="card transactions-list">
          <div className="card-header">
            <h2>Recent Transactions</h2>
            <div className="date-filter">
              <button className="filter-button active">Last 30 Days</button>
              <button className="filter-button">Last 90 Days</button>
              <button className="filter-button">Year</button>
            </div>
          </div>

          <div className="transactions-table">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Account</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.id} className="transaction-row">
                    <td className="transaction-date">{formatDate(transaction.date)}</td>
                    <td className="transaction-description">
                      <div className="description-container">
                        <span className="category-icon">{getCategoryIcon(transaction.category)}</span>
                        <span>{transaction.description}</span>
                      </div>
                    </td>
                    <td className="transaction-category">
                      <span className="category-badge">{transaction.category}</span>
                    </td>
                    <td className="transaction-account">{transaction.account}</td>
                    <td className={`transaction-amount ${transaction.amount < 0 ? 'negative' : 'positive'}`}>
                      {transaction.amount < 0 ? '-' : '+'}${Math.abs(transaction.amount).toFixed(2)}
                    </td>
                    <td className="transaction-status">
                      <span className={`status-badge status-${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </span>
                    </td>
                    <td className="transaction-actions">
                      <button className="action-button">📄</button>
                      <button className="action-button">🔄</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <button className="page-button">Previous</button>
            <button className="page-button active">1</button>
            <button className="page-button">2</button>
            <button className="page-button">3</button>
            <button className="page-button">Next</button>
          </div>
        </div>

        {/* Spending Analysis */}
        <div className="card spending-analysis">
          <div className="card-header">
            <h2>Spending Analysis</h2>
            <div className="chart-controls">
              <button className="chart-button active">Monthly</button>
              <button className="chart-button">Weekly</button>
              <button className="chart-button">Daily</button>
            </div>
          </div>
          <div className="chart-container">
            <div className="chart-placeholder">
              <div className="chart-bars">
                <div className="chart-bar" style={{ height: '60%' }}>
                  <div className="bar-value">$125</div>
                </div>
                <div className="chart-bar" style={{ height: '80%' }}>
                  <div className="bar-value">$180</div>
                </div>
                <div className="chart-bar" style={{ height: '45%' }}>
                  <div className="bar-value">$95</div>
                </div>
                <div className="chart-bar" style={{ height: '70%' }}>
                  <div className="bar-value">$155</div>
                </div>
                <div className="chart-bar" style={{ height: '90%' }}>
                  <div className="bar-value">$200</div>
                </div>
                <div className="chart-bar" style={{ height: '55%' }}>
                  <div className="bar-value">$115</div>
                </div>
                <div className="chart-bar" style={{ height: '75%' }}>
                  <div className="bar-value">$165</div>
                </div>
              </div>
              <div className="chart-labels">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>
          </div>
          <div className="category-breakdown">
            <h3>Category Breakdown</h3>
            <div className="category-items">
              <div className="category-item">
                <span className="category-color" style={{ backgroundColor: 'var(--accent-cyan)' }}></span>
                <span className="category-name">Food</span>
                <span className="category-percentage">35%</span>
              </div>
              <div className="category-item">
                <span className="category-color" style={{ backgroundColor: 'var(--accent-green, var(--accent-cyan))' }}></span>
                <span className="category-name">Transportation</span>
                <span className="category-percentage">25%</span>
              </div>
              <div className="category-item">
                <span className="category-color" style={{ backgroundColor: 'var(--accent-amber)' }}></span>
                <span className="category-name">Shopping</span>
                <span className="category-percentage">20%</span>
              </div>
              <div className="category-item">
                <span className="category-color" style={{ backgroundColor: 'var(--accent-red)' }}></span>
                <span className="category-name">Utilities</span>
                <span className="category-percentage">15%</span>
              </div>
              <div className="category-item">
                <span className="category-color" style={{ backgroundColor: 'var(--accent-purple)' }}></span>
                <span className="category-name">Entertainment</span>
                <span className="category-percentage">5%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transactions;
