import React, { useState, useEffect } from 'react';
import { getAccountsData } from '../services/apiService';

const Accounts = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAccount, setSelectedAccount] = useState(null);

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const data = await getAccountsData();
        setAccounts(data);
        if (data.length > 0) {
          setSelectedAccount(data[0]);
        }
      } catch (error) {
        console.error('Error fetching accounts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAccounts();
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getAccountTypeColor = (type) => {
    const colors = {
      'Checking Account': 'blue',
      'Savings Account': 'green',
      'Credit Card': 'purple'
    };
    return colors[type] || 'blue';
  };

  const getAccountTypeIcon = (type) => {
    const icons = {
      'Checking Account': '🏦',
      'Savings Account': '💰',
      'Credit Card': '💳'
    };
    return icons[type] || '🏦';
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading accounts...</div>
      </div>
    );
  }

  return (
    <div className="accounts-page">
      <div className="page-header">
        <h1>Accounts</h1>
        <button className="add-account-button">
          <span className="add-icon">+</span>
          <span>Add Account</span>
        </button>
      </div>

      <div className="accounts-container">

        <div className="accounts-list">
          {accounts.map((account) => (
            <div
              key={account.id}
              className={`account-card ${selectedAccount?.id === account.id ? 'active' : ''}`}
              onClick={() => setSelectedAccount(account)}
            >
              <div className="account-card-header">
                <div className="account-type">
                  <span className="type-icon">{getAccountTypeIcon(account.type)}</span>
                  <span className="type-name">{account.type}</span>
                </div>
                <div className={`account-badge badge-${getAccountTypeColor(account.type)}`}>
                  {account.type.split(' ')[0]}
                </div>
              </div>
              <div className="account-card-content">
                <p className="account-number">Account: {account.accountNumber}</p>
                <p className="account-balance">
                  {formatCurrency(account.balance)}
                </p>
                <p className="account-info">
                  {account.transactions} transactions this month
                </p>
              </div>
              <div className="account-card-footer">
                <button className="card-action-button">View Details</button>
                <button className="card-action-button secondary">Transfer</button>
              </div>
            </div>
          ))}
        </div>

        {selectedAccount && (
          <div className="account-details">
            <div className="card details-card">
              <div className="card-header">
                <h2>Account Details</h2>
                <div className="account-actions">
                  <button className="action-button">📄</button>
                  <button className="action-button">🔄</button>
                  <button className="action-button">📱</button>
                </div>
              </div>

              <div className="details-content">
                <div className="detail-section">
                  <h3>Account Information</h3>
                  <div className="info-grid">
                    <div className="info-item">
                      <label>Account Type</label>
                      <span>{selectedAccount.type}</span>
                    </div>
                    <div className="info-item">
                      <label>Account Number</label>
                      <span>{selectedAccount.accountNumber}</span>
                    </div>
                    <div className="info-item">
                      <label>Current Balance</label>
                      <span className={`balance-${selectedAccount.balance < 0 ? 'negative' : 'positive'}`}>
                        {formatCurrency(selectedAccount.balance)}
                      </span>
                    </div>
                    <div className="info-item">
                      <label>Available Balance</label>
                      <span>{formatCurrency(Math.max(selectedAccount.balance, 0))}</span>
                    </div>
                    <div className="info-item">
                      <label>Currency</label>
                      <span>{selectedAccount.currency}</span>
                    </div>
                    <div className="info-item">
                      <label>Transactions This Month</label>
                      <span>{selectedAccount.transactions}</span>
                    </div>
                  </div>
                </div>

                <div className="detail-section">
                  <h3>Account Activity</h3>
                  <div className="activity-chart">
                    <div className="chart-placeholder">
                      <div className="chart-lines">
                        <div className="line-chart">
                          <div className="line-point" style={{ left: '0%', bottom: '40%' }}></div>
                          <div className="line-point" style={{ left: '20%', bottom: '60%' }}></div>
                          <div className="line-point" style={{ left: '40%', bottom: '50%' }}></div>
                          <div className="line-point" style={{ left: '60%', bottom: '70%' }}></div>
                          <div className="line-point" style={{ left: '80%', bottom: '65%' }}></div>
                          <div className="line-point" style={{ left: '100%', bottom: '80%' }}></div>
                        </div>
                      </div>
                      <div className="chart-labels">
                        <span>Jan</span>
                        <span>Feb</span>
                        <span>Mar</span>
                        <span>Apr</span>
                        <span>May</span>
                        <span>Jun</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="detail-section">
                  <h3>Quick Actions</h3>
                  <div className="quick-actions-grid">
                    <button className="quick-action-button">
                      <span className="action-icon">🔄</span>
                      <span>Transfer Funds</span>
                    </button>
                    <button className="quick-action-button">
                      <span className="action-icon">📄</span>
                      <span>View Statements</span>
                    </button>
                    <button className="quick-action-button">
                      <span className="action-icon">🏧</span>
                      <span>ATM Locator</span>
                    </button>
                    <button className="quick-action-button">
                      <span className="action-icon">🔒</span>
                      <span>Freeze Account</span>
                    </button>
                  </div>
                </div>

                <div className="detail-section">
                  <h3>Account Settings</h3>
                  <div className="settings-list">
                    <div className="setting-item">
                      <div className="setting-info">
                        <h4>Auto-Pay</h4>
                        <p>Automatically pay bills on due date</p>
                      </div>
                      <button className="toggle-button active">On</button>
                    </div>
                    <div className="setting-item">
                      <div className="setting-info">
                        <h4>Notifications</h4>
                        <p>Receive email notifications for transactions</p>
                      </div>
                      <button className="toggle-button active">On</button>
                    </div>
                    <div className="setting-item">
                      <div className="setting-info">
                        <h4>Paperless Statements</h4>
                        <p>Receive statements electronically</p>
                      </div>
                      <button className="toggle-button">Off</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Accounts;
