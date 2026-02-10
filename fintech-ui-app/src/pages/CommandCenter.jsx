import React from 'react';

const CommandCenter = () => {
  return (
    <div className="command-center-page">
      <div className="page-header">
        <h1>Command Center</h1>
        <p className="page-description">
          Welcome to your fraud operations command center. Monitor real-time activity, track patterns, and manage cases efficiently.
        </p>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h2>Global Risk Overview</h2>
          </div>
          <div className="card-content">
            <div className="risk-metrics">
              <div className="metric">
                <div className="metric-value">142</div>
                <div className="metric-label">Active Risks</div>
              </div>
              <div className="metric">
                <div className="metric-value">87</div>
                <div className="metric-label">Risk Score</div>
              </div>
              <div className="metric">
                <div className="metric-value">4</div>
                <div className="metric-label">Active Patterns</div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Live Transaction Stream</h2>
          </div>
          <div className="card-content">
            <div className="transaction-stream">
              <div className="transaction-item">
                <div className="transaction-details">
                  <span className="transaction-time">2 mins ago</span>
                  <span className="transaction-description">Velocity Spike Detected</span>
                </div>
                <span className="transaction-status high-risk">High Risk</span>
              </div>
              <div className="transaction-item">
                <div className="transaction-details">
                  <span className="transaction-time">5 mins ago</span>
                  <span className="transaction-description">Impossible Travel Pattern</span>
                </div>
                <span className="transaction-status medium-risk">Medium Risk</span>
              </div>
              <div className="transaction-item">
                <div className="transaction-details">
                  <span className="transaction-time">8 mins ago</span>
                  <span className="transaction-description">Merchant Concentration</span>
                </div>
                <span className="transaction-status medium-risk">Medium Risk</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Recent Cases</h2>
          </div>
          <div className="card-content">
            <div className="cases-list">
              <div className="case-item">
                <div className="case-details">
                  <span className="case-id">CASE-2023-1456</span>
                  <span className="case-title">Multiple Account Takeovers</span>
                </div>
                <span className="case-status pending">Pending</span>
              </div>
              <div className="case-item">
                <div className="case-details">
                  <span className="case-id">CASE-2023-1457</span>
                  <span className="case-title">Suspicious Transaction Patterns</span>
                </div>
                <span className="case-status in-progress">In Progress</span>
              </div>
              <div className="case-item">
                <div className="case-details">
                  <span className="case-id">CASE-2023-1458</span>
                  <span className="case-title">Unauthorized Access Attempts</span>
                </div>
                <span className="case-status pending">Pending</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Command Center Page Styles */}
      <style jsx>{`
        .command-center-page {
          padding: 20px;
        }

        .page-header {
          margin-bottom: 30px;
        }

        .page-header h1 {
          font-size: 32px;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 12px;
        }

        .page-description {
          color: var(--text-secondary);
          font-size: 16px;
          line-height: 1.6;
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }

        .card {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          padding: 24px;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          transition: all 0.3s ease;
        }

        .card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(0, 242, 254, 0.1);
        }

        .card-header {
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--border-glass);
        }

        .card-header h2 {
          font-size: 20px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .card-content {
          color: var(--text-primary);
        }

        .risk-metrics {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .metric {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .metric-value {
          font-size: 28px;
          font-weight: 700;
          color: var(--accent-cyan);
        }

        .metric-label {
          font-size: 14px;
          color: var(--text-secondary);
        }

        .transaction-stream {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .transaction-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 8px;
          border-left: 3px solid var(--accent-cyan);
        }

        .transaction-details {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .transaction-time {
          font-size: 12px;
          color: var(--text-secondary);
        }

        .transaction-description {
          font-size: 14px;
          color: var(--text-primary);
          font-weight: 500;
        }

        .transaction-status {
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        }

        .transaction-status.high-risk {
          background: rgba(244, 67, 54, 0.2);
          color: var(--accent-red);
          border: 1px solid rgba(244, 67, 54, 0.3);
        }

        .transaction-status.medium-risk {
          background: rgba(255, 193, 7, 0.2);
          color: var(--accent-amber);
          border: 1px solid rgba(255, 193, 7, 0.3);
        }

        .cases-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .case-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 8px;
          border-left: 3px solid var(--accent-purple);
        }

        .case-details {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .case-id {
          font-size: 12px;
          color: var(--text-secondary);
          font-family: monospace;
        }

        .case-title {
          font-size: 14px;
          color: var(--text-primary);
          font-weight: 500;
        }

        .case-status {
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        }

        .case-status.pending {
          background: rgba(255, 193, 7, 0.2);
          color: var(--accent-amber);
          border: 1px solid rgba(255, 193, 7, 0.3);
        }

        .case-status.in-progress {
          background: rgba(0, 242, 254, 0.2);
          color: var(--accent-cyan);
          border: 1px solid rgba(0, 242, 254, 0.3);
        }
      `}</style>
    </div>
  );
};

export default CommandCenter;
