import React from 'react';

const AuditLog = () => {
  return (
    <div className="audit-log-page">
      <div className="page-header">
        <h1>Audit Log</h1>
        <p className="page-description">
          Track all system actions and user activities for compliance and investigation.
        </p>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h2>Recent Activity</h2>
          </div>
          <div className="card-content">
            <div className="audit-list">
              <div className="audit-item">
                <div className="audit-details">
                  <span className="audit-time">2 minutes ago</span>
                  <span className="audit-action">Case Assigned</span>
                  <span className="audit-description">CASE-2023-1456 assigned to John Doe</span>
                </div>
                <span className="audit-status success">Success</span>
              </div>
              <div className="audit-item">
                <div className="audit-details">
                  <span className="audit-time">5 minutes ago</span>
                  <span className="audit-action">Rule Updated</span>
                  <span className="audit-description">High Value Transactions rule modified by Jane Smith</span>
                </div>
                <span className="audit-status success">Success</span>
              </div>
              <div className="audit-item">
                <div className="audit-details">
                  <span className="audit-time">10 minutes ago</span>
                  <span className="audit-action">Transaction Blocked</span>
                  <span className="audit-description">Velocity detection triggered by transaction TX-87654</span>
                </div>
                <span className="audit-status warning">Warning</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>System Metrics</h2>
          </div>
          <div className="card-content">
            <div className="system-metrics">
              <div className="metric">
                <div className="metric-value">1,234</div>
                <div className="metric-label">Total Log Entries</div>
              </div>
              <div className="metric">
                <div className="metric-value">85</div>
                <div className="metric-label">Actions Today</div>
              </div>
              <div className="metric">
                <div className="metric-value">12</div>
                <div className="metric-label">Warnings</div>
              </div>
              <div className="metric">
                <div className="metric-value">3</div>
                <div className="metric-label">Errors</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Audit Log Page Styles */}
      <style jsx>{`
        .audit-log-page {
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

        .audit-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .audit-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 8px;
          border-left: 3px solid var(--accent-cyan);
        }

        .audit-details {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .audit-time {
          font-size: 12px;
          color: var(--text-secondary);
        }

        .audit-action {
          font-size: 14px;
          color: var(--text-primary);
          font-weight: 500;
        }

        .audit-description {
          font-size: 13px;
          color: var(--text-secondary);
        }

        .audit-status {
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        }

        .audit-status.success {
          background: rgba(0, 242, 254, 0.2);
          color: var(--accent-cyan);
          border: 1px solid rgba(0, 242, 254, 0.3);
        }

        .audit-status.warning {
          background: rgba(255, 193, 7, 0.2);
          color: var(--accent-amber);
          border: 1px solid rgba(255, 193, 7, 0.3);
        }

        .system-metrics {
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
      `}</style>
    </div>
  );
};

export default AuditLog;
