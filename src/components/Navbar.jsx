import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../styles/Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/book-tour', label: 'Book a Tour' },
    { to: '/admin', label: 'Admin' },
  ]

  function handleToggle() {
    setMenuOpen(prev => !prev)
  }

  function handleClose() {
    setMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo" onClick={handleClose}>
          <span className="logo-icon">☀️</span>
          <span className="logo-text">Sunshine <span>Preschool</span></span>
        </Link>

        <button className="hamburger" onClick={handleToggle} aria-label="Toggle menu">
          <span className={menuOpen ? 'bar open' : 'bar'}></span>
          <span className={menuOpen ? 'bar open' : 'bar'}></span>
          <span className={menuOpen ? 'bar open' : 'bar'}></span>
        </button>

        <ul className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          {navLinks.map(link => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={location.pathname === link.to ? 'active' : ''}
                onClick={handleClose}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/book-tour" className="nav-cta" onClick={handleClose}>
              Book Tour
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
