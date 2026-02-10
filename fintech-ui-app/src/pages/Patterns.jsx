import React from 'react';

const Patterns = () => {
  return (
    <div className="patterns-page">
      <div className="page-header">
        <h1>Patterns</h1>
        <p className="page-description">
          Identify and analyze fraud patterns using machine learning and behavioral analytics.
        </p>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h2>Active Patterns</h2>
          </div>
          <div className="card-content">
            <div className="patterns-list">
              <div className="pattern-item">
                <div className="pattern-details">
                  <span className="pattern-name">Velocity Spikes</span>
                  <span className="pattern-description">Rapid transaction volume increase</span>
                </div>
                <span className="pattern-status active">Active</span>
              </div>
              <div className="pattern-item">
                <div className="pattern-details">
                  <span className="pattern-name">Impossible Travel</span>
                  <span className="pattern-description">Transactions from impossible locations</span>
                </div>
                <span className="pattern-status active">Active</span>
              </div>
              <div className="pattern-item">
                <div className="pattern-details">
                  <span className="pattern-name">Merchant Concentration</span>
                  <span className="pattern-description">High transaction volume with single merchant</span>
                </div>
                <span className="pattern-status active">Active</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Pattern Detection</h2>
          </div>
          <div className="card-content">
            <div className="detection-metrics">
              <div className="metric">
                <div className="metric-value">92%</div>
                <div className="metric-label">Detection Rate</div>
              </div>
              <div className="metric">
                <div className="metric-value">0.8%</div>
                <div className="metric-label">False Positives</div>
              </div>
              <div className="metric">
                <div className="metric-value">1.2s</div>
                <div className="metric-label">Response Time</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .patterns-page {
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

        .patterns-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .pattern-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 8px;
          border-left: 3px solid var(--accent-cyan);
        }

        .pattern-details {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .pattern-name {
          font-size: 14px;
          color: var(--text-primary);
          font-weight: 500;
        }

        .pattern-description {
          font-size: 13px;
          color: var(--text-secondary);
        }

        .pattern-status {
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        }

        .pattern-status.active {
          background: rgba(0, 242, 254, 0.2);
          color: var(--accent-cyan);
          border: 1px solid rgba(0, 242, 254, 0.3);
        }

        .detection-metrics {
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

export default Patterns;
