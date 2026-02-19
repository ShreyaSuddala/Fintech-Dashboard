import React, { useState } from 'react';

const FraudPatterns = () => {
  const [viewMode, setViewMode] = useState('patterns');

  return (
    <div className="fraud-patterns-dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1 className="page-title">Fraud Pattern Analysis</h1>
          <p className="page-subtitle">Unified workspace combining pattern analysis and geographic intelligence</p>
        </div>
        <div className="view-controls">
          <div 
            className={`view-tab ${viewMode === 'patterns' ? 'active' : ''}`}
            onClick={() => setViewMode('patterns')}
            style={{ 
              cursor: 'pointer', 
              padding: '6px 12px', 
              display: 'inline-block', 
              border: '1px solid #ddd',
              borderRadius: '4px 4px 0 0',
              backgroundColor: viewMode === 'patterns' ? '#00b8d4' : '#e0e0e0',
              marginRight: '5px',
              fontSize: '14px'
            }}
          >
            <i className="fas fa-brain"></i> Patterns
          </div>
          <div 
            className={`view-tab ${viewMode === 'geo' ? 'active' : ''}`}
            onClick={() => setViewMode('geo')}
            style={{ 
              cursor: 'pointer', 
              padding: '6px 12px', 
              display: 'inline-block', 
              border: '1px solid #ddd',
              borderRadius: '4px 4px 0 0',
              backgroundColor: viewMode === 'geo' ? '#00b8d4' : '#e0e0e0',
              fontSize: '14px'
            }}
          >
            <i className="fas fa-globe"></i> Geo View
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <div className="search-container">
          <i className="fas fa-search"></i>
          <input type="text" placeholder="Search patterns or locations..." className="search-input" />
        </div>
        <div className="filter-chips">
          <div className="chip-group">
            <span className="chip-label">Type:</span>
            <div className="chip-container">
              <button className="filter-chip active">All</button>
              <button className="filter-chip">Velocity</button>
              <button className="filter-chip">Geographic</button>
              <button className="filter-chip">Transaction</button>
            </div>
          </div>
          <div className="chip-group">
            <span className="chip-label">Severity:</span>
            <div className="chip-container">
              <button className="filter-chip active">All</button>
              <button className="filter-chip">Critical</button>
              <button className="filter-chip">High</button>
              <button className="filter-chip">Medium</button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="main-content-grid">
        {viewMode === 'patterns' && (
          <div className="patterns-section">
            <div className="section-header">
              <h2>Pattern Analysis</h2>
              <p>Identify and analyze fraud patterns using machine learning and behavioral analytics</p>
            </div>
            {/* Pattern Analysis Content from Patterns.jsx */}
            <div className="patterns-dashboard-content">
              {/* This will be replaced with the actual pattern analysis content */}
              <div className="patterns-grid">
                <div className="pattern-card">
                  <div className="card-header">
                    <div className="pattern-info">
                      <div className="pattern-icon">
                        <i className="fas fa-bolt"></i>
                      </div>
                      <div className="pattern-details">
                        <h3 className="pattern-name">Velocity Spikes</h3>
                        <p className="pattern-description">Rapid transaction volume increase</p>
                      </div>
                    </div>
                    <div className="pattern-status">
                      <span className="status-dot green"></span>
                    </div>
                  </div>
                  <div className="card-content">
                    <div className="pattern-chart">
                      <div className="sparkline-chart">
                        {[20, 35, 45, 68, 92, 142].map((value, index) => (
                          <div
                            key={index}
                            className="sparkline-point"
                            style={{
                              height: `${(value / Math.max(20, 35, 45, 68, 92, 142)) * 100}%`,
                              left: `${(index / 5) * 100}%`
                            }}
                          ></div>
                        ))}
                      </div>
                    </div>
                    <div className="pattern-metrics">
                      <div className="metric">
                        <span className="metric-value">142</span>
                        <span className="metric-label">Occurrences</span>
                      </div>
                      <div className="metric">
                        <span className="metric-value">$128,500</span>
                        <span className="metric-label">Impact</span>
                      </div>
                    </div>
                    <div className="pattern-severity">
                      <span className="severity-badge orange">High</span>
                    </div>
                  </div>
                </div>

                <div className="pattern-card">
                  <div className="card-header">
                    <div className="pattern-info">
                      <div className="pattern-icon">
                        <i className="fas fa-globe"></i>
                      </div>
                      <div className="pattern-details">
                        <h3 className="pattern-name">Impossible Travel</h3>
                        <p className="pattern-description">Transactions from impossible locations</p>
                      </div>
                    </div>
                    <div className="pattern-status">
                      <span className="status-dot orange"></span>
                    </div>
                  </div>
                  <div className="card-content">
                    <div className="pattern-chart">
                      <div className="sparkline-chart">
                        {[10, 15, 28, 45, 55, 67].map((value, index) => (
                          <div
                            key={index}
                            className="sparkline-point"
                            style={{
                              height: `${(value / Math.max(10, 15, 28, 45, 55, 67)) * 100}%`,
                              left: `${(index / 5) * 100}%`
                            }}
                          ></div>
                        ))}
                      </div>
                    </div>
                    <div className="pattern-metrics">
                      <div className="metric">
                        <span className="metric-value">67</span>
                        <span className="metric-label">Occurrences</span>
                      </div>
                      <div className="metric">
                        <span className="metric-value">$256,300</span>
                        <span className="metric-label">Impact</span>
                      </div>
                    </div>
                    <div className="pattern-severity">
                      <span className="severity-badge red">Critical</span>
                    </div>
                  </div>
                </div>

                <div className="pattern-card">
                  <div className="card-header">
                    <div className="pattern-info">
                      <div className="pattern-icon">
                        <i className="fas fa-shopping-cart"></i>
                      </div>
                      <div className="pattern-details">
                        <h3 className="pattern-name">Merchant Concentration</h3>
                        <p className="pattern-description">High transaction volume with single merchant</p>
                      </div>
                    </div>
                    <div className="pattern-status">
                      <span className="status-dot blue"></span>
                    </div>
                  </div>
                  <div className="card-content">
                    <div className="pattern-chart">
                      <div className="sparkline-chart">
                        {[30, 42, 68, 85, 89, 89].map((value, index) => (
                          <div
                            key={index}
                            className="sparkline-point"
                            style={{
                              height: `${(value / Math.max(30, 42, 68, 85, 89, 89)) * 100}%`,
                              left: `${(index / 5) * 100}%`
                            }}
                          ></div>
                        ))}
                      </div>
                    </div>
                    <div className="pattern-metrics">
                      <div className="metric">
                        <span className="metric-value">89</span>
                        <span className="metric-label">Occurrences</span>
                      </div>
                      <div className="metric">
                        <span className="metric-value">$89,200</span>
                        <span className="metric-label">Impact</span>
                      </div>
                    </div>
                    <div className="pattern-severity">
                      <span className="severity-badge yellow">Medium</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {viewMode === 'geo' && (
          <div className="geo-section">
            <div className="section-header">
              <h2>Geographic Intelligence</h2>
              <p>Visualize transaction locations and geographic fraud patterns on interactive maps</p>
            </div>
            {/* Geo View Content from GeoView.jsx */}
            <div className="geo-view-content">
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
                </div>
                <div className="map-controls">
                  <div className="time-range-selector">
                    <button className="time-btn active">24h</button>
                    <button className="time-btn">7d</button>
                    <button className="time-btn">30d</button>
                  </div>
                  <div className="layer-controls">
                    <label className="layer-label">
                      <input type="checkbox" checked />
                      <span>Heatmap</span>
                    </label>
                    <label className="layer-label">
                      <input type="checkbox" checked />
                      <span>Markers</span>
                    </label>
                    <label className="layer-label">
                      <input type="checkbox" />
                      <span>Travel Paths</span>
                    </label>
                    <label className="layer-label">
                      <input type="checkbox" />
                      <span>IP Locations</span>
                    </label>
                  </div>
                </div>
              </div>
              <div className="location-panel">
                <h3>Top Fraud Locations</h3>
                <div className="location-list">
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
                  <div className="location-item">
                    <div className="location-info">
                      <span className="location-flag">🇬🇧</span>
                      <div className="location-details">
                        <div className="location-name">London</div>
                        <div className="location-stats">
                          <span className="alerts">189 alerts</span>
                          <span className="amount">$95,200</span>
                        </div>
                      </div>
                    </div>
                    <div className="risk-meter">
                      <div className="risk-bar" style={{ width: '87%' }}></div>
                    </div>
                  </div>
                  <div className="location-item">
                    <div className="location-info">
                      <span className="location-flag">🇯🇵</span>
                      <div className="location-details">
                        <div className="location-name">Tokyo</div>
                        <div className="location-stats">
                          <span className="alerts">156 alerts</span>
                          <span className="amount">$82,350</span>
                        </div>
                      </div>
                    </div>
                    <div className="risk-meter">
                      <div className="risk-bar" style={{ width: '82%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FraudPatterns;
