import React, { useState, useEffect } from 'react';

const Patterns = () => {
  const [patterns, setPatterns] = useState([]);
  const [selectedPattern, setSelectedPattern] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [filters, setFilters] = useState({
    type: 'all',
    severity: 'all',
    dateRange: 'all'
  });

  useEffect(() => {
    // Mock data for patterns with updated metadata
    const mockPatterns = [
      {
        id: 1,
        name: 'Velocity Spikes',
        type: 'Velocity',
        severity: 'high',
        status: 'active',
        occurrences: 142,
        affectedAmount: '$128,500',
        trend: [20, 35, 45, 68, 92, 142],
        affectedEntities: ['CUST-987654', 'CUST-456123', 'CUST-789012', 'Mobile', 'Desktop', 'IP-192.168.1.100'],
        description: 'Rapid transaction volume increase',
        metadata: {
          avgAmount: '$1,250',
          timePattern: '09:00-11:00 AM',
          locations: 'Multiple cities',
          devices: 'Mobile/Desktop',
          merchants: 'Various'
        },
        timelineData: [
          { date: '2024-01-10', frequency: 20, amount: 25000 },
          { date: '2024-01-11', frequency: 35, amount: 43750 },
          { date: '2024-01-12', frequency: 45, amount: 56250 },
          { date: '2024-01-13', frequency: 68, amount: 85000 },
          { date: '2024-01-14', frequency: 92, amount: 115000 },
          { date: '2024-01-15', frequency: 142, amount: 177500 }
        ]
      },
      {
        id: 2,
        name: 'Impossible Travel',
        type: 'Geographic',
        severity: 'critical',
        status: 'emerging',
        occurrences: 67,
        affectedAmount: '$256,300',
        trend: [10, 15, 28, 45, 55, 67],
        affectedEntities: ['CUST-456123', 'CUST-987654', 'CUST-234567', 'IP-10.0.0.5', 'IP-172.16.0.3'],
        description: 'Transactions from impossible locations',
        metadata: {
          avgAmount: '$8,500',
          timePattern: 'Anytime',
          locations: 'Cross-border',
          devices: 'Multiple devices',
          merchants: 'Travel agencies'
        },
        timelineData: [
          { date: '2024-01-10', frequency: 10, amount: 85000 },
          { date: '2024-01-11', frequency: 15, amount: 127500 },
          { date: '2024-01-12', frequency: 28, amount: 238000 },
          { date: '2024-01-13', frequency: 45, amount: 382500 },
          { date: '2024-01-14', frequency: 55, amount: 467500 },
          { date: '2024-01-15', frequency: 67, amount: 569500 }
        ]
      },
      {
        id: 3,
        name: 'Merchant Concentration',
        type: 'Transaction',
        severity: 'medium',
        status: 'declining',
        occurrences: 89,
        affectedAmount: '$89,200',
        trend: [30, 42, 68, 85, 89, 89],
        affectedEntities: ['CUST-345678', 'CUST-654321', 'CUST-123456', 'Tech Store', 'Retail Outlet'],
        description: 'High transaction volume with single merchant',
        metadata: {
          avgAmount: '$1,200',
          timePattern: '14:00-18:00 PM',
          locations: 'Urban areas',
          devices: 'Desktop',
          merchants: 'Tech retailers'
        },
        timelineData: [
          { date: '2024-01-10', frequency: 30, amount: 36000 },
          { date: '2024-01-11', frequency: 42, amount: 50400 },
          { date: '2024-01-12', frequency: 68, amount: 81600 },
          { date: '2024-01-13', frequency: 85, amount: 102000 },
          { date: '2024-01-14', frequency: 89, amount: 106800 },
          { date: '2024-01-15', frequency: 89, amount: 106800 }
        ]
      }
    ];

    setPatterns(mockPatterns);
  }, []);

  const handlePatternClick = (pattern) => {
    setSelectedPattern(pattern);
  };

  const handleCloseModal = () => {
    setSelectedPattern(null);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const filteredPatterns = patterns.filter(pattern => {
    if (filters.type !== 'all' && pattern.type.toLowerCase() !== filters.type.toLowerCase()) {
      return false;
    }
    if (filters.severity !== 'all' && pattern.severity.toLowerCase() !== filters.severity.toLowerCase()) {
      return false;
    }
    return true;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'green';
      case 'emerging': return 'orange';
      case 'declining': return 'blue';
      default: return 'gray';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'red';
      case 'high': return 'orange';
      case 'medium': return 'yellow';
      case 'low': return 'blue';
      default: return 'gray';
    }
  };

  return (
    <div className="patterns-dashboard">
      {/* Header Section */}
      <div className="dashboard-header">
        <div className="header-content">
          <p className="page-subtitle">Identify and analyze fraud patterns using machine learning and behavioral analytics.</p>
        </div>
        <div className="view-controls">
          <button
            className={`view-button ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <i className="fas fa-th"></i> Grid
          </button>
          <button
            className={`view-button ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <i className="fas fa-list"></i> List
          </button>
          <button
            className={`view-button ${viewMode === 'map' ? 'active' : ''}`}
            onClick={() => setViewMode('map')}
          >
            <i className="fas fa-map"></i> Map
          </button>
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <div className="search-container">
          <i className="fas fa-search"></i>
          <input type="text" placeholder="Search patterns..." className="search-input" />
        </div>
        <div className="filter-chips">
          <div className="chip-group">
            <span className="chip-label">Type:</span>
            <div className="chip-container">
              <button
                className={`filter-chip ${filters.type === 'all' ? 'active' : ''}`}
                onClick={() => handleFilterChange('type', 'all')}
              >
                All
              </button>
              <button
                className={`filter-chip ${filters.type === 'velocity' ? 'active' : ''}`}
                onClick={() => handleFilterChange('type', 'velocity')}
              >
                Velocity
              </button>
              <button
                className={`filter-chip ${filters.type === 'geographic' ? 'active' : ''}`}
                onClick={() => handleFilterChange('type', 'geographic')}
              >
                Geographic
              </button>
              <button
                className={`filter-chip ${filters.type === 'transaction' ? 'active' : ''}`}
                onClick={() => handleFilterChange('type', 'transaction')}
              >
                Transaction
              </button>
            </div>
          </div>
          <div className="chip-group">
            <span className="chip-label">Severity:</span>
            <div className="chip-container">
              <button
                className={`filter-chip ${filters.severity === 'all' ? 'active' : ''}`}
                onClick={() => handleFilterChange('severity', 'all')}
              >
                All
              </button>
              <button
                className={`filter-chip ${filters.severity === 'critical' ? 'active' : ''}`}
                onClick={() => handleFilterChange('severity', 'critical')}
              >
                Critical
              </button>
              <button
                className={`filter-chip ${filters.severity === 'high' ? 'active' : ''}`}
                onClick={() => handleFilterChange('severity', 'high')}
              >
                High
              </button>
              <button
                className={`filter-chip ${filters.severity === 'medium' ? 'active' : ''}`}
                onClick={() => handleFilterChange('severity', 'medium')}
              >
                Medium
              </button>
            </div>
          </div>
          <div className="chip-group">
            <span className="chip-label">Date Range:</span>
            <div className="chip-container">
              <button
                className={`filter-chip ${filters.dateRange === 'all' ? 'active' : ''}`}
                onClick={() => handleFilterChange('dateRange', 'all')}
              >
                All Time
              </button>
              <button
                className={`filter-chip ${filters.dateRange === '7d' ? 'active' : ''}`}
                onClick={() => handleFilterChange('dateRange', '7d')}
              >
                Last 7 Days
              </button>
              <button
                className={`filter-chip ${filters.dateRange === '30d' ? 'active' : ''}`}
                onClick={() => handleFilterChange('dateRange', '30d')}
              >
                Last 30 Days
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Patterns Grid */}
      <div className={`patterns-container ${viewMode}`}>
        {filteredPatterns.map((pattern) => (
          <div
            key={pattern.id}
            className="pattern-card"
            onClick={() => handlePatternClick(pattern)}
          >
            <div className="card-header">
              <div className="pattern-info">
                <div className="pattern-icon">
                  {pattern.type === 'Velocity' && <i className="fas fa-bolt"></i>}
                  {pattern.type === 'Geographic' && <i className="fas fa-globe"></i>}
                  {pattern.type === 'Transaction' && <i className="fas fa-shopping-cart"></i>}
                </div>
                <div className="pattern-details">
                  <h3 className="pattern-name">{pattern.name}</h3>
                  <p className="pattern-description">{pattern.description}</p>
                </div>
              </div>
              <div className="pattern-status">
                <span className={`status-dot ${getStatusColor(pattern.status)}`}></span>
              </div>
            </div>
            <div className="card-content">
              <div className="pattern-chart">
                <div className="sparkline-chart">
                  {pattern.trend.map((value, index) => (
                    <div
                      key={index}
                      className="sparkline-point"
                      style={{
                        height: `${(value / Math.max(...pattern.trend)) * 100}%`,
                        left: `${(index / (pattern.trend.length - 1)) * 100}%`
                      }}
                    ></div>
                  ))}
                </div>
              </div>
              <div className="pattern-metrics">
                <div className="metric">
                  <span className="metric-value">{pattern.occurrences}</span>
                  <span className="metric-label">Occurrences</span>
                </div>
                <div className="metric">
                  <span className="metric-value">{pattern.affectedAmount}</span>
                  <span className="metric-label">Impact</span>
                </div>
              </div>
              <div className="pattern-severity">
                <span className={`severity-badge ${getSeverityColor(pattern.severity)}`}>
                  {pattern.severity.charAt(0).toUpperCase() + pattern.severity.slice(1)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Expanded Pattern View Modal */}
      {selectedPattern && (
        <div className="pattern-modal" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <button className="close-button" onClick={handleCloseModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="modal-body">
              <div className="expanded-view">
                {/* Left: Visualization */}
                <div className="visualization-section">
                  <h2 className="section-title">Pattern Analysis</h2>
                  <div className="timeline-chart">
                    <div className="chart-container">
                      <div className="chart-axis">
                        <div className="y-axis frequency-axis">
                          <span className="axis-label">Frequency</span>
                        </div>
                        <div className="y-axis amount-axis">
                          <span className="axis-label">Amount ($)</span>
                        </div>
                      </div>
                      <div className="chart-content">
                        {/* Timeline chart with gradient fill */}
                        <svg width="100%" height="100%">
                          <defs>
                            <linearGradient id="frequencyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="#00F2FE" stopOpacity="0.8" />
                              <stop offset="100%" stopColor="#00F2FE" stopOpacity="0.2" />
                            </linearGradient>
                            <linearGradient id="amountGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" stopColor="#FFC107" stopOpacity="0.8" />
                              <stop offset="100%" stopColor="#FFC107" stopOpacity="0.2" />
                            </linearGradient>
                          </defs>
                          {/* Frequency line */}
                          <path
                            d={`M ${selectedPattern.timelineData.map((point, index) => 
                              `${(index / (selectedPattern.timelineData.length - 1)) * 100}%,${100 - (point.frequency / Math.max(...selectedPattern.timelineData.map(p => p.frequency))) * 100}`
                            ).join(' L ')}`}
                            fill="none"
                            stroke="#00F2FE"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                          {/* Amount line */}
                          <path
                            d={`M ${selectedPattern.timelineData.map((point, index) => 
                              `${(index / (selectedPattern.timelineData.length - 1)) * 100}%,${100 - (point.amount / Math.max(...selectedPattern.timelineData.map(p => p.amount))) * 100}`
                            ).join(' L ')}`}
                            fill="none"
                            stroke="#FFC107"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Details */}
                <div className="details-section">
                  <h2 className="section-title">{selectedPattern.name}</h2>
                  <p className="section-description">{selectedPattern.description}</p>
                  
                  <div className="pattern-metadata">
                    <div className="metadata-grid">
                      <div className="metadata-item">
                        <span className="metadata-label">Type</span>
                        <span className="metadata-value">{selectedPattern.type}</span>
                      </div>
                      <div className="metadata-item">
                        <span className="metadata-label">Severity</span>
                        <span className={`metadata-value severity ${getSeverityColor(selectedPattern.severity)}`}>
                          {selectedPattern.severity.charAt(0).toUpperCase() + selectedPattern.severity.slice(1)}
                        </span>
                      </div>
                      <div className="metadata-item">
                        <span className="metadata-label">Status</span>
                        <span className={`metadata-value status ${getStatusColor(selectedPattern.status)}`}>
                          {selectedPattern.status.charAt(0).toUpperCase() + selectedPattern.status.slice(1)}
                        </span>
                      </div>
                      <div className="metadata-item">
                        <span className="metadata-label">Occurrences</span>
                        <span className="metadata-value">{selectedPattern.occurrences}</span>
                      </div>
                      <div className="metadata-item">
                        <span className="metadata-label">Total Impact</span>
                        <span className="metadata-value">{selectedPattern.affectedAmount}</span>
                      </div>
                      <div className="metadata-item">
                        <span className="metadata-label">Avg. Amount</span>
                        <span className="metadata-value">{selectedPattern.metadata.avgAmount}</span>
                      </div>
                    </div>
                  </div>

                  <div className="affected-entities">
                    <h3 className="subsection-title">Affected Entities</h3>
                    <div className="entity-tag-cloud">
                      {selectedPattern.affectedEntities.map((entity, index) => (
                        <span
                          key={index}
                          className="entity-tag"
                          style={{
                            fontSize: `${14 + Math.random() * 6}px`,
                            opacity: 0.8 + Math.random() * 0.2
                          }}
                        >
                          {entity}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="action-buttons">
                    <button className="action-button outlined">
                      <i className="fas fa-filter"></i> Create Rule
                    </button>
                    <button className="action-button outlined">
                      <i className="fas fa-download"></i> Export
                    </button>
                    <button className="action-button outlined">
                      <i className="fas fa-share"></i> Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .patterns-dashboard {
          min-height: 100vh;
          padding: 2rem;
          background: linear-gradient(135deg, #0B0F14 0%, #121826 100%);
          color: var(--text-primary);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-glass);
        }

        .header-content {
          flex: 1;
        }

        .page-title {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          letter-spacing: -0.02em;
        }

        .page-subtitle {
          font-size: 1.125rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .view-controls {
          display: flex;
          gap: 0.5rem;
        }

        .view-button {
          padding: 0.75rem 1.5rem;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 8px;
          color: var(--text-secondary);
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .view-button:hover {
          background: var(--bg-glass-hover);
          border-color: rgba(255, 255, 255, 0.3);
          transform: translateY(-2px);
        }

        .view-button.active {
          background: var(--bg-glass-hover);
          border-color: var(--accent-cyan);
          color: var(--accent-cyan);
        }

        .filter-section {
          margin-bottom: 2rem;
        }

        .search-container {
          position: relative;
          margin-bottom: 1.5rem;
        }

        .search-container i {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-secondary);
        }

        .search-input {
          width: 100%;
          padding: 1rem 1rem 1rem 3rem;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          color: var(--text-primary);
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .search-input::placeholder {
          color: var(--text-secondary);
        }

        .search-input:focus {
          outline: none;
          background: var(--bg-glass-hover);
          border-color: var(--accent-cyan);
          box-shadow: 0 0 0 3px rgba(0, 242, 254, 0.1);
        }

        .filter-chips {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .chip-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .chip-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .chip-container {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .filter-chip {
          padding: 0.5rem 1rem;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 24px;
          color: var(--text-secondary);
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .filter-chip:hover {
          background: var(--bg-glass-hover);
          border-color: rgba(255, 255, 255, 0.3);
          transform: translateY(-2px);
        }

        .filter-chip.active {
          background: var(--bg-glass-hover);
          border-color: var(--accent-cyan);
          color: var(--accent-cyan);
        }

        .patterns-container {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .patterns-container.grid {
          grid-template-columns: repeat(3, 1fr);
        }

        .patterns-container.list {
          grid-template-columns: 1fr;
        }

        .pattern-card {
          background: var(--bg-glass);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          padding: 1.5rem;
          transition: all 0.3s ease;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .pattern-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, transparent 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .pattern-card:hover {
          background: var(--bg-glass-hover);
          border-color: var(--accent-cyan);
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 40px rgba(0, 242, 254, 0.15);
        }

        .pattern-card:hover::before {
          opacity: 1;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
          position: relative;
          z-index: 1;
        }

        .pattern-info {
          display: flex;
          gap: 1rem;
          flex: 1;
        }

        .pattern-icon {
          width: 48px;
          height: 48px;
          background: var(--bg-glass);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: var(--accent-cyan);
          font-size: 1.5rem;
        }

        .pattern-details {
          flex: 1;
        }

        .pattern-name {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 0.25rem;
        }

        .pattern-description {
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .pattern-status {
          position: relative;
        }

        .status-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: currentColor;
          position: absolute;
          top: 0;
          right: 0;
        }

        .status-dot.green {
          color: var(--accent-cyan);
        }

        .status-dot.orange {
          color: var(--accent-amber);
        }

        .status-dot.blue {
          color: var(--accent-blue);
        }

        .card-content {
          position: relative;
          z-index: 1;
        }

        .pattern-chart {
          height: 80px;
          margin-bottom: 1rem;
          position: relative;
        }

        .sparkline-chart {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 100%;
        }

        .sparkline-point {
          position: absolute;
          bottom: 0;
          width: 4px;
          background: var(--accent-cyan);
          border-radius: 2px;
          transition: all 0.3s ease;
        }

        .pattern-metrics {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .metric {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .metric-value {
          font-size: 1.5rem;
          font-weight: 700;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        .metric-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .pattern-severity {
          display: flex;
          justify-content: flex-end;
        }

        .severity-badge {
          padding: 0.25rem 0.75rem;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .severity-badge.red {
          background: rgba(239, 68, 68, 0.2);
          border-color: rgba(239, 68, 68, 0.4);
          color: var(--accent-red);
        }

        .severity-badge.orange {
          background: rgba(245, 158, 11, 0.2);
          border-color: rgba(245, 158, 11, 0.4);
          color: var(--accent-amber);
        }

        .severity-badge.yellow {
          background: rgba(250, 204, 21, 0.2);
          border-color: rgba(250, 204, 21, 0.4);
          color: var(--accent-yellow);
        }

        .severity-badge.blue {
          background: rgba(59, 130, 246, 0.2);
          border-color: rgba(59, 130, 246, 0.4);
          color: var(--accent-blue);
        }

        .pattern-modal {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: fadeIn 0.3s ease;
        }

        .modal-content {
          width: 90%;
          max-width: 1400px;
          max-height: 90vh;
          background: var(--bg-glass);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border: 1px solid var(--border-glass);
          border-radius: 24px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          animation: slideUp 0.3s ease;
        }

        .modal-header {
          padding: 1.5rem;
          border-bottom: 1px solid var(--border-glass);
          display: flex;
          justify-content: flex-end;
        }

        .close-button {
          width: 40px;
          height: 40px;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 8px;
          color: var(--text-secondary);
          font-size: 1.25rem;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .close-button:hover {
          background: var(--bg-glass-hover);
          border-color: var(--accent-cyan);
          transform: scale(1.1);
        }

        .modal-body {
          flex: 1;
          overflow-y: auto;
          padding: 2rem;
        }

        .expanded-view {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          height: 100%;
        }

        .section-title {
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 1rem;
        }

        .section-description {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .visualization-section {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .timeline-chart {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          padding: 1.5rem;
          height: 400px;
        }

        .chart-container {
          position: relative;
          height: 100%;
        }

        .chart-axis {
          position: absolute;
          top: 0;
          left: 0;
          bottom: 0;
          width: 100%;
          display: flex;
          justify-content: space-between;
          z-index: 1;
        }

        .y-axis {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1rem 0;
        }

        .frequency-axis {
          left: 0;
        }

        .amount-axis {
          right: 0;
        }

        .axis-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
          writing-mode: vertical-lr;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .chart-content {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 2rem;
        }

        .chart-content svg {
          width: 100%;
          height: 100%;
        }

        .details-section {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .pattern-metadata {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          padding: 1.5rem;
        }

        .metadata-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        .metadata-item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .metadata-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .metadata-value {
          font-size: 1rem;
          font-weight: 500;
        }

        .metadata-value.severity {
          font-weight: 600;
        }

        .metadata-value.status {
          font-weight: 600;
        }

        .affected-entities {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          padding: 1.5rem;
        }

        .subsection-title {
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: 1rem;
        }

        .entity-tag-cloud {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .entity-tag {
          padding: 0.5rem 1rem;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 24px;
          color: var(--text-secondary);
          font-weight: 500;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .entity-tag:hover {
          background: var(--bg-glass-hover);
          border-color: var(--accent-cyan);
          transform: translateY(-2px);
        }

        .action-buttons {
          display: flex;
          gap: 1rem;
          margin-top: auto;
        }

        .action-button {
          padding: 0.75rem 1.5rem;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 8px;
          color: var(--text-primary);
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex: 1;
        }

        .action-button:hover {
          background: var(--bg-glass-hover);
          border-color: var(--accent-cyan);
          transform: translateY(-2px);
        }

        .action-button.outlined {
          background: transparent;
          border: 1px solid var(--border-glass);
        }

        .action-button.outlined:hover {
          background: var(--bg-glass);
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @media (max-width: 1200px) {
          .patterns-container {
            grid-template-columns: repeat(2, 1fr);
          }

          .expanded-view {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        @media (max-width: 768px) {
          .patterns-dashboard {
            padding: 1rem;
          }

          .dashboard-header {
            flex-direction: column;
            gap: 1rem;
          }

          .page-title {
            font-size: 1.75rem;
          }

          .page-subtitle {
            font-size: 1rem;
          }

          .view-controls {
            width: 100%;
            justify-content: space-between;
          }

          .patterns-container {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .filter-chips {
            flex-direction: column;
            gap: 1rem;
          }

          .chip-group {
            width: 100%;
          }

          .modal-content {
            width: 95%;
            max-height: 95vh;
          }

          .modal-body {
            padding: 1rem;
          }

          .timeline-chart {
            height: 300px;
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Patterns;
