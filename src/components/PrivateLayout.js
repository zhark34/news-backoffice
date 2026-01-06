import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import SidebarAdmin from './Navbar';
import '../styles/PrivateLayout.css';

const PrivateLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        className="mobile-menu-btn"
        onClick={toggleSidebar}
        aria-label="Toggle menu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Overlay for mobile */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'show' : ''}`}
        onClick={closeSidebar}
      />

      <div className="layout-container">
        <div className={`sidebar-wrapper ${sidebarOpen ? 'show' : ''}`}>
          <SidebarAdmin />
        </div>

        <main className="main-content">
          <div className="container-padding">
            <Outlet />
          </div>
        </main>
      </div>
    </>
  );
};

export default PrivateLayout;