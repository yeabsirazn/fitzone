import { NavLink, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';

function AdminSidebar({ isOpen, closeMenu }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await authService.logout().catch(() => {});
    navigate('/admin/login');
  };

  return (
    <aside className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="admin-sidebar-header">
        <h2>FitZone Admin</h2>
        <button type="button" className="close-btn mobile-only" onClick={closeMenu} aria-label="Close admin navigation">✕</button>
      </div>
      <nav className="admin-nav">
        <NavLink to="/admin" end onClick={closeMenu}>📊 Dashboard</NavLink>
        <NavLink to="/admin/programs" onClick={closeMenu}>🏋 Programs</NavLink>
        <NavLink to="/admin/trainers" onClick={closeMenu}>👨‍🏫 Trainers</NavLink>
        <NavLink to="/admin/members" onClick={closeMenu}>👥 Members</NavLink>
        <NavLink to="/admin/messages" onClick={closeMenu}>💬 Messages</NavLink>
        <NavLink to="/admin/settings" onClick={closeMenu}>⚙ Settings</NavLink>
      </nav>
      <div className="admin-sidebar-footer">
        <button className="btn btn-dark btn-block" onClick={handleLogout}>🚪 Logout</button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
