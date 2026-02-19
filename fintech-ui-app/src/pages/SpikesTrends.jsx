import React, { useState } from 'react';

const SpikesTrends = () => {
  const [activeMetric, setActiveMetric] = useState('velocity');
  const [timeRange, setTimeRange] = useState('24h');

  const metrics = [
    { id: 'velocity', name: 'Velocity', value: '23%', trend: 'up', color: '#00F2FE' },
    { id: 'failed-logins', name: 'Failed Logins', value: '67%', trend: 'up', color: '#F44336' },
    { id: 'new-devices', name: 'New Devices', value: '41%', trend: 'up', color: '#FFC107' },
    { id: 'high-value', name: 'High-Value', value: '12%', trend: 'up', color: '#9C27B0' },
    { id: 'international', name: 'International', value: '89%', trend: 'up', color: '#00BCD4' }
  ];

  const recentSpikes = [
    { id: 1, category: 'Card Testing', percentage: 340, time: '15min', severity: 'critical', amount: '$45,200' },
    { id: 2, category: 'Wire Fraud', percentage: 180, time: '30min', severity: 'high', amount: '$289,500' },
    { id: 3, category: 'Login Attacks', percentage: 230, time: '45min', severity: 'medium', amount: '$0' },
    { id: 4, category: 'Device Spoofing', percentage: 150, time: '1h', severity: 'high', amount: '$89,200' }
  ];

  const trendData = [
    { time: '00:00', velocity: 120, failed_logins: 45, new_devices: 89 },
    { time: '04:00', velocity: 85, failed_logins: 32, new_devices: 67 },
    { time: '08:00', velocity: 180, failed_logins: 78, new_devices: 123 },
    { time: '12:00', velocity: 280, failed_logins: 145, new_devices: 234 },
    { time: '16:00', velocity: 340, failed_logins: 189, new_devices: 312 },
    { time: '20:00', velocity: 250, failed_logins: 123, new_devices: 256 },
    { time: '24:00', velocity: 160, failed_logins: 67, new_devices: 145 }
  ];

  return (
    <div className="spikes-trends-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="header-content">
          <h1>Spikes & Trends</h1>
          <p className="page-description">
            Monitor transaction spikes and detect emerging fraud trends in real-time
          </p>
        </div>
        <div className="header-actions">
          <select className="time-range-selector" value={timeRange} onChange={(e) => setTimeRange(e.target.value)}>
            <option value="1h">Last Hour</option>
            <option value="6h">Last 6 Hours</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid">
        {metrics.map(metric => (
          <div 
            key={metric.id} 
            className={`metric-card ${activeMetric === metric.id ? 'active' : ''}`}
            onClick={() => setActiveMetric(metric.id)}
          >
            <div className="metric-header">
              <div className="metric-icon" style={{ backgroundColor: `${metric.color}20`, color: metric.color }}>
                <i className={`fas fa-${metric.id === 'velocity' ? 'tachometer-alt' : 
                  metric.id === 'failed-logins' ? 'ban' : 
                  metric.id === 'new-devices' ? 'mobile-alt' : 
                  metric.id === 'high-value' ? 'dollar-sign' : 'globe'}`}></i>
              </div>
              <span className={`trend-indicator trend-${metric.trend}`}>
                <i className={`fas fa-arrow-${metric.trend}`}></i> {metric.value}
              </span>
            </div>
            <div className="metric-name">{metric.name}</div>
            <div className="metric-trend">
              <div className="trend-line">
                {[...Array(5)].map((_, i) => (
                  <div 
                    key={i} 
                    className="trend-point" 
                    style={{ 
                      height: `${Math.random() * 100}%`,
                      backgroundColor: metric.color
                    }}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="main-content-grid">
        {/* Spike Detection Chart */}
        <div className="glass-panel chart-card">
          <div className="card-header">
            <h2>Spike Detection</h2>
            <div className="chart-controls">
              <button className="chart-control-btn active">Velocity</button>
              <button className="chart-control-btn">Volume</button>
              <button className="chart-control-btn">Amount</button>
            </div>
          </div>
          <div className="chart-container">
            <div className="trend-chart">
              {trendData.map((data, index) => (
                <div key={index} className="chart-bar">
                  <div 
                    className="bar-value" 
                    style={{ 
                      height: `${(data.velocity / 340) * 100}%`,
                      backgroundColor: data.velocity > 200 ? 'var(--accent-red)' : 'var(--accent-cyan)'
                    }}
                  ></div>
                  <div className="bar-label">{data.time}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="chart-footer">
            <div className="chart-legend">
              <div className="legend-item">
                <span className="legend-dot" style={{ backgroundColor: 'var(--accent-cyan)' }}></span>
                <span>Normal Activity</span>
              </div>
              <div className="legend-item">
                <span className="legend-dot" style={{ backgroundColor: 'var(--accent-red)' }}></span>
                <span>Anomaly Detected</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Spikes */}
        <div className="glass-panel spikes-list-card">
          <div className="card-header">
            <h2>Recent Spikes</h2>
            <span className="spikes-count">{recentSpikes.length} Active</span>
          </div>
          <div className="spikes-list">
            {recentSpikes.map(spike => (
              <div key={spike.id} className={`spike-item severity-${spike.severity}`}>
                <div className="spike-info">
                  <div className="spike-icon">
                    <i className="fas fa-bolt"></i>
                  </div>
                  <div className="spike-details">
                    <div className="spike-category">{spike.category}</div>
                    <div className="spike-meta">
                      <span className="spike-time">Last {spike.time}</span>
                      <span className="spike-amount">{spike.amount}</span>
                    </div>
                  </div>
                </div>
                <div className="spike-percentage">
                  <span className={`percentage-value severity-${spike.severity}`}>
                    +{spike.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="card-footer">
            <button className="view-all-btn">View All Spikes</button>
          </div>
        </div>

        {/* Trend Analysis */}
        <div className="glass-panel trend-analysis-card">
          <div className="card-header">
            <h2>Trend Analysis</h2>
          </div>
          <div className="trend-metrics">
            <div className="trend-metric">
              <div className="metric-label">Detection Rate</div>
              <div className="metric-value">98.7%</div>
            </div>
            <div className="trend-metric">
              <div className="metric-label">False Positives</div>
              <div className="metric-value">2.3%</div>
            </div>
            <div className="trend-metric">
              <div className="metric-label">Response Time</div>
              <div className="metric-value">45s</div>
            </div>
            <div className="trend-metric">
              <div className="metric-label">Resolution Rate</div>
              <div className="metric-value">89%</div>
            </div>
          </div>
          <div className="trend-forecast">
            <div className="forecast-chart">
              <div className="forecast-line"></div>
              <div className="confidence-range"></div>
            </div>
            <div className="forecast-meta">
              <span>Forecast based on last 30 days</span>
            </div>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="glass-panel category-distribution-card">
          <div className="card-header">
            <h2>Category Distribution</h2>
          </div>
          <div className="category-chart">
            <div className="category-segment card">
              <div className="segment-label">Card Fraud</div>
              <div className="segment-value">35%</div>
            </div>
            <div className="category-segment wire">
              <div className="segment-label">Wire Fraud</div>
              <div className="segment-value">25%</div>
            </div>
            <div className="category-segment ach">
              <div className="segment-label">ACH Fraud</div>
              <div className="segment-value">20%</div>
            </div>
            <div className="category-segment login">
              <div className="segment-label">Login Attacks</div>
              <div className="segment-value">20%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Heatmap */}
      <div className="glass-panel heatmap-card">
        <div className="card-header">
          <h2>Hourly Activity</h2>
          <div className="heatmap-legend">
            <span className="legend-item">
              <span className="legend-box" style={{ backgroundColor: 'var(--bg-glass)' }}></span>
              <span>Low</span>
            </span>
            <span className="legend-item">
              <span className="legend-box" style={{ backgroundColor: 'var(--accent-amber)' }}></span>
              <span>Medium</span>
            </span>
            <span className="legend-item">
              <span className="legend-box" style={{ backgroundColor: 'var(--accent-red)' }}></span>
              <span>High</span>
            </span>
          </div>
        </div>
        <div className="heatmap-grid">
          {Array.from({ length: 24 }).map((_, hour) => (
            <div key={hour} className="heatmap-hour">
              <div className="hour-label">{hour}:00</div>
              <div className="heatmap-row">
                {Array.from({ length: 7 }).map((_, day) => {
                  const intensity = Math.random();
                  let colorClass = 'low';
                  if (intensity > 0.7) colorClass = 'high';
                  else if (intensity > 0.4) colorClass = 'medium';
                  
                  return (
                    <div key={day} className={`heatmap-cell ${colorClass}`}></div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .spikes-trends-page {
          animation: fadeIn 0.6s ease-in;
          padding: 20px;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 30px;
          gap: 20px;
        }

        .header-content h1 {
          font-size: 32px;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 8px;
        }

        .page-description {
          color: var(--text-secondary);
          font-size: 16px;
          line-height: 1.6;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .time-range-selector {
          padding: 10px 16px;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 8px;
          color: var(--text-primary);
          font-size: 14px;
          cursor: pointer;
        }

        /* Metrics Grid */
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
          margin-bottom: 30px;
        }

        .metric-card {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          padding: 20px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .metric-card:hover {
          background: var(--bg-glass-hover);
          border-color: rgba(255, 255, 255, 0.18);
          transform: translateY(-2px);
        }

        .metric-card.active {
          background: rgba(0, 242, 254, 0.15);
          border-color: rgba(0, 242, 254, 0.3);
          box-shadow: 0 0 40px rgba(0, 242, 254, 0.15);
        }

        .metric-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .metric-icon {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
        }

        .trend-indicator {
          font-size: 14px;
          font-weight: 600;
          font-family: 'JetBrains Mono', monospace;
        }

        .trend-up {
          color: var(--accent-red);
        }

        .trend-down {
          color: var(--accent-cyan);
        }

        .metric-name {
          font-size: 14px;
          color: var(--text-primary);
          margin-bottom: 8px;
        }

        .metric-trend {
          height: 20px;
        }

        .trend-line {
          display: flex;
          gap: 2px;
          height: 100%;
          align-items: flex-end;
        }

        .trend-point {
          flex: 1;
          border-radius: 2px;
          min-height: 2px;
        }

        /* Main Content Grid */
        .main-content-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 30px;
        }

        .glass-panel {
          background: var(--bg-glass);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          padding: 24px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--border-glass);
        }

        .card-header h2 {
          font-size: 18px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .chart-controls {
          display: flex;
          gap: 8px;
        }

        .chart-control-btn {
          padding: 6px 12px;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 6px;
          color: var(--text-secondary);
          font-size: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .chart-control-btn.active {
          background: var(--accent-cyan);
          color: var(--bg-primary);
          border-color: var(--accent-cyan);
        }

        /* Chart */
        .chart-container {
          height: 200px;
          margin-bottom: 20px;
        }

        .trend-chart {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          height: 100%;
          gap: 8px;
        }

        .chart-bar {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .bar-value {
          width: 100%;
          border-radius: 4px;
          transition: all 0.3s ease;
        }

        .bar-value:hover {
          transform: scaleY(1.05);
        }

        .bar-label {
          font-size: 11px;
          color: var(--text-secondary);
        }

        .chart-footer {
          padding-top: 16px;
          border-top: 1px solid var(--border-glass);
        }

        .chart-legend {
          display: flex;
          gap: 16px;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: var(--text-secondary);
        }

        .legend-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        /* Spikes List */
        .spikes-count {
          padding: 4px 8px;
          background: var(--accent-red);
          color: white;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 600;
        }

        .spikes-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 20px;
        }

        .spike-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 8px;
          transition: all 0.3s ease;
          border-left: 3px solid;
        }

        .spike-item:hover {
          background: var(--bg-glass-hover);
          transform: translateX(4px);
        }

        .spike-item.severity-critical {
          border-left-color: var(--accent-red);
        }

        .spike-item.severity-high {
          border-left-color: var(--accent-amber);
        }

        .spike-item.severity-medium {
          border-left-color: var(--accent-amber);
        }

        .spike-info {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
        }

        .spike-icon {
          width: 32px;
          height: 32px;
          background: var(--bg-glass);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-cyan);
        }

        .spike-details {
          flex: 1;
        }

        .spike-category {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .spike-meta {
          display: flex;
          gap: 12px;
          font-size: 11px;
          color: var(--text-secondary);
        }

        .spike-percentage {
          text-align: right;
        }

        .percentage-value {
          font-size: 20px;
          font-weight: 700;
          font-family: 'JetBrains Mono', monospace;
        }

        .percentage-value.severity-critical {
          color: var(--accent-red);
        }

        .percentage-value.severity-high {
          color: var(--accent-amber);
        }

        .percentage-value.severity-medium {
          color: var(--accent-amber);
        }

        .card-footer {
          padding-top: 16px;
          border-top: 1px solid var(--border-glass);
        }

        .view-all-btn {
          width: 100%;
          padding: 10px 16px;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 8px;
          color: var(--text-primary);
          font-size: 14px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .view-all-btn:hover {
          background: var(--bg-glass-hover);
        }

        /* Trend Analysis */
        .trend-metrics {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-bottom: 24px;
        }

        .trend-metric {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 8px;
          padding: 16px;
        }

        .metric-label {
          font-size: 12px;
          color: var(--text-secondary);
          margin-bottom: 8px;
        }

        .metric-value {
          font-size: 24px;
          font-weight: 700;
          color: var(--text-primary);
          font-family: 'JetBrains Mono', monospace;
        }

        .trend-forecast {
          height: 150px;
          position: relative;
        }

        .forecast-chart {
          height: 100%;
          position: relative;
        }

        .forecast-line {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--accent-cyan);
        }

        .confidence-range {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 60%;
          background: linear-gradient(to top, rgba(0, 242, 254, 0.2), transparent);
        }

        .forecast-meta {
          font-size: 11px;
          color: var(--text-secondary);
          margin-top: 8px;
        }

        /* Category Distribution */
        .category-chart {
          height: 200px;
          position: relative;
          border-radius: 8px;
          overflow: hidden;
          background: var(--bg-glass);
        }

        .category-segment {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          display: flex;
          align-items: center;
          padding: 8px 12px;
          font-size: 12px;
          font-weight: 600;
          color: white;
        }

        .category-segment.card {
          height: 35%;
          background: linear-gradient(to top, var(--accent-cyan), #0099cc);
        }

        .category-segment.wire {
          height: 25%;
          background: linear-gradient(to top, var(--accent-amber), var(--accent-amber));
          transform: translateY(35%);
        }

        .category-segment.ach {
          height: 20%;
          background: linear-gradient(to top, var(--accent-red), var(--accent-amber));
          transform: translateY(60%);
        }

        .category-segment.login {
          height: 20%;
          background: linear-gradient(to top, var(--accent-purple), var(--accent-purple));
          transform: translateY(80%);
        }

        .segment-label {
          flex: 1;
        }

        .segment-value {
          font-family: 'JetBrains Mono', monospace;
        }

        /* Heatmap */
        .heatmap-card {
          margin-top: 30px;
        }

        .heatmap-legend {
          display: flex;
          gap: 16px;
          font-size: 11px;
          color: var(--text-secondary);
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .legend-box {
          width: 16px;
          height: 16px;
          border-radius: 4px;
        }

        .heatmap-grid {
          display: grid;
          grid-template-columns: repeat(24, 1fr);
          gap: 4px;
          margin-top: 16px;
        }

        .heatmap-hour {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .hour-label {
          font-size: 10px;
          color: var(--text-secondary);
          text-align: center;
        }

        .heatmap-row {
          display: grid;
          grid-template-rows: repeat(7, 1fr);
          gap: 2px;
        }

        .heatmap-cell {
          aspect-ratio: 1;
          border-radius: 2px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .heatmap-cell:hover {
          transform: scale(1.2);
          z-index: 10;
        }

        .heatmap-cell.low {
          background: var(--bg-glass);
        }

        .heatmap-cell.medium {
          background: var(--accent-amber);
        }

        .heatmap-cell.high {
          background: var(--accent-red);
        }

        /* Responsive Design */
        @media (max-width: 1200px) {
          .main-content-grid {
            grid-template-columns: 1fr;
          }

          .metrics-grid {
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          }
        }

        @media (max-width: 768px) {
          .page-header {
            flex-direction: column;
          }

          .trend-metrics {
            grid-template-columns: 1fr;
          }

          .heatmap-grid {
            grid-template-columns: repeat(12, 1fr);
          }
        }
      `}</style>
    </div>
  );
};

export default SpikesTrends;
