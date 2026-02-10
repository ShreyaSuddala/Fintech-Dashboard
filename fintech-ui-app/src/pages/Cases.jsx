import React from 'react';

const Cases = () => {
  return (
    <div className="cases-page">
      <div className="page-header">
        <h1>Cases</h1>
        <p className="page-description">
          Manage and investigate fraud cases with detailed case management tools.
        </p>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h2>Active Cases</h2>
          </div>
          <div className="card-content">
            <div className="cases-list">
              <div className="case-item">
                <div className="case-details">
                  <span className="case-id">CASE-2023-1456</span>
                  <span className="case-title">Multiple Account Takeovers</span>
                  <span className="case-description">Suspicious login patterns detected across 12 accounts</span>
                </div>
                <div className="case-meta">
                  <span className="case-severity high">High</span>
                  <span className="case-status pending">Pending</span>
                </div>
              </div>
              <div className="case-item">
                <div className="case-details">
                  <span className="case-id">CASE-2023-1457</span>
                  <span className="case-title">Suspicious Transaction Patterns</span>
                  <span className="case-description">Unusual transaction volume from single IP address</span>
                </div>
                <div className="case-meta">
                  <span className="case-severity medium">Medium</span>
                  <span className="case-status in-progress">In Progress</span>
                </div>
              </div>
              <div className="case-item">
                <div className="case-details">
                  <span className="case-id">CASE-2023-1458</span>
                  <span className="case-title">Unauthorized Access Attempts</span>
                  <span className="case-description">Multiple failed login attempts from foreign IP addresses</span>
                </div>
                <div className="case-meta">
                  <span className="case-severity high">High</span>
                  <span className="case-status pending">Pending</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Case Statistics</h2>
          </div>
          <div className="card-content">
            <div className="case-stats">
              <div className="stat">
                <div className="stat-value">23</div>
                <div className="stat-label">Active Cases</div>
              </div>
              <div className="stat">
                <div className="stat-value">14</div>
                <div className="stat-label">Pending Review</div>
              </div>
              <div className="stat">
                <div className="stat-value">9</div>
                <div className="stat-label">In Progress</div>
              </div>
              <div className="stat">
                <div className="stat-value">3</div>
                <div className="stat-label">Resolved Today</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cases Page Styles */}
      <style jsx>{`
        .cases-page {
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

        .case-description {
          font-size: 13px;
          color: var(--text-secondary);
        }

        .case-meta {
          display: flex;
          flex-direction: column;
          gap: 4px;
          align-items: flex-end;
        }

        .case-severity {
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        }

        .case-severity.high {
          background: rgba(244, 67, 54, 0.2);
          color: var(--accent-red);
          border: 1px solid rgba(244, 67, 54, 0.3);
        }

        .case-severity.medium {
          background: rgba(255, 193, 7, 0.2);
          color: var(--accent-amber);
          border: 1px solid rgba(255, 193, 7, 0.3);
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

        .case-stats {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .stat {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .stat-value {
          font-size: 28px;
          font-weight: 700;
          color: var(--accent-cyan);
        }

        .stat-label {
          font-size: 14px;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
};

export default Cases;
