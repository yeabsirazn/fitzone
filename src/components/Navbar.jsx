import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { isAdminLoggedIn } from '../utils/storage.js'

// List of menu links. We loop over it with .map() below.
const links = [
  { to: '/', label: 'Home' },
  { to: '/programs', label: 'Programs' },
  { to: '/trainers', label: 'Trainers' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function Navbar() {
  // true = mobile menu is open, false = closed
  const [menuOpen, setMenuOpen] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setIsAdmin(isAdminLoggedIn())
  }, [location])

  const toggleMenu = () => setMenuOpen(!menuOpen)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar">
      <nav className="container navbar-inner" aria-label="Main navigation">
        <Link to="/" className="logo" onClick={closeMenu}>
          Fit<span>Zone</span>
        </Link>

        {/* Hamburger button - only visible on small screens (see CSS) */}
        <button
          className={menuOpen ? 'hamburger open' : 'hamburger'}
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* The "open" class slides the menu in on mobile */}
        <div id="nav-menu" className={menuOpen ? 'nav-menu open' : 'nav-menu'}>
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.to}>
                {/* NavLink adds the "active" class to the current page link */}
                <NavLink to={link.to} end={link.to === '/'} onClick={closeMenu}>
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to={isAdmin ? "/admin" : "/admin/login"} onClick={closeMenu} className="admin-nav-link">
                {isAdmin ? "Admin Dashboard" : "Admin Login"}
              </NavLink>
            </li>
          </ul>
          <Link to="/pricing" className="btn btn-primary nav-cta" onClick={closeMenu}>
            Join Now
          </Link>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
