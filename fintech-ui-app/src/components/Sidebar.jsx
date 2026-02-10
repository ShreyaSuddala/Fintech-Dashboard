import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const menuItems = [
    { icon: 'fas fa-compass', label: 'Command Center', path: '/' },
    { icon: 'fas fa-brain', label: 'Patterns', path: '/patterns' },
    { icon: 'fas fa-globe', label: 'Geo View', path: '/geo-view' },
    { icon: 'fas fa-clock', label: 'Timeline Replay', path: '/timeline' },
    { icon: 'fas fa-chart-line', label: 'Spikes & Trends', path: '/spikes' },
    { icon: 'fas fa-folder', label: 'Cases', path: '/cases' },
    { icon: 'fas fa-cogs', label: 'Models & Rules', path: '/models' },
    { icon: 'fas fa-file-alt', label: 'Audit Log', path: '/audit' }
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
      <div className="sidebar-content">
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">
              <i className="fas fa-shield-alt"></i>
            </div>
            <span className="logo-text">FraudOps</span>
          </div>
          <button 
            className="sidebar-close" 
            onClick={toggleSidebar}
          >
            ✕
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section">
            <h3 className="nav-section-title">Analyst Navigation</h3>
            <ul className="nav-list">
              {menuItems.map((item, index) => (
                <li key={index} className="nav-item">
                  <NavLink
                    to={item.path}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  >
                    <span className="nav-icon">
                      <i className={item.icon}></i>
                    </span>
                    <span className="nav-label">{item.label}</span>
                    <span className="nav-badge"></span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="system-status">
            <div className="status-header">
              <i className="fas fa-server"></i>
              <span>System Status</span>
            </div>
            <div className="status-details">
              <div className="status-item">
                <span className="status-label">Version</span>
                <span className="status-value">2.4.1</span>
              </div>
              <div className="status-item">
                <span className="status-label">Uptime</span>
                <span className="status-value">14d 8h</span>
              </div>
              <div className="status-item">
                <span className="status-label">API Status</span>
                <span className="status-value status-active">Active</span>
              </div>
            </div>
          </div>
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="user-avatar">
              <i className="fas fa-user-tie"></i>
            </div>
            <div className="user-info">
              <div className="user-name">Fraud Analyst</div>
              <div className="user-role">Senior Investigator</div>
            </div>
          </div>
          <div className="status-indicator">
            <div className="status-dot"></div>
            <span className="status-text">Online</span>
          </div>
        </div>
      </div>

      {/* Sidebar Styles - Black Glassy Theme */}
      <style jsx>{`
        .sidebar {
          position: fixed;
          top: 0;
          left: -280px;
          width: 280px;
          height: 100vh;
          background: rgba(15, 23, 42, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-right: 1px solid var(--border-glass);
          transition: left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 1000;
          box-shadow: 10px 0 30px rgba(0, 0, 0, 0.7);
        }

        .sidebar.open {
          left: 0;
        }

        .sidebar-content {
          display: flex;
          flex-direction: column;
          height: 100%;
          padding: 24px 20px;
        }

        .sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--border-glass);
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-icon {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-glass);
          border-radius: 10px;
          color: var(--accent-cyan);
          font-size: 20px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        }

        .logo-text {
          font-size: 22px;
          font-weight: 700;
          color: var(--text-primary);
          letter-spacing: -0.5px;
        }

        .sidebar-close {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          color: var(--text-secondary);
          padding: 8px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 18px;
          transition: all 0.3s ease;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .sidebar-close:hover {
          background: var(--bg-glass-hover);
          border-color: rgba(0, 242, 254, 0.4);
          transform: rotate(90deg);
        }

        .sidebar-nav {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .nav-section {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .nav-section-title {
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: var(--text-deemphasized);
          padding: 0 8px;
          margin-bottom: 4px;
        }

        .nav-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .nav-item {
          display: flex;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 16px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid transparent;
          border-radius: 12px;
          color: var(--text-secondary);
          text-decoration: none;
          transition: all 0.3s ease;
          font-size: 14px;
          font-weight: 500;
          flex: 1;
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }

        .nav-link:hover {
          background: var(--bg-glass);
          border-color: rgba(0, 242, 254, 0.3);
          color: var(--text-primary);
          transform: translateX(4px);
        }

        .nav-link.active {
          background: rgba(0, 242, 254, 0.1);
          border-color: rgba(0, 242, 254, 0.4);
          color: var(--accent-cyan);
          box-shadow: 0 4px 15px rgba(0, 242, 254, 0.15);
        }

        .nav-icon {
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-size: 16px;
        }

        .nav-label {
          flex: 1;
          text-align: left;
        }

        .nav-badge {
          background: var(--accent-red);
          color: white;
          font-size: 10px;
          font-weight: 600;
          padding: 2px 6px;
          border-radius: 8px;
          min-width: 16px;
          text-align: center;
          display: inline-block;
        }

        .system-status {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          padding: 16px;
          margin-top: 16px;
        }

        .status-header {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 12px;
        }

        .status-details {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .status-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 11px;
        }

        .status-label {
          color: var(--text-secondary);
        }

        .status-value {
          color: var(--text-primary);
          font-weight: 500;
        }

        .status-active {
          color: var(--accent-cyan);
        }

        .sidebar-footer {
          margin-top: auto;
          padding-top: 20px;
          border-top: 1px solid var(--border-glass);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          background: var(--bg-glass);
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .user-profile:hover {
          background: var(--bg-glass-hover);
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--bg-glass);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-cyan);
          font-size: 18px;
        }

        .user-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .user-name {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
        }

        .user-role {
          font-size: 12px;
          color: var(--text-deemphasized);
        }

        .status-indicator {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: var(--text-secondary);
          padding: 8px 12px;
          background: rgba(0, 242, 254, 0.1);
          border-radius: 8px;
          border: 1px solid rgba(0, 242, 254, 0.2);
        }

        .status-dot {
          width: 8px;
          height: 8px;
          background: var(--accent-cyan);
          border-radius: 50%;
          animation: pulse 2s infinite;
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

        .status-text {
          font-weight: 500;
        }

        @media (min-width: 768px) {
          .sidebar {
            left: 0;
          }

          .sidebar.open {
            left: 0;
          }

          .sidebar-close {
            display: none;
          }
        }

        @media (max-width: 767px) {
          .sidebar {
            width: 260px;
          }
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;
