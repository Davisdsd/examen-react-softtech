import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { logo } from '../assets/images.js'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container d-flex align-items-center justify-content-between">
        <Link to="/" className="brand-link" onClick={closeMenu}>
          <img src={logo} alt="SoftTech" className="brand-logo" />
        </Link>

        <button
          type="button"
          className="menu-toggle d-md-none"
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`}>
          {isHome ? (
            <>
              <a href="#escaneres" onClick={closeMenu}>
                Escáneres
              </a>
              <a href="#impresoras" onClick={closeMenu}>
                Impresoras
              </a>
              <a href="#computadoras" onClick={closeMenu}>
                Computadoras
              </a>
            </>
          ) : (
            <Link to="/" onClick={closeMenu}>
              Inicio
            </Link>
          )}
          <span className="nav-contact">+591 700 00000</span>
        </nav>
      </div>
    </header>
  )
}

export default Header
