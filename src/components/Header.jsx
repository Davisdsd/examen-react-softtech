//tabulacionxd
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { logo } from '../assets/images.js'

//esto es el menu de arriba
function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const ubicacion = useLocation()
  var estaEnInicio = ubicacion.pathname === '/'

  function cerrarMenu() {
    setMenuAbierto(false)
  }

  function abrirMenu() {
    setMenuAbierto(!menuAbierto)
  }

  return (
    <header className="site-header">
      <div className="container d-flex align-items-center justify-content-between">
        <Link to="/" className="brand-link" onClick={cerrarMenu}>
          <img src={logo} alt="SoftTech" className="brand-logo" />
        </Link>

        {/* esto es para el celular xd */}
        <button
          type="button"
          className="menu-toggle d-md-none"
          aria-label="Abrir menú"
          aria-expanded={menuAbierto}
          onClick={abrirMenu}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={'site-nav ' + (menuAbierto ? 'is-open' : '')}>
          {estaEnInicio ? (
            <>
              <a href="#escaneres" onClick={cerrarMenu}>
                Escáneres
              </a>
              <a href="#impresoras" onClick={cerrarMenu}>
                Impresoras
              </a>
              <a href="#computadoras" onClick={cerrarMenu}>
                Computadoras
              </a>
            </>
          ) : (
            <Link to="/" onClick={cerrarMenu}>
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
