import React, { useState, useEffect } from 'react';
import StatCard from '../components/StatCard';

const CommandCenter = () => {
  const [alerts, setAlerts] = useState([]);
  const [priorityQueue, setPriorityQueue] = useState([]);

  useEffect(() => {
    // Mock data for alerts
    const mockAlerts = [
      {
        id: 1,
        severity: 'critical',
        message: 'Velocity Spike Detected',
        timestamp: '2 mins ago',
        amount: '$18,450',
        location: 'New York, NY'
      },
      {
        id: 2,
        severity: 'high',
        message: 'Impossible Travel Pattern',
        timestamp: '5 mins ago',
        amount: '$32,750',
        location: 'London, UK'
      },
      {
        id: 3,
        severity: 'medium',
        message: 'Merchant Concentration',
        timestamp: '8 mins ago',
        amount: '$9,800',
        location: 'Chicago, IL'
      },
      {
        id: 4,
        severity: 'critical',
        message: 'Mule Activity Detected',
        timestamp: '12 mins ago',
        amount: '$45,200',
        location: 'Miami, FL'
      },
      {
        id: 5,
        severity: 'high',
        message: 'Cross-Border Fraud',
        timestamp: '15 mins ago',
        amount: '$25,600',
        location: 'Toronto, CA'
      }
    ];

    // Mock data for priority queue
    const mockPriorityQueue = [
      {
        id: 1,
        caseId: 'FRAUD-2024-00142',
        customer: 'Jane Smith',
        riskScore: 92,
        status: 'Active',
        amount: '$18,450',
        pattern: 'Velocity Spikes'
      },
      {
        id: 2,
        caseId: 'FRAUD-2024-00141',
        customer: 'Mike Johnson',
        riskScore: 85,
        status: 'Pending',
        amount: '$32,750',
        pattern: 'Impossible Travel'
      },
      {
        id: 3,
        caseId: 'FRAUD-2024-00140',
        customer: 'Sarah Williams',
        riskScore: 76,
        status: 'In Investigation',
        amount: '$9,800',
        pattern: 'Merchant Concentration'
      },
      {
        id: 4,
        caseId: 'FRAUD-2024-00139',
        customer: 'David Brown',
        riskScore: 68,
        status: 'Pending',
        amount: '$45,200',
        pattern: 'Mule Activity'
      }
    ];

    setAlerts(mockAlerts);
    setPriorityQueue(mockPriorityQueue);
  }, []);

  const severityColors = {
    critical: 'bg-red-500',
    high: 'bg-orange-500',
    medium: 'bg-yellow-500',
    low: 'bg-blue-500'
  };

  const severityLabels = {
    critical: 'Critical',
    high: 'High',
    medium: 'Medium',
    low: 'Low'
  };

  return (
    <div className="command-center-page">
      {/* Status Bar */}
      <div className="status-bar">
        <div className="status-indicator">
          <div className="status-dot"></div>
          <span>System Online</span>
        </div>
        <div className="system-metrics">
          <span>Uptime: 99.9%</span>
          <span>Load: 12%</span>
          <span>Latency: 45ms</span>
        </div>
      </div>

      <div className="page-header">
        <h1>Command Center</h1>
        <p className="page-description">
          Real-time fraud monitoring and operational control center. Monitor alerts, manage cases, and deploy countermeasures.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="stats-grid">
        <StatCard
          title="Critical Alerts"
          value="12"
          icon="🚨"
          color="red"
          trend="up"
          trendValue="15%"
        />
        <StatCard
          title="High Risk Cases"
          value="28"
          icon="⚠️"
          color="yellow"
          trend="up"
          trendValue="8%"
        />
        <StatCard
          title="Fraud Amount"
          value="$1.2M"
          icon="💰"
          color="purple"
          trend="up"
          trendValue="22%"
        />
        <StatCard
          title="Resolution Rate"
          value="87%"
          icon="✅"
          color="green"
          trend="down"
          trendValue="3%"
        />
      </div>

      <div className="main-operations-grid">
        {/* Left Column - Live Alert Feed & System Status */}
        <div className="left-operations-column">
          {/* Live Alert Feed */}
          <div className="card alert-feed-card">
            <div className="card-header">
              <h2>Live Alert Feed</h2>
              <span className="alert-count">{alerts.length}</span>
            </div>
            <div className="card-content">
              <div className="alert-list">
                {alerts.map((alert) => (
                  <div key={alert.id} className={`alert-item ${alert.severity}`} animate-in="slide-in-from-top-4 fade-in">
                    <div className="alert-header">
                      <span className={`severity-badge ${alert.severity}`}>
                        {severityLabels[alert.severity]}
                      </span>
                      <span className="alert-timestamp">{alert.timestamp}</span>
                    </div>
                    <div className="alert-message">{alert.message}</div>
                    <div className="alert-details">
                      <span className="alert-location">{alert.location}</span>
                      <span className="alert-amount">{alert.amount}</span>
                    </div>
                    <div className="alert-actions">
                      <button className="action-button view-button">View</button>
                      <button className="action-button resolve-button">Resolve</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* System Status */}
          <div className="card system-status-card">
            <div className="card-header">
              <h2>System Status</h2>
            </div>
            <div className="card-content">
              <div className="system-components">
                <div className="component-status">
                  <div className="component-name">Fraud Detection Engine</div>
                  <div className="component-status-indicator active">Operational</div>
                </div>
                <div className="component-status">
                  <div className="component-name">Transaction Monitor</div>
                  <div className="component-status-indicator active">Operational</div>
                </div>
                <div className="component-status">
                  <div className="component-name">Pattern Recognition</div>
                  <div className="component-status-indicator active">Operational</div>
                </div>
                <div className="component-status">
                  <div className="component-name">Alerting System</div>
                  <div className="component-status-indicator active">Operational</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Center - Operational Control Panel */}
        <div className="center-control-panel">
          {/* Control Grid */}
          <div className="card control-panel-card">
            <div className="card-header">
              <h2>Operational Controls</h2>
            </div>
            <div className="card-content">
              <div className="control-grid">
                <div className="control-item">
                  <div className="control-icon">🛡️</div>
                  <div className="control-label">Auto-Block</div>
                  <div className="control-switch">
                    <label className="switch">
                      <input type="checkbox" checked={true} />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
                <div className="control-item">
                  <div className="control-icon">🔔</div>
                  <div className="control-label">Alert Notifications</div>
                  <div className="control-switch">
                    <label className="switch">
                      <input type="checkbox" checked={true} />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
                <div className="control-item">
                  <div className="control-icon">📊</div>
                  <div className="control-label">Real-time Analytics</div>
                  <div className="control-switch">
                    <label className="switch">
                      <input type="checkbox" checked={true} />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
                <div className="control-item">
                  <div className="control-icon">📈</div>
                  <div className="control-label">Pattern Detection</div>
                  <div className="control-switch">
                    <label className="switch">
                      <input type="checkbox" checked={true} />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="quick-actions">
                <button className="quick-action-button primary">Deploy Countermeasure</button>
                <button className="quick-action-button secondary">Generate Report</button>
                <button className="quick-action-button secondary">Export Data</button>
              </div>
            </div>
          </div>

          {/* Priority Queue */}
          <div className="card priority-queue-card">
            <div className="card-header">
              <h2>Priority Queue</h2>
            </div>
            <div className="card-content">
              <div className="priority-table">
                <div className="table-header">
                  <div className="table-cell">Case ID</div>
                  <div className="table-cell">Customer</div>
                  <div className="table-cell">Risk Score</div>
                  <div className="table-cell">Amount</div>
                  <div className="table-cell">Pattern</div>
                </div>
                <div className="table-body">
                  {priorityQueue.map((item) => (
                    <div key={item.id} className="table-row">
                      <div className="table-cell monospace">{item.caseId}</div>
                      <div className="table-cell">{item.customer}</div>
                      <div className="table-cell">
                        <div className="risk-score-bar">
                          <div 
                            className="risk-score-fill" 
                            style={{ width: `${item.riskScore}%` }}
                          ></div>
                          <span className="risk-score-text">{item.riskScore}</span>
                        </div>
                      </div>
                      <div className="table-cell monospace">{item.amount}</div>
                      <div className="table-cell">{item.pattern}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Performance Metrics & Activity Log */}
        <div className="right-metrics-column">
          {/* Performance Metrics */}
          <div className="card performance-metrics-card">
            <div className="card-header">
              <h2>Performance Metrics</h2>
            </div>
            <div className="card-content">
              <div className="metric-item">
                <div className="metric-label">Detection Rate</div>
                <div className="metric-value">98.2%</div>
                <div className="metric-trend positive">+1.2%</div>
              </div>
              <div className="metric-item">
                <div className="metric-label">False Positives</div>
                <div className="metric-value">1.8%</div>
                <div className="metric-trend negative">-0.5%</div>
              </div>
              <div className="metric-item">
                <div className="metric-label">Avg Response Time</div>
                <div className="metric-value">14.5s</div>
                <div className="metric-trend positive">+0.3s</div>
              </div>
              <div className="metric-item">
                <div className="metric-label">Cases Resolved</div>
                <div className="metric-value">156</div>
                <div className="metric-trend positive">+12</div>
              </div>
            </div>
          </div>

          {/* Recent Activity Log */}
          <div className="card activity-log-card">
            <div className="card-header">
              <h2>Recent Activity</h2>
            </div>
            <div className="card-content">
              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-icon">✅</div>
                  <div className="activity-content">
                    <div className="activity-action">Case FRAUD-2024-00142 resolved</div>
                    <div className="activity-time">2 mins ago</div>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-icon">⚠️</div>
                  <div className="activity-content">
                    <div className="activity-action">New high risk case detected</div>
                    <div className="activity-time">5 mins ago</div>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-icon">🔄</div>
                  <div className="activity-content">
                    <div className="activity-action">System maintenance completed</div>
                    <div className="activity-time">10 mins ago</div>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-icon">📊</div>
                  <div className="activity-content">
                    <div className="activity-action">Daily report generated</div>
                    <div className="activity-time">15 mins ago</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .command-center-page {
          padding: 20px;
          min-height: 100vh;
          background: linear-gradient(135deg, #0A0E17 0%, #1A1F2E 100%);
          position: relative;
        }

        /* Status Bar */
        .status-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 20px;
          background: rgba(10, 14, 23, 0.8);
          border: 1px solid var(--border-glass);
          border-radius: 8px;
          margin-bottom: 20px;
          backdrop-filter: blur(10px);
        }

        .status-indicator {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-primary);
        }

        .status-dot {
          width: 8px;
          height: 8px;
          background: var(--accent-green);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        .system-metrics {
          display: flex;
          gap: 24px;
          color: var(--text-secondary);
          font-size: 14px;
        }

        .page-header {
          margin-bottom: 30px;
        }

        .page-header h1 {
          font-size: 36px;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 12px;
          text-shadow: 0 0 20px rgba(0, 242, 254, 0.2);
        }

        .page-description {
          color: var(--text-secondary);
          font-size: 16px;
          line-height: 1.6;
        }

        .main-operations-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 0.8fr;
          gap: 20px;
          margin-bottom: 30px;
        }

        .card {
          background: rgba(26, 31, 46, 0.8);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          padding: 24px;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          transition: all 0.3s ease;
          height: fit-content;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }

        .card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0, 242, 254, 0.15);
          border-color: rgba(0, 242, 254, 0.3);
        }

        .card-header {
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--border-glass);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .card-header h2 {
          font-size: 18px;
          font-weight: 600;
          color: var(--text-primary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .alert-count {
          background: var(--accent-red);
          color: white;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 700;
          animation: pulse 2s infinite;
        }

        .card-content {
          color: var(--text-primary);
        }

        /* Alert Feed */
        .alert-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
          max-height: 500px;
          overflow-y: auto;
        }

        .alert-item {
          background: rgba(255, 255, 255, 0.02);
          border-radius: 8px;
          padding: 16px;
          border-left: 4px solid transparent;
          transition: all 0.3s ease;
          animation: slideIn 0.5s ease;
          position: relative;
          overflow: hidden;
        }

        .alert-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, currentColor, transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .alert-item:hover::before {
          opacity: 0.5;
        }

        @keyframes slideIn {
          from {
            transform: translateX(-10px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .alert-item.critical {
          border-left-color: var(--accent-red);
          background: rgba(244, 67, 54, 0.08);
          box-shadow: 0 0 10px rgba(244, 67, 54, 0.2);
        }

        .alert-item.high {
          border-left-color: var(--accent-amber);
          background: rgba(255, 193, 7, 0.08);
        }

        .alert-item.medium {
          border-left-color: var(--accent-yellow);
          background: rgba(255, 205, 86, 0.08);
        }

        .alert-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .severity-badge {
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
        }

        .severity-badge.critical {
          background: rgba(244, 67, 54, 0.2);
          color: var(--accent-red);
          border: 1px solid rgba(244, 67, 54, 0.3);
        }

        .severity-badge.high {
          background: rgba(255, 152, 0, 0.2);
          color: var(--accent-amber);
          border: 1px solid rgba(255, 152, 0, 0.3);
        }

        .severity-badge.medium {
          background: rgba(255, 205, 86, 0.2);
          color: var(--accent-yellow);
          border: 1px solid rgba(255, 205, 86, 0.3);
        }

        .alert-timestamp {
          font-size: 12px;
          color: var(--text-secondary);
        }

        .alert-message {
          font-size: 14px;
          color: var(--text-primary);
          font-weight: 500;
          margin-bottom: 8px;
        }

        .alert-details {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          font-size: 13px;
        }

        .alert-location {
          color: var(--text-secondary);
        }

        .alert-amount {
          font-family: monospace;
          font-weight: 700;
          color: var(--accent-cyan);
        }

        .alert-actions {
          display: flex;
          gap: 8px;
        }

        .action-button {
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .view-button {
          background: rgba(0, 242, 254, 0.2);
          color: var(--accent-cyan);
        }

        .view-button:hover {
          background: rgba(0, 242, 254, 0.3);
        }

        .resolve-button {
          background: rgba(16, 185, 129, 0.2);
          color: var(--accent-green);
        }

        .resolve-button:hover {
          background: rgba(16, 185, 129, 0.3);
        }

        /* System Status */
        .system-components {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .component-status {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 6px;
          transition: all 0.2s ease;
        }

        .component-status:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        .component-name {
          color: var(--text-primary);
          font-size: 14px;
          font-weight: 500;
        }

        .component-status-indicator {
          padding: 4px 12px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
        }

        .component-status-indicator.active {
          background: rgba(16, 185, 129, 0.2);
          color: var(--accent-green);
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        /* Control Panel */
        .control-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 24px;
        }

        .control-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          padding: 16px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 8px;
          transition: all 0.2s ease;
        }

        .control-item:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        .control-icon {
          font-size: 32px;
        }

        .control-label {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
          text-align: center;
        }

        .control-switch {
          margin-top: 8px;
        }

        .switch {
          position: relative;
          display: inline-block;
          width: 48px;
          height: 24px;
        }

        .switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: var(--border-glass);
          transition: 0.4s;
          border-radius: 24px;
        }

        .slider:before {
          position: absolute;
          content: "";
          height: 18px;
          width: 18px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          transition: 0.4s;
          border-radius: 50%;
        }

        input:checked + .slider {
          background-color: var(--accent-cyan);
        }

        input:checked + .slider:before {
          transform: translateX(24px);
        }

        /* Quick Actions */
        .quick-actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .quick-action-button {
          padding: 12px 20px;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.2s ease;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .quick-action-button.primary {
          background: var(--accent-cyan);
          color: var(--bg-primary);
        }

        .quick-action-button.primary:hover {
          background: var(--accent-blue);
          transform: translateY(-1px);
        }

        .quick-action-button.secondary {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-primary);
          border: 1px solid var(--border-glass);
        }

        .quick-action-button.secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-1px);
        }

        /* Priority Queue */
        .priority-table {
          overflow: hidden;
        }

        .table-header {
          display: grid;
          grid-template-columns: 1fr 1fr 0.8fr 0.8fr 1fr;
          gap: 12px;
          padding: 12px;
          background: rgba(255, 255, 255, 0.05);
          font-weight: 600;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--text-secondary);
          border-bottom: 1px solid var(--border-glass);
        }

        .table-body {
          display: flex;
          flex-direction: column;
          gap: 1px;
        }

        .table-row {
          display: grid;
          grid-template-columns: 1fr 1fr 0.8fr 0.8fr 1fr;
          gap: 12px;
          padding: 12px;
          background: rgba(255, 255, 255, 0.02);
          transition: all 0.2s ease;
        }

        .table-row:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        .table-cell {
          font-size: 13px;
          color: var(--text-primary);
        }

        .monospace {
          font-family: monospace;
        }

        .risk-score-bar {
          position: relative;
          width: 100%;
          height: 20px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          overflow: hidden;
        }

        .risk-score-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent-green), var(--accent-yellow), var(--accent-red));
          transition: width 0.3s ease;
          border-radius: 10px;
        }

        .risk-score-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-weight: 700;
          font-size: 12px;
          color: white;
          text-shadow: 0 0 4px rgba(0, 0, 0, 0.5);
        }

        /* Performance Metrics */
        .metric-item {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 16px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 6px;
          margin-bottom: 12px;
          transition: all 0.2s ease;
        }

        .metric-item:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        .metric-label {
          font-size: 13px;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .metric-value {
          font-size: 24px;
          font-weight: 700;
          color: var(--text-primary);
        }

        .metric-trend {
          font-size: 12px;
          font-weight: 600;
        }

        .metric-trend.positive {
          color: var(--accent-green);
        }

        .metric-trend.negative {
          color: var(--accent-red);
        }

        /* Activity Log */
        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
          max-height: 200px;
          overflow-y: auto;
        }

        .activity-item {
          display: flex;
          gap: 12px;
          padding: 12px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 6px;
          transition: all 0.2s ease;
        }

        .activity-item:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        .activity-icon {
          font-size: 16px;
          flex-shrink: 0;
        }

        .activity-content {
          flex: 1;
        }

        .activity-action {
          font-size: 13px;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .activity-time {
          font-size: 11px;
          color: var(--text-secondary);
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        /* Responsive Design */
        @media (max-width: 1200px) {
          .main-operations-grid {
            grid-template-columns: 1fr 1fr;
          }

          .right-metrics-column {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 768px) {
          .main-operations-grid {
            grid-template-columns: 1fr;
          }

          .control-grid {
            grid-template-columns: 1fr;
          }

          .table-header,
          .table-row {
            grid-template-columns: 1fr 1fr;
            font-size: 12px;
          }
        }
      `}</style>
    </div>
  );
};

export default CommandCenter;
