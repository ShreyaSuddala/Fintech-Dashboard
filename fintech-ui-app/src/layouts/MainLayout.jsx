import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

const MainLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isCrisisMode, setIsCrisisMode] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const toggleCrisisMode = () => {
    setIsCrisisMode(!isCrisisMode);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarOpen && !event.target.closest('.sidebar') && !event.target.closest('.sidebar-toggle')) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [sidebarOpen]);

  return (
    <div className="main-layout">
      <Header 
        toggleSidebar={toggleSidebar}
        isCrisisMode={isCrisisMode}
        toggleCrisisMode={toggleCrisisMode}
      />
      <Sidebar 
        isOpen={sidebarOpen}
        toggleSidebar={toggleSidebar}
      />
      <main className={`content ${sidebarOpen ? 'sidebar-open' : ''} ${isCrisisMode ? 'crisis-mode' : ''}`}>
        {children}
      </main>

      <style jsx>{`
        .main-layout {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          position: relative;
        }

        .content {
          flex: 1;
          margin-left: 280px;
          padding: 20px;
          transition: margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          overflow-y: auto;
          background: linear-gradient(135deg, #0B0F14 0%, #121826 100%);
        }

        .content.sidebar-open {
          margin-left: 280px;
        }

        .content.sidebar-closed {
          margin-left: 0;
        }

        .content.crisis-mode {
          background: linear-gradient(135deg, #121826 0%, #1a0a0a 100%);
        }

        @media (max-width: 768px) {
          .content {
            margin-left: 0;
          }

          .content.sidebar-open {
            margin-left: 0;
            pointer-events: none;
          }

          .content.sidebar-open::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);
            z-index: 999;
            pointer-events: auto;
          }
        }

        /* Custom Scrollbar */
        .content::-webkit-scrollbar {
          width: 8px;
        }

        .content::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }

        .content::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 4px;
        }

        .content::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </div>
  );
};

export default MainLayout;
