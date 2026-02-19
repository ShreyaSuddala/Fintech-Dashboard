import React from 'react';

const SimpleGeoView = () => {
  return (
    <div className="geo-view-container">
      <h2>Geographic Intelligence</h2>
      <p>Visualize transaction locations and geographic fraud patterns on interactive maps</p>
      <div style={{ fontSize: '24px', color: 'red', fontWeight: 'bold', marginBottom: '20px' }}>
        GEO VIEW SECTION IS RENDERING!
      </div>
      <div className="map-container">
        <div className="map-placeholder">
          <div className="heatmap-overlay">
            <div className="heat-point high" style={{ left: '30%', top: '40%' }}></div>
            <div className="heat-point medium" style={{ left: '55%', top: '35%' }}></div>
            <div className="heat-point high" style={{ left: '45%', top: '60%' }}></div>
            <div className="heat-point low" style={{ left: '25%', top: '70%' }}></div>
            <div className="heat-point medium" style={{ left: '70%', top: '55%' }}></div>
          </div>
          <div className="map-markers">
            <div className="marker-cluster high-risk" style={{ left: '30%', top: '40%' }}>
              <span className="cluster-count">245</span>
            </div>
            <div className="marker-cluster medium-risk" style={{ left: '55%', top: '35%' }}>
              <span className="cluster-count">189</span>
            </div>
            <div className="marker-cluster high-risk" style={{ left: '45%', top: '60%' }}>
              <span className="cluster-count">156</span>
            </div>
          </div>
          <div className="travel-paths">
            <div className="path arc-1"></div>
            <div className="path arc-2"></div>
          </div>
          <div className="pulsing-dots">
            <div className="pulse-dot" style={{ left: '35%', top: '42%' }}></div>
            <div className="pulse-dot" style={{ left: '58%', top: '37%' }}></div>
            <div className="pulse-dot" style={{ left: '48%', top: '62%' }}></div>
          </div>
        </div>
      </div>
      <div className="geo-panels">
        <div className="left-panel">
          <h3>Top Fraud Locations</h3>
          <div className="location-item">
            <div className="location-info">
              <span className="location-flag">🇺🇸</span>
              <div className="location-details">
                <div className="location-name">New York</div>
                <div className="location-stats">
                  <span className="alerts">245 alerts</span>
                  <span className="amount">$128,450</span>
                </div>
              </div>
            </div>
            <div className="risk-meter">
              <div className="risk-bar" style={{ width: '95%' }}></div>
            </div>
          </div>
        </div>
        <div className="right-panel">
          <div className="empty-panel">
            <div className="empty-content">
              <div className="empty-icon">📍</div>
              <h3>Select a Location</h3>
              <p>Click on a location from the list to view details</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .geo-view-container {
          background: var(--bg-glass);
          border: 2px solid red;
          border-radius: 12px;
          padding: 1.5rem;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          min-height: 400px;
        }

        .map-container {
          position: relative;
          height: 400px;
          background: var(--bg-primary);
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid var(--border-glass);
        }

        .map-placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #0B0F14 0%, #121826 100%);
          position: relative;
        }

        .heatmap-overlay {
          position: absolute;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .heat-point {
          position: absolute;
          border-radius: 50%;
          filter: blur(30px);
          opacity: 0.6;
          animation: pulse 2s infinite;
        }

        .heat-point.high {
          width: 120px;
          height: 120px;
          background: radial-gradient(circle, #F44336 0%, transparent 70%);
        }

        .heat-point.medium {
          width: 80px;
          height: 80px;
          background: radial-gradient(circle, #FFC107 0%, transparent 70%);
        }

        .heat-point.low {
          width: 60px;
          height: 60px;
          background: radial-gradient(circle, #00F2FE 0%, transparent 70%);
        }

        .map-markers {
          position: absolute;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .marker-cluster {
          position: absolute;
          width: 40px;
          height: 40px;
          background: var(--bg-glass);
          border: 2px solid var(--accent-red);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: var(--text-primary);
          cursor: pointer;
          pointer-events: all;
          transition: all 0.3s ease;
          box-shadow: 0 0 20px rgba(244, 67, 54, 0.4);
        }

        .marker-cluster:hover {
          transform: scale(1.2);
          box-shadow: 0 0 30px rgba(244, 67, 54, 0.6);
        }

        .marker-cluster.high-risk {
          border-color: var(--accent-red);
        }

        .marker-cluster.medium-risk {
          border-color: var(--accent-amber);
        }

        .cluster-count {
          font-size: 14px;
        }

        .travel-paths {
          position: absolute;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .path {
          position: absolute;
          border: 2px dashed var(--accent-cyan);
          border-radius: 50%;
          opacity: 0.6;
          animation: arcAnimation 3s infinite;
        }

        .path.arc-1 {
          width: 400px;
          height: 200px;
          left: 25%;
          top: 30%;
          border-top-color: transparent;
          border-right-color: transparent;
        }

        .path.arc-2 {
          width: 300px;
          height: 150px;
          left: 50%;
          top: 45%;
          border-top-color: transparent;
          border-left-color: transparent;
          animation-delay: 1.5s;
        }

        @keyframes arcAnimation {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.1);
          }
        }

        .pulsing-dots {
          position: absolute;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .pulse-dot {
          position: absolute;
          width: 8px;
          height: 8px;
          background: var(--accent-red);
          border-radius: 50%;
          animation: pulse 1.5s infinite;
        }

        .pulse-dot::before {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          background: var(--accent-red);
          border-radius: 50%;
          animation: ripple 1.5s infinite;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.2);
          }
        }

        @keyframes ripple {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(3);
            opacity: 0;
          }
        }

        .geo-panels {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-top: 1rem;
        }

        .left-panel,
        .right-panel {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          overflow: hidden;
          min-height: 300px;
        }

        .panel-header {
          padding: 1rem;
          border-bottom: 1px solid var(--border-glass);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .panel-header h3 {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .panel-content {
          padding: 1rem;
        }

        .location-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          border-bottom: 1px solid var(--border-glass);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .location-item:hover {
          background: var(--bg-glass-hover);
        }

        .location-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .location-flag {
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .location-details {
          flex: 1;
        }

        .location-name {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .location-stats {
          font-size: 0.75rem;
          color: var(--text-secondary);
          display: flex;
          gap: 1rem;
        }

        .risk-meter {
          width: 60px;
          height: 4px;
          background: var(--border-glass);
          border-radius: 2px;
          overflow: hidden;
        }

        .risk-bar {
          height: 100%;
          background: linear-gradient(90deg, var(--accent-green), var(--accent-amber), var(--accent-red));
          transition: width 0.3s ease;
        }

        .empty-panel {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 250px;
        }

        .empty-content {
          text-align: center;
          padding: 2rem;
        }

        .empty-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          color: var(--text-secondary);
        }

        .empty-content h3 {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .empty-content p {
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }
      `}</style>
    </div>
  );
};

export default SimpleGeoView;
