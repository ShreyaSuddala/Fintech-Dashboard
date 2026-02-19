import React, { useState, useEffect } from 'react';

const GeoView = () => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [timeRange, setTimeRange] = useState('24h');
  const [selectedFraudTypes, setSelectedFraudTypes] = useState(['card', 'wire', 'login']);
  const [activeLayers, setActiveLayers] = useState(['heatmap', 'markers']);

  const topLocations = [
    { city: 'New York', country: 'US', alerts: 245, amount: '$128,450', risk: 95, lat: 40.7128, lng: -74.0060 },
    { city: 'London', country: 'UK', alerts: 189, amount: '$95,200', risk: 87, lat: 51.5074, lng: -0.1278 },
    { city: 'Tokyo', country: 'JP', alerts: 156, amount: '$82,350', risk: 82, lat: 35.6762, lng: 139.6503 },
    { city: 'Singapore', country: 'SG', alerts: 132, amount: '$76,800', risk: 78, lat: 1.3521, lng: 103.8198 },
    { city: 'São Paulo', country: 'BR', alerts: 118, amount: '$67,500', risk: 75, lat: -23.5505, lng: -46.6333 },
    { city: 'Dubai', country: 'AE', alerts: 98, amount: '$54,200', risk: 70, lat: 25.2048, lng: 55.2708 }
  ];

  const recentAlerts = [
    { time: '2 mins ago', amount: '$1,250', account: '****4829', type: 'Card Fraud' },
    { time: '5 mins ago', amount: '$3,400', account: '****7312', type: 'Wire Transfer' },
    { time: '12 mins ago', amount: '$890', account: '****1567', type: 'Login Attempt' },
    { time: '18 mins ago', amount: '$2,100', account: '****9234', type: 'Card Fraud' },
    { time: '25 mins ago', amount: '$5,600', account: '****5678', type: 'Wire Transfer' }
  ];

  const handleLocationClick = (location) => {
    setSelectedLocation(location);
  };

  const handleLayerToggle = (layer) => {
    setActiveLayers(prev => 
      prev.includes(layer) 
        ? prev.filter(l => l !== layer)
        : [...prev, layer]
    );
  };

  const handleFraudTypeToggle = (type) => {
    setSelectedFraudTypes(prev => 
      prev.includes(type) 
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  useEffect(() => {
    console.log('GeoView component rendered');
    const dashboardGrid = document.querySelector('.dashboard-grid');
    console.log('Dashboard Grid:', dashboardGrid);
    if (dashboardGrid) {
      console.log('Children count:', dashboardGrid.children.length);
      console.log('Children:', Array.from(dashboardGrid.children));
    }
  }, []);

  return (
    <div className="geo-view-page">
      <div className="page-header">
        <h1>Geo View</h1>
        <p className="page-description">
          Visualize transaction locations and geographic fraud patterns on interactive maps.
        </p>
      </div>

      <div className="dashboard-grid">
        {/* Main Map Section */}
        <div className="main-map-section">
          <div className="map-container">
            {/* Map Placeholder with Interactive Elements */}
            <div className="map-placeholder">
              {/* Heatmap Overlay */}
              {activeLayers.includes('heatmap') && (
                <div className="heatmap-overlay">
                  <div className="heat-point high" style={{ left: '30%', top: '40%' }}></div>
                  <div className="heat-point medium" style={{ left: '55%', top: '35%' }}></div>
                  <div className="heat-point high" style={{ left: '45%', top: '60%' }}></div>
                  <div className="heat-point low" style={{ left: '25%', top: '70%' }}></div>
                  <div className="heat-point medium" style={{ left: '70%', top: '55%' }}></div>
                </div>
              )}

              {/* Clustered Markers */}
              {activeLayers.includes('markers') && (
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
              )}

              {/* Travel Paths */}
              {activeLayers.includes('travel') && (
                <div className="travel-paths">
                  <div className="path arc-1"></div>
                  <div className="path arc-2"></div>
                </div>
              )}

              {/* Pulsing Dots for Live Fraud Attempts */}
              <div className="pulsing-dots">
                <div className="pulse-dot" style={{ left: '35%', top: '42%' }}></div>
                <div className="pulse-dot" style={{ left: '58%', top: '37%' }}></div>
                <div className="pulse-dot" style={{ left: '48%', top: '62%' }}></div>
              </div>
            </div>

            {/* Map Controls */}
            <div className="map-controls">
              <div className="time-range-selector">
                <button 
                  className={`time-btn ${timeRange === '1h' ? 'active' : ''}`} 
                  onClick={() => setTimeRange('1h')}
                >
                  Last Hour
                </button>
                <button 
                  className={`time-btn ${timeRange === '24h' ? 'active' : ''}`} 
                  onClick={() => setTimeRange('24h')}
                >
                  24h
                </button>
                <button 
                  className={`time-btn ${timeRange === '7d' ? 'active' : ''}`} 
                  onClick={() => setTimeRange('7d')}
                >
                  7d
                </button>
                <button 
                  className={`time-btn ${timeRange === '30d' ? 'active' : ''}`} 
                  onClick={() => setTimeRange('30d')}
                >
                  30d
                </button>
              </div>

              <div className="layer-controls">
                <label className="layer-label">
                  <input 
                    type="checkbox" 
                    checked={activeLayers.includes('heatmap')}
                    onChange={() => handleLayerToggle('heatmap')}
                  />
                  <span>Heatmap</span>
                </label>
                <label className="layer-label">
                  <input 
                    type="checkbox" 
                    checked={activeLayers.includes('markers')}
                    onChange={() => handleLayerToggle('markers')}
                  />
                  <span>Markers</span>
                </label>
                <label className="layer-label">
                  <input 
                    type="checkbox" 
                    checked={activeLayers.includes('travel')}
                    onChange={() => handleLayerToggle('travel')}
                  />
                  <span>Travel Paths</span>
                </label>
                <label className="layer-label">
                  <input 
                    type="checkbox" 
                    checked={activeLayers.includes('ip')}
                    onChange={() => handleLayerToggle('ip')}
                  />
                  <span>IP Locations</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Left Panel - Top Locations */}
        <div className="left-panel">
          <div className="panel-header">
            <h3>Top Fraud Locations</h3>
          </div>
          <div className="panel-content">
            {topLocations.map((location, index) => (
              <div 
                key={index} 
                className="location-item"
                onClick={() => handleLocationClick(location)}
              >
                <div className="location-info">
                  <span className="location-flag">🇺🇸</span>
                  <div className="location-details">
                    <div className="location-name">{location.city}</div>
                    <div className="location-stats">
                      <span className="alerts">{location.alerts} alerts</span>
                      <span className="amount">{location.amount}</span>
                    </div>
                  </div>
                </div>
                <div className="risk-meter">
                  <div 
                    className="risk-bar" 
                    style={{ width: `${location.risk}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel - Location Details */}
        <div className="right-panel">
          {selectedLocation ? (
            <div className="location-details-panel">
              <div className="panel-header">
                <h3>{selectedLocation.city}, {selectedLocation.country}</h3>
                <button className="close-panel" onClick={() => setSelectedLocation(null)}>
                  ×
                </button>
              </div>
              <div className="panel-content">
                <div className="location-coordinates">
                  Lat: {selectedLocation.lat.toFixed(4)}, Lng: {selectedLocation.lng.toFixed(4)}
                </div>

                <div className="recent-alerts">
                  <h4>Recent Alerts</h4>
                  <div className="alerts-table">
                    {recentAlerts.map((alert, index) => (
                      <div key={index} className="alert-row">
                        <div className="alert-time">{alert.time}</div>
                        <div className="alert-amount">{alert.amount}</div>
                        <div className="alert-account">{alert.account}</div>
                        <div className="alert-type">{alert.type}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="ip-clusters">
                  <h4>IP Clusters</h4>
                  <div className="ip-list">
                    <div className="ip-item">192.168.1.100 (24 alerts)</div>
                    <div className="ip-item">10.0.0.50 (18 alerts)</div>
                    <div className="ip-item">172.16.0.25 (12 alerts)</div>
                  </div>
                </div>

                <div className="velocity-metrics">
                  <h4>Velocity Metrics</h4>
                  <div className="velocity-value">
                    <span className="value">127</span>
                    <span className="unit">transactions/hour</span>
                  </div>
                </div>

                <div className="action-buttons">
                  <button className="btn-block">Block Region</button>
                  <button className="btn-watchlist">Add to Watchlist</button>
                </div>
              </div>
            </div>
          ) : (
            <div className="empty-panel">
              <div className="empty-content">
                <div className="empty-icon">📍</div>
                <h3>Select a Location</h3>
                <p>Click on a location from the list to view details</p>
              </div>
            </div>
          )}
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
          grid-template-columns: 1fr 1fr;
          grid-template-rows: auto 1fr;
          gap: 20px;
          min-height: calc(100vh - 200px);
        }

        .main-map-section {
          grid-column: 1 / -1;
          grid-row: 1;
        }

        .left-panel {
          grid-column: 1;
          grid-row: 2;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          overflow: hidden;
          min-height: 300px;
        }

        .right-panel {
          grid-column: 2;
          grid-row: 2;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          overflow: hidden;
          min-height: 300px;
        }

        .map-container {
          position: relative;
          height: 300px;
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

        /* Heatmap Overlay */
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

        /* Map Markers */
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

        /* Travel Paths */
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

        /* Pulsing Dots */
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

        /* Map Controls */
        .map-controls {
          position: absolute;
          bottom: 20px;
          left: 20px;
          right: 20px;
          background: rgba(0, 0, 0, 0.2);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          padding: 12px 20px;
          display: flex;
          gap: 20px;
          align-items: center;
          flex-wrap: wrap;
        }

        .time-range-selector {
          display: flex;
          gap: 8px;
        }

        .time-btn {
          padding: 6px 12px;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 6px;
          color: var(--text-secondary);
          font-size: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .time-btn:hover,
        .time-btn.active {
          background: var(--bg-glass-hover);
          color: var(--accent-cyan);
          border-color: var(--accent-cyan);
        }

        .layer-controls {
          display: flex;
          gap: 12px;
        }

        .layer-label {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: var(--text-secondary);
          cursor: pointer;
        }

        .layer-label input[type="checkbox"] {
          width: 14px;
          height: 14px;
          accent-color: var(--accent-cyan);
        }

        .panel-header {
          padding: 16px 20px;
          border-bottom: 1px solid var(--border-glass);
        }

        .panel-header h3 {
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .panel-content {
          padding: 16px 20px;
          max-height: 400px;
          overflow-y: auto;
        }

        .location-item {
          padding: 12px;
          background: var(--bg-glass);
          border-radius: 8px;
          margin-bottom: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 1px solid transparent;
        }

        .location-item:hover {
          background: var(--bg-glass-hover);
          border-color: var(--accent-cyan);
          transform: translateX(4px);
        }

        .location-info {
          display: flex;
          gap: 12px;
          align-items: center;
          margin-bottom: 8px;
        }

        .location-flag {
          font-size: 24px;
        }

        .location-details {
          flex: 1;
        }

        .location-name {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .location-stats {
          display: flex;
          gap: 12px;
          font-size: 12px;
          color: var(--text-secondary);
        }

        .risk-meter {
          height: 4px;
          background: var(--border-glass);
          border-radius: 2px;
          overflow: hidden;
        }

        .risk-bar {
          height: 100%;
          background: linear-gradient(90deg, var(--accent-cyan), var(--accent-amber), var(--accent-red));
          border-radius: 2px;
        }

        .empty-panel {
          height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .empty-content {
          text-align: center;
          color: var(--text-secondary);
        }

        .empty-icon {
          font-size: 48px;
          margin-bottom: 16px;
          opacity: 0.5;
        }

        .empty-content h3 {
          font-size: 18px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 8px;
        }

        .empty-content p {
          font-size: 14px;
          line-height: 1.5;
        }

        .location-details-panel {
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .close-panel {
          position: absolute;
          top: 16px;
          right: 20px;
          width: 24px;
          height: 24px;
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 20px;
          cursor: pointer;
          transition: color 0.3s ease;
        }

        .close-panel:hover {
          color: var(--text-primary);
        }

        .location-coordinates {
          font-size: 12px;
          color: var(--text-secondary);
          margin-bottom: 16px;
          padding: 8px 0;
          border-bottom: 1px solid var(--border-glass);
        }

        .recent-alerts h4,
        .ip-clusters h4,
        .velocity-metrics h4 {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 12px;
        }

        .alerts-table {
          margin-bottom: 20px;
        }

        .alert-row {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          gap: 8px;
          padding: 8px 0;
          border-bottom: 1px solid var(--border-glass);
          font-size: 12px;
        }

        .alert-row:last-child {
          border-bottom: none;
        }

        .alert-time,
        .alert-amount,
        .alert-account,
        .alert-type {
          color: var(--text-secondary);
        }

        .alert-amount {
          color: var(--accent-amber);
          font-weight: 600;
        }

        .ip-list {
          margin-bottom: 20px;
        }

        .ip-item {
          padding: 8px 0;
          border-bottom: 1px solid var(--border-glass);
          font-size: 12px;
          color: var(--text-secondary);
        }

        .ip-item:last-child {
          border-bottom: none;
        }

        .velocity-metrics {
          margin-bottom: 20px;
        }

        .velocity-value {
          display: flex;
          align-items: baseline;
          gap: 4px;
        }

        .velocity-value .value {
          font-size: 24px;
          font-weight: 700;
          color: var(--accent-cyan);
        }

        .velocity-value .unit {
          font-size: 12px;
          color: var(--text-secondary);
        }

        .action-buttons {
          display: flex;
          gap: 12px;
        }

        .btn-block,
        .btn-watchlist {
          flex: 1;
          padding: 10px 16px;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-block {
          background: var(--accent-red);
          color: var(--text-primary);
        }

        .btn-block:hover {
          background: #D32F2F;
          transform: translateY(-2px);
        }

        .btn-watchlist {
          background: var(--bg-glass);
          color: var(--text-primary);
          border: 1px solid var(--border-glass);
        }

        .btn-watchlist:hover {
          background: var(--bg-glass-hover);
          border-color: var(--accent-cyan);
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  );
};

export default GeoView;
