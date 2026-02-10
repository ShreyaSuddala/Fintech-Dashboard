import React from 'react';

const TimelineReplay = () => {
  return (
    <div className="timeline-replay-page">
      <div className="page-header">
        <h1>Timeline Replay</h1>
        <p className="page-description">
          Replay and analyze transaction timelines to detect fraud patterns and anomalies.
        </p>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h2>Transaction Timeline</h2>
          </div>
          <div className="card-content">
            <div className="timeline-container">
              <div className="timeline-controls">
                <button className="control-button">⏮️</button>
                <button className="control-button">⏪</button>
                <button className="control-button">▶️</button>
                <button className="control-button">⏸️</button>
                <button className="control-button">⏩</button>
                <button className="control-button">⏭️</button>
              </div>
              <div className="timeline-slider">
                <div className="slider-track">
                  <div className="slider-progress" style={{ width: '45%' }}></div>
                </div>
                <div className="slider-handle"></div>
              </div>
              <div className="timeline-events">
                <div className="timeline-event">
                  <span className="event-time">10:30:25</span>
                  <span className="event-description">Transaction Started</span>
                </div>
                <div className="timeline-event high-risk">
                  <span className="event-time">10:30:45</span>
                  <span className="event-description">Velocity Spike Detected</span>
                </div>
                <div className="timeline-event high-risk">
                  <span className="event-time">10:31:12</span>
                  <span className="event-description">Fraud Pattern Match</span>
                </div>
                <div className="timeline-event">
                  <span className="event-time">10:31:30</span>
                  <span className="event-description">Transaction Blocked</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Replay Metrics</h2>
          </div>
          <div className="card-content">
            <div className="replay-metrics">
              <div className="metric">
                <div className="metric-value">2.8s</div>
                <div className="metric-label">Total Duration</div>
              </div>
              <div className="metric">
                <div className="metric-value">2</div>
                <div className="metric-label">High Risk Events</div>
              </div>
              <div className="metric">
                <div className="metric-value">87</div>
                <div className="metric-label">Risk Score</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Replay Page Styles */}
      <style jsx>{`
        .timeline-replay-page {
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

        .timeline-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .timeline-controls {
          display: flex;
          justify-content: center;
          gap: 8px;
        }

        .control-button {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 8px;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 16px;
        }

        .control-button:hover {
          background: var(--accent-cyan);
          border-color: var(--accent-cyan);
          transform: scale(1.1);
        }

        .timeline-slider {
          position: relative;
          height: 4px;
          background: var(--border-glass);
          border-radius: 2px;
          cursor: pointer;
        }

        .slider-track {
          position: absolute;
          width: 100%;
          height: 100%;
        }

        .slider-progress {
          position: absolute;
          height: 100%;
          background: var(--accent-cyan);
          border-radius: 2px;
          box-shadow: 0 0 8px var(--accent-cyan);
        }

        .slider-handle {
          position: absolute;
          top: 50%;
          left: 45%;
          transform: translate(-50%, -50%);
          width: 16px;
          height: 16px;
          background: var(--accent-cyan);
          border: 2px solid var(--text-primary);
          border-radius: 50%;
          cursor: grab;
          box-shadow: 0 0 12px var(--accent-cyan);
        }

        .slider-handle:active {
          cursor: grabbing;
        }

        .timeline-events {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .timeline-event {
          display: flex;
          gap: 12px;
          padding: 12px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 8px;
          border-left: 3px solid var(--accent-cyan);
        }

        .timeline-event.high-risk {
          border-left-color: var(--accent-red);
          background: rgba(244, 67, 54, 0.05);
        }

        .event-time {
          font-size: 12px;
          color: var(--text-secondary);
          min-width: 70px;
          font-family: monospace;
        }

        .event-description {
          font-size: 14px;
          color: var(--text-primary);
        }

        .replay-metrics {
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

export default TimelineReplay;
