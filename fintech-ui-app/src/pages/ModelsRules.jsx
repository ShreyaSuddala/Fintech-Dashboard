import React from 'react';

const ModelsRules = () => {
  return (
    <div className="models-rules-page">
      <div className="page-header">
        <h1>Models & Rules</h1>
        <p className="page-description">
          Manage machine learning models and fraud detection rules.
        </p>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h2>Active Models</h2>
          </div>
          <div className="card-content">
            <div className="models-list">
              <div className="model-item">
                <div className="model-details">
                  <span className="model-name">Velocity Detection</span>
                  <span className="model-description">Detects rapid transaction volume increases</span>
                </div>
                <div className="model-meta">
                  <span className="model-status active">Active</span>
                  <span className="model-accuracy">92.3%</span>
                </div>
              </div>
              <div className="model-item">
                <div className="model-details">
                  <span className="model-name">Location Analysis</span>
                  <span className="model-description">Identifies impossible travel patterns</span>
                </div>
                <div className="model-meta">
                  <span className="model-status active">Active</span>
                  <span className="model-accuracy">88.7%</span>
                </div>
              </div>
              <div className="model-item">
                <div className="model-details">
                  <span className="model-name">Behavioral Profiling</span>
                  <span className="model-description">Builds user behavior profiles</span>
                </div>
                <div className="model-meta">
                  <span className="model-status testing">Testing</span>
                  <span className="model-accuracy">85.1%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Rule Engine</h2>
          </div>
          <div className="card-content">
            <div className="rule-engine">
              <div className="rule-item">
                <div className="rule-details">
                  <span className="rule-name">High Value Transactions</span>
                  <span className="rule-description">Block transactions over $10,000</span>
                </div>
                <div className="rule-meta">
                  <span className="rule-status active">Active</span>
                  <span className="rule-hits">1,234 hits</span>
                </div>
              </div>
              <div className="rule-item">
                <div className="rule-details">
                  <span className="rule-name">Multiple IP Addresses</span>
                  <span className="rule-description">Flag users with multiple IP addresses</span>
                </div>
                <div className="rule-meta">
                  <span className="rule-status active">Active</span>
                  <span className="rule-hits">856 hits</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Models & Rules Page Styles */}
      <style jsx>{`
        .models-rules-page {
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

        .models-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .model-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 8px;
          border-left: 3px solid var(--accent-cyan);
        }

        .model-details {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .model-name {
          font-size: 14px;
          color: var(--text-primary);
          font-weight: 500;
        }

        .model-description {
          font-size: 13px;
          color: var(--text-secondary);
        }

        .model-meta {
          display: flex;
          flex-direction: column;
          gap: 4px;
          align-items: flex-end;
        }

        .model-status {
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        }

        .model-status.active {
          background: rgba(0, 242, 254, 0.2);
          color: var(--accent-cyan);
          border: 1px solid rgba(0, 242, 254, 0.3);
        }

        .model-status.testing {
          background: rgba(255, 193, 7, 0.2);
          color: var(--accent-amber);
          border: 1px solid rgba(255, 193, 7, 0.3);
        }

        .model-accuracy {
          font-size: 12px;
          color: var(--text-secondary);
          font-weight: 600;
        }

        .rule-engine {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .rule-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 8px;
          border-left: 3px solid var(--accent-purple);
        }

        .rule-details {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .rule-name {
          font-size: 14px;
          color: var(--text-primary);
          font-weight: 500;
        }

        .rule-description {
          font-size: 13px;
          color: var(--text-secondary);
        }

        .rule-meta {
          display: flex;
          flex-direction: column;
          gap: 4px;
          align-items: flex-end;
        }

        .rule-status {
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        }

        .rule-status.active {
          background: rgba(0, 242, 254, 0.2);
          color: var(--accent-cyan);
          border: 1px solid rgba(0, 242, 254, 0.3);
        }

        .rule-hits {
          font-size: 12px;
          color: var(--text-secondary);
          font-weight: 600;
        }
      `}</style>
    </div>
  );
};

export default ModelsRules;
