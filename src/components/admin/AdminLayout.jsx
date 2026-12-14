import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar.jsx';

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="admin-layout">
      <AdminSidebar isOpen={sidebarOpen} closeMenu={closeSidebar} />
      <div className="admin-main">
        <header className="admin-header">
          <button
            type="button"
            className="hamburger admin-hamburger"
            onClick={toggleSidebar}
            aria-label="Open admin navigation"
            aria-expanded={sidebarOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <h2>Admin Dashboard</h2>
          <div className="admin-profile">Admin ▼</div>
        </header>
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
