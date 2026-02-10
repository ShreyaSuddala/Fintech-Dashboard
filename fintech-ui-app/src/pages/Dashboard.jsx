import React, { useState, useEffect } from 'react';
import { 
  getFraudStatistics, 
  getAnomalyCases, 
  getTransactionClusters,
  getTimeBasedSpikes,
  getGeographicAnomalies,
  getMerchantPatterns,
  getAuditLog,
  getTimelineData
} from '../services/apiService';

const Dashboard = () => {
  const [statistics, setStatistics] = useState(null);
  const [anomalyCases, setAnomalyCases] = useState(null);
  const [transactionClusters, setTransactionClusters] = useState(null);
  const [timeBasedSpikes, setTimeBasedSpikes] = useState(null);
  const [geographicAnomalies, setGeographicAnomalies] = useState(null);
  const [merchantPatterns, setMerchantPatterns] = useState(null);
  const [auditLog, setAuditLog] = useState(null);
  const [timelineData, setTimelineData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTimelineIndex, setSelectedTimelineIndex] = useState(null);
  const [selectedPattern, setSelectedPattern] = useState(null);
  const [isCrisisMode, setIsCrisisMode] = useState(false);
  const [timelinePlaying, setTimelinePlaying] = useState(false);
  const [crisisReason, setCrisisReason] = useState('');
  const [crisisStartTime, setCrisisStartTime] = useState(null);
  const [incidentTimer, setIncidentTimer] = useState('00:00');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          statsData, 
          casesData, 
          clustersData, 
          spikesData, 
          geoData, 
          merchantData, 
          auditData, 
          timelineData
        ] = await Promise.all([
          getFraudStatistics(),
          getAnomalyCases(),
          getTransactionClusters(),
          getTimeBasedSpikes(),
          getGeographicAnomalies(),
          getMerchantPatterns(),
          getAuditLog(),
          getTimelineData()
        ]);
        
        setStatistics(statsData);
        setAnomalyCases(casesData);
        setTransactionClusters(clustersData);
        setTimeBasedSpikes(spikesData);
        setGeographicAnomalies(geoData);
        setMerchantPatterns(merchantData);
        setAuditLog(auditData);
        setTimelineData(timelineData);
      } catch (error) {
        console.error('Error fetching fraud dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    let timer;
    if (isCrisisMode && crisisStartTime) {
      timer = setInterval(() => {
        const now = new Date();
        const diff = Math.floor((now - crisisStartTime) / 1000);
        const minutes = Math.floor(diff / 60).toString().padStart(2, '0');
        const seconds = (diff % 60).toString().padStart(2, '0');
        setIncidentTimer(`${minutes}:${seconds}`);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isCrisisMode, crisisStartTime]);

  const handleTimelineSelect = (index) => {
    setSelectedTimelineIndex(index);
  };

  const handlePatternSelect = (pattern) => {
    setSelectedPattern(pattern);
  };

  const toggleCrisisMode = () => {
    if (isCrisisMode) {
      setIsCrisisMode(false);
      setCrisisReason('');
      setCrisisStartTime(null);
      setIncidentTimer('00:00');
    } else {
      setIsCrisisMode(true);
      setCrisisStartTime(new Date());
      setIncidentTimer('00:00');
    }
  };

  const toggleTimelinePlay = () => {
    setTimelinePlaying(!timelinePlaying);
  };

  const handlePatternTabChange = (tab) => {
    console.log('Tab changed to:', tab);
  };

  const handleCrisisReasonChange = (reason) => {
    setCrisisReason(reason);
  };

  const handleCrisisAction = (action) => {
    console.log(`Crisis action: ${action}`);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading Transaction Anomaly Command Center...</div>
      </div>
    );
  }

  if (isCrisisMode) {
    const highSeverityCases = anomalyCases.filter(caseItem => 
      caseItem.severity === 'Critical' || caseItem.severity === 'High'
    );

    return (
      <div className="dashboard crisis-mode-active">
        <div className="crisis-header glass-panel">
          <div className="crisis-header-left">
            <div className="crisis-title">
              <span className="crisis-icon">
                <i className="fas fa-exclamation-triangle"></i>
              </span>
              <span>Crisis Mode</span>
            </div>
            <div className="crisis-status">
              <div className="status-dot critical"></div>
              <span>High Risk Alert</span>
              <span className="timer">{incidentTimer}</span>
            </div>
          </div>
          <div className="crisis-header-right">
            <div className="crisis-controls">
              <select 
                className="crisis-reason"
                value={crisisReason}
                onChange={(e) => handleCrisisReasonChange(e.target.value)}
                placeholder="Select reason for activation"
              >
                <option value="">Select reason...</option>
                <option value="rapid-spikes">Rapid Velocity Spikes</option>
                <option value="cross-border">Cross-Border Risk</option>
                <option value="multiple-patterns">Multiple High-Risk Patterns</option>
                <option value="system-warning">System Warning</option>
                <option value="other">Other</option>
              </select>
              <button 
                className="btn-primary"
                onClick={toggleCrisisMode}
              >
                Exit Crisis Mode
              </button>
            </div>
          </div>
        </div>

        <div className="command-center">
          <div className="risk-overview glass-panel">
            <h2>Global Risk Score</h2>
            <div className="risk-score critical">92/100</div>
            <div className="risk-metric">
              <span className="metric-label">High Severity Patterns</span>
              <span className="metric-value">{highSeverityCases.length}</span>
            </div>
            <div className="risk-metric">
              <span className="metric-label">Active Transactions</span>
              <span className="metric-value">1,234</span>
            </div>
            <div className="risk-metric">
              <span className="metric-label">Velocity Spike</span>
              <span className="metric-value">+245%</span>
            </div>
          </div>

          <div className="active-patterns glass-panel">
            <h2>Active High-Severity Patterns</h2>
            <div className="patterns-list">
              {highSeverityCases.map((caseItem) => (
                <div 
                  key={caseItem.id} 
                  className="pattern-item critical"
                  onClick={() => handlePatternSelect(caseItem)}
                >
                  <div className="pattern-info">
                    <div className="pattern-header">
                      <h3>{caseItem.pattern}</h3>
                      <span className="risk-badge critical">Critical</span>
                    </div>
                    <p>Customer: {caseItem.customerName} ({caseItem.customerId})</p>
                    <p>Case: {caseItem.caseId}</p>
                    <div className="pattern-details">
                      <span>{caseItem.transactionsCount} txns</span>
                      <span>{caseItem.totalAmount}</span>
                    </div>
                  </div>
                  <div className="pattern-actions">
                    <button 
                      className="btn-primary"
                      onClick={() => handleCrisisAction('escalate')}
                    >
                      Escalate
                    </button>
                    <button 
                      className="btn-secondary"
                      onClick={() => handleCrisisAction('freeze')}
                    >
                      Freeze Account
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="live-stream glass-panel">
            <h2>Live Transaction Flow</h2>
            <div className="transaction-list">
              {highSeverityCases.slice(0, 3).map((caseItem) => (
                <div 
                  key={caseItem.id} 
                  className="transaction-item critical"
                  onClick={() => handlePatternSelect(caseItem)}
                >
                  <div className="transaction-info">
                    <span className="transaction-pattern">{caseItem.pattern}</span>
                    <span className="transaction-score">{caseItem.riskScore}/100</span>
                  </div>
                  <div className="transaction-details">
                    <small>{caseItem.customerName} | {caseItem.transactionsCount} txns</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="timeline-scrubber glass-panel">
            <h2>Timeline Scrubber</h2>
            <div className="timeline-container">
              <div className="timeline-bar">
                <div className="timeline-progress" style={{ width: '100%' }}></div>
              </div>
              <div className="timeline-markers">
                <span>00:00</span>
                <span>04:00</span>
                <span>08:00</span>
                <span>12:00</span>
                <span>16:00</span>
                <span>20:00</span>
                <span>24:00</span>
              </div>
              <div className="timeline-controls">
                <span className="timeline-locked">Real-Time Locked</span>
              </div>
            </div>
          </div>

          <div className="geo-view glass-panel">
            <h2>Geo Risk Map</h2>
            <div className="geo-map">
              <div>Interactive Map Placeholder</div>
            </div>
            <div style={{ marginTop: '16px', fontSize: '12px', color: 'var(--text-secondary)' }}>
              Showing 8 critical geographic anomalies
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="command-center">
        <div className="risk-overview glass-panel">
          <h2>
            <i className="fas fa-target"></i>
            Risk Overview
          </h2>
          <div className="risk-score">{statistics.totalAnomalies}</div>
          <div className="risk-metric">
            <span className="metric-label">Global Anomaly Score</span>
            <span className="metric-value">87/100</span>
          </div>
          <div className="risk-metric">
            <span className="metric-label">Active Patterns</span>
            <span className="metric-value">{anomalyCases.length}</span>
          </div>
          <div className="risk-metric">
            <span className="metric-label">New Anomalies (15m)</span>
            <span className="metric-value">{statistics.newCasesToday}</span>
          </div>
          <div className="risk-metric">
            <span className="metric-label">Escalations Pending</span>
            <span className="metric-value">3</span>
          </div>
        </div>

        <div className="live-stream glass-panel">
          <h2>
            <i className="fas fa-play"></i>
            Live Transaction Stream
          </h2>
          <div className="transaction-list">
            {anomalyCases.slice(0, 5).map((caseItem) => (
              <div 
                key={caseItem.id} 
                className="transaction-item"
                onClick={() => handlePatternSelect(caseItem)}
              >
                <div className="transaction-info">
                  <span className="transaction-pattern">{caseItem.pattern}</span>
                  <span className="transaction-score">{caseItem.riskScore}/100</span>
                </div>
                <div className="transaction-details">
                  <small>{caseItem.customerName} | {caseItem.transactionsCount} txns</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pattern-radar glass-panel">
          <h2>
            <i className="fas fa-bullseye"></i>
            Pattern Radar
          </h2>
          <div className="radar-container">
            {[1, 2, 3, 4, 5, 6].map((index) => (
              <div key={index} className="pattern-slice"></div>
            ))}
            <div className="radar-center">
              <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--accent-cyan)' }}>
                6 Active
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Patterns</div>
            </div>
          </div>
          <div className="radar-legend">
            <div style={{ display: 'flex', alignItems: 'center', marginTop: '16px', fontSize: '12px', color: 'var(--text-primary)' }}>
                <div style={{ width: '8px', height: '8px', backgroundColor: 'var(--accent-cyan)', borderRadius: '50%', marginRight: '8px' }}></div>
                <span>Velocity Spikes</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', marginTop: '8px', fontSize: '12px', color: 'var(--text-primary)' }}>
                <div style={{ width: '8px', height: '8px', backgroundColor: 'var(--accent-purple)', borderRadius: '50%', marginRight: '8px' }}></div>
                <span>Impossible Travel</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', marginTop: '8px', fontSize: '12px', color: 'var(--text-primary)' }}>
                <div style={{ width: '8px', height: '8px', backgroundColor: 'var(--accent-amber)', borderRadius: '50%', marginRight: '8px' }}></div>
                <span>Merchant Concentration</span>
              </div>
          </div>
        </div>

        <div className="timeline-scrubber glass-panel">
          <h2>
            <i className="fas fa-clock"></i>
            Timeline Scrubber
          </h2>
          <div className="timeline-container">
            <div className="timeline-bar">
              <div className="timeline-progress"></div>
            </div>
            <div className="timeline-markers">
              <span>00:00</span>
              <span>04:00</span>
              <span>08:00</span>
              <span>12:00</span>
              <span>16:00</span>
              <span>20:00</span>
              <span>24:00</span>
            </div>
            <div className="timeline-controls">
              <button 
                className={`timeline-button ${timelinePlaying ? 'active' : ''}`}
                onClick={toggleTimelinePlay}
              >
                {timelinePlaying ? '⏸ Pause' : '▶ Play'}
              </button>
              <button className="timeline-button" onClick={() => setSelectedTimelineIndex(null)}>
                ⏮ Reset
              </button>
              <button className="timeline-button">⏪ Step Back</button>
              <button className="timeline-button">⏩ Step Forward</button>
              <select className="timeline-button" style={{ appearance: 'none' }}>
                <option>5m</option>
                <option>1h</option>
                <option selected>1d</option>
              </select>
            </div>
          </div>
        </div>

        <div className="geo-view glass-panel">
          <h2>
            <i className="fas fa-map-marked-alt"></i>
            Geo Anomaly View
          </h2>
          <div className="geo-map">
            <div>Interactive Map Placeholder</div>
          </div>
          <div style={{ marginTop: '16px', fontSize: '12px', color: 'var(--text-secondary)' }}>
            Showing 12 active geographic anomalies
          </div>
        </div>

        <div className="merchant-graph glass-panel">
          <h2>
            <i className="fas fa-chart-bar"></i>
            Merchant Pattern Graph
          </h2>
          <div className="graph-container">
            <div>Network Graph Placeholder</div>
          </div>
          <div style={{ marginTop: '16px', fontSize: '12px', color: 'var(--text-secondary)' }}>
            Detecting sudden merchant concentration spikes
          </div>
        </div>

        <div className="spike-heatmap glass-panel">
          <h2>
            <i className="fas fa-chart-line"></i>
            Spike Heatmap
          </h2>
          <div className="heatmap-container">
            <div>Heatmap Placeholder</div>
          </div>
          <div style={{ marginTop: '16px', fontSize: '12px', color: 'var(--text-secondary)' }}>
            Analyzing transaction spikes by channel
          </div>
        </div>
      </div>

      {selectedPattern && (
        <div className="pattern-detail">
          <div className="pattern-detail-content">
            <div className="pattern-detail-header">
              <h2>{selectedPattern.pattern}</h2>
              <button className="close-button" onClick={() => setSelectedPattern(null)}>
                ✕ Close
              </button>
            </div>

            <div className="pattern-tabs">
              <button 
                className="tab-button active" 
                onClick={() => handlePatternTabChange('overview')}
              >
                Overview
              </button>
              <button 
                className="tab-button" 
                onClick={() => handlePatternTabChange('timeline')}
              >
                Timeline
              </button>
              <button 
                className="tab-button" 
                onClick={() => handlePatternTabChange('entities')}
              >
                Affected Entities
              </button>
              <button 
                className="tab-button" 
                onClick={() => handlePatternTabChange('explainability')}
              >
                Explainability
              </button>
            </div>

            <div className="tab-content active">
              <div className="pattern-metrics">
                <div className="metric-card">
                  <div className="metric-title">Risk Score</div>
                  <div className="metric-value-large">{selectedPattern.riskScore}/100</div>
                </div>
                <div className="metric-card">
                  <div className="metric-title">Severity</div>
                  <div className="metric-value-large">{selectedPattern.severity}</div>
                </div>
                <div className="metric-card">
                  <div className="metric-title">Transactions</div>
                  <div className="metric-value-large">{selectedPattern.transactionsCount}</div>
                </div>
                <div className="metric-card">
                  <div className="metric-title">Total Amount</div>
                  <div className="metric-value-large">{selectedPattern.totalAmount}</div>
                </div>
              </div>

              <div className="pattern-info">
                <h3>Pattern Details</h3>
                <p>Customer: {selectedPattern.customerName} ({selectedPattern.customerId})</p>
                <p>Case ID: {selectedPattern.caseId}</p>
                <p>Created: {selectedPattern.createdAt}</p>
                <p>Last Updated: {selectedPattern.lastUpdated}</p>
              </div>

              <div className="pattern-actions">
                <button className="btn-primary">Investigate Case</button>
                <button className="btn-secondary">Escalate</button>
                <button className="btn-secondary">Add Note</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
