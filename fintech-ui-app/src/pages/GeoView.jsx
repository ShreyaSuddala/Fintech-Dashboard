import React from 'react';

const GeoView = () => {
  return (
    <div className="geo-view-page">
      <div className="page-header">
        <h1>Geo View</h1>
        <p className="page-description">
          Visualize transaction locations and geographic fraud patterns on interactive maps.
        </p>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h2>Global Transaction Map</h2>
          </div>
          <div className="card-content">
            <div className="map-container">
              <div className="map-placeholder">
                <div className="map-pins">
                  <div className="map-pin high-risk">
                    <span className="pin-icon">📍</span>
                    <span className="pin-label">New York</span>
                    <span className="pin-count">42 transactions</span>
                  </div>
                  <div className="map-pin medium-risk">
                    <span className="pin-icon">📍</span>
                    <span className="pin-label">London</span>
                    <span className="pin-count">28 transactions</span>
                  </div>
                  <div className="map-pin low-risk">
                    <span className="pin-icon">📍</span>
                    <span className="pin-label">Tokyo</span>
                    <span className="pin-count">15 transactions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2>Geographic Risk Metrics</h2>
          </div>
          <div className="card-content">
            <div className="geo-metrics">
              <div className="metric">
                <div className="metric-value">142</div>
                <div className="metric-label">Total Transactions</div>
              </div>
              <div className="metric">
                <div className="metric-value">12</div>
                <div className="metric-label">High Risk Locations</div>
              </div>
              <div className="metric">
                <div className="metric-value">28</div>
                <div className="metric-label">Countries</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Geo View Page Styles */}
      <style jsx>{`
        .geo-view-page {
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

        .map-container {
          height: 300px;
          position: relative;
          overflow: hidden;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.02);
        }

        .map-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(0, 242, 254, 0.05) 0%, rgba(156, 39, 176, 0.05) 100%);
        }

        .map-pins {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .map-pin {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding: 16px;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          transition: all 0.3s ease;
        }

        .map-pin:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 242, 254, 0.2);
        }

        .pin-icon {
          font-size: 24px;
        }

        .pin-label {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .pin-count {
          font-size: 12px;
          color: var(--text-secondary);
        }

        .map-pin.high-risk {
          border-left: 4px solid var(--accent-red);
        }

        .map-pin.medium-risk {
          border-left: 4px solid var(--accent-amber);
        }

        .map-pin.low-risk {
          border-left: 4px solid var(--accent-cyan);
        }

        .geo-metrics {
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

export default GeoView;
