
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { authService } from '../services/authService';

const links = [
  { to: '/', label: 'Home' },
  { to: '/programs', label: 'Programs' },
  { to: '/trainers', label: 'Trainers' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Subscribe to route changes so the Navbar rerenders after navigation.
  useLocation();

  useEffect(() => {
    let active = true;
    authService.me()
      .then(() => active && setIsAdmin(true))
      .catch(() => active && setIsAdmin(false));
    return () => { active = false; };
  }, []);

  const toggleMenu = () => setMenuOpen((open) => !open);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <nav className="container navbar-inner" aria-label="Main navigation">
        <Link to="/" className="logo" onClick={closeMenu}>
          Fit<span>Zone</span>
        </Link>

        <button
          className={menuOpen ? 'hamburger open' : 'hamburger'}
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          type="button"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div
          id="nav-menu"
          className={menuOpen ? 'nav-menu open' : 'nav-menu'}
        >
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  onClick={closeMenu}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}

            <li>
              <NavLink
                to={isAdmin ? '/admin' : '/admin/login'}
                onClick={closeMenu}
                className="admin-nav-link"
              >
                {isAdmin ? 'Admin Dashboard' : 'Admin Login'}
              </NavLink>
            </li>
          </ul>

          <Link
            to="/pricing"
            className="btn btn-primary nav-cta"
            onClick={closeMenu}
          >
            Join Now
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
