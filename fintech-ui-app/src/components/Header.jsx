import React from 'react';
import { getUserData } from '../services/apiService';

const Header = ({ toggleSidebar, isCrisisMode, toggleCrisisMode }) => {
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await getUserData();
        setUser(data);
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <button 
            className="sidebar-toggle"
            onClick={toggleSidebar}
          >
            ☰ Menu
          </button>
          <div className="scope-selector">
            <select className="scope-dropdown">
              <option>All Transactions</option>
              <option>Cards</option>
              <option>Wires</option>
              <option>RTP</option>
              <option>Crypto</option>
            </select>
            <select className="region-dropdown">
              <option>Global</option>
              <option>North America</option>
              <option>Europe</option>
              <option>APAC</option>
            </select>
          </div>
        </div>

        <div className="header-center">
          <div className="live-status">
            <div className={`status-pulse ${isCrisisMode ? 'crisis' : 'normal'}`}></div>
            <span className="status-text">
              Streaming: 14,238 tx/min
            </span>
          </div>
        </div>

        <div className="header-right">
          <button 
            className={`crisis-toggle ${isCrisisMode ? 'active' : ''}`}
            onClick={toggleCrisisMode}
          >
            ⚠️ {isCrisisMode ? 'Crisis Mode' : 'Enable Crisis Mode'}
          </button>
          <div className="user-profile">
            {loading ? (
              <div className="loading-user">Loading...</div>
            ) : user ? (
              <>
                <div className="user-info">
                  <div className="user-name">{user.name}</div>
                  <div className="user-role">{user.role}</div>
                </div>
                <div className="user-avatar">
                  <img src={user.avatar} alt={user.name} />
                </div>
              </>
            ) : (
              <div className="user-not-found">User not found</div>
            )}
          </div>
        </div>
      </div>

      {/* Header Styles */}
      <style jsx>{`
        .header {
          background: var(--bg-glass);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border-glass);
          padding: 16px 24px;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          max-width: 1920px;
        }

        .header-left,
        .header-center,
        .header-right {
          display: flex;
          align-items: center;
        }

        .header-left {
          gap: 20px;
        }

        .sidebar-toggle {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          color: var(--text-primary);
          padding: 8px 16px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          transition: all 0.3s ease;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .sidebar-toggle:hover {
          background: var(--bg-glass-hover);
          border-color: rgba(0, 242, 254, 0.4);
        }

        .scope-selector {
          display: flex;
          gap: 12px;
        }

        .scope-dropdown,
        .region-dropdown {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          color: var(--text-primary);
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 14px;
          cursor: pointer;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .scope-dropdown:focus,
        .region-dropdown:focus {
          outline: none;
          border-color: rgba(0, 242, 254, 0.4);
          box-shadow: 0 0 0 2px rgba(0, 242, 254, 0.1);
        }

        .header-center {
          flex: 1;
          justify-content: center;
        }

        .live-status {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 16px;
          background: var(--bg-glass);
          border-radius: 8px;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .status-pulse {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        .status-pulse.normal {
          background: var(--accent-cyan);
          animation: pulse 2s infinite;
        }

        .status-pulse.crisis {
          background: var(--accent-amber);
          animation: pulse 1s infinite;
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
          color: var(--text-secondary);
          font-size: 14px;
        }

        .header-right {
          gap: 16px;
        }

        .crisis-toggle {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          color: var(--text-primary);
          padding: 8px 16px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          transition: all 0.3s ease;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .crisis-toggle:hover {
          background: var(--bg-glass-hover);
          border-color: rgba(0, 242, 254, 0.4);
        }

        .crisis-toggle.active {
          background: rgba(244, 67, 54, 0.2);
          border-color: rgba(244, 67, 54, 0.4);
          color: var(--accent-red);
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 16px;
          background: var(--bg-glass);
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .user-profile:hover {
          background: var(--bg-glass-hover);
        }

        .user-info {
          display: flex;
          flex-direction: column;
        }

        .user-name {
          color: var(--text-primary);
          font-weight: 600;
          font-size: 14px;
        }

        .user-role {
          color: var(--text-secondary);
          font-size: 12px;
        }

        .user-avatar img {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.2);
        }

        .loading-user,
        .user-not-found {
          color: var(--text-secondary);
          font-size: 14px;
        }

        @media (max-width: 768px) {
          .header {
            padding: 16px;
            height: auto;
          }

          .header-content {
            flex-direction: column;
            gap: 16px;
          }

          .header-left,
          .header-center,
          .header-right {
            width: 100%;
            justify-content: center;
          }

          .scope-selector {
            flex-direction: column;
            width: 100%;
          }

          .scope-dropdown,
          .region-dropdown {
            width: 100%;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
