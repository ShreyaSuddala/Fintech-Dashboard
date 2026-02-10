import React from 'react';

const SpikesTrends = () => {
  return (
    <div className="spikes-trends-page">
      <div className="page-header">
        <h1>Spikes & Trends</h1>
        <p className="page-description">
          Monitor transaction spikes and detect emerging fraud trends in real-time.
        </p>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h2>Transaction Volume Spikes</h2>
          </div>
          <div className="card-content">
            <div className="spikes-chart">
              <div className="chart-container">
                <div className="chart-title">Volume by Hour</div>
                <div className="chart-bars">
                  <div className="bar">
                    <div className="bar-value" style={{ height: '60%' }}>
                      <span className="bar-label">125</span>
                    </div>
                    <span className="time-label">10:00</span>
                  </div>
                  <div className="bar">
                    <div className="bar-value" style={{ height: '80%' }}>
                      <span className="bar-label">180</span>
                    </div>
                    <span className="time-label">11:00</span>
                  </div>
                  <div className="bar">
                    <div className="bar-value high-risk" style={{ height: '95%' }}>
                      <span className="bar-label">220</span>
                    </div>
                    <span className="time-label">12:00</span>
                  </div>
                  <div className="bar">
                    <div className="bar-value" style={{ height: '70%' }}>
                      <span className="bar-label">155</span>
                    </div>
                    <span className="time-label">13:00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Trend Analysis</h2>
          </div>
          <div className="card-content">
            <div className="trend-metrics">
              <div className="metric">
                <div className="metric-value">32%</div>
                <div className="metric-label">Spike Detection Rate</div>
              </div>
              <div className="metric">
                <div className="metric-value">4.2%</div>
                <div className="metric-label">Trend Growth</div>
              </div>
              <div className="metric">
                <div className="metric-value">23</div>
                <div className="metric-label">Active Spikes</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Spikes & Trends Page Styles */}
      <style jsx>{`
        .spikes-trends-page {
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

        .spikes-chart {
          height: 250px;
          position: relative;
        }

        .chart-container {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .chart-title {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 16px;
        }

        .chart-bars {
          display: flex;
          justify-content: space-around;
          align-items: flex-end;
          height: 180px;
          gap: 8px;
        }

        .bar {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .bar-value {
          width: 100%;
          background: linear-gradient(180deg, var(--accent-cyan) 0%, rgba(0, 242, 254, 0.3) 100%);
          border-radius: 8px 8px 0 0;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding-bottom: 8px;
          transition: all 0.3s ease;
        }

        .bar-value:hover {
          transform: scaleY(1.05);
          background: linear-gradient(180deg, var(--accent-cyan) 0%, var(--accent-cyan) 100%);
        }

        .bar-value.high-risk {
          background: linear-gradient(180deg, var(--accent-red) 0%, rgba(244, 67, 54, 0.3) 100%);
        }

        .bar-value.high-risk:hover {
          background: linear-gradient(180deg, var(--accent-red) 0%, var(--accent-red) 100%);
        }

        .bar-label {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .time-label {
          font-size: 11px;
          color: var(--text-secondary);
          text-align: center;
        }

        .trend-metrics {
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

export default SpikesTrends;
