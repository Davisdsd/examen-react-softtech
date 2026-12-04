//tabulacionxd
function Footer() {
  //esto es el pie de la pagina
  var anio = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-5">
            <h3>SoftTech s.r.l.</h3>
            <p>
              Tecnología para la nueva generación. Venta de escáneres,
              impresoras y computadoras con soporte técnico especializado.
            </p>
          </div>
          <div className="col-sm-6 col-lg-3">
            <h4>Productos</h4>
            <ul>
              <li>Escáneres</li>
              <li>Impresoras</li>
              <li>Computadoras</li>
            </ul>
          </div>
          <div className="col-sm-6 col-lg-4">
            <h4>Contacto</h4>
            <ul>
              <li>Av. Principal #123, La Paz</li>
              <li>+591 700 00000</li>
              <li>ventas@softtech.com.bo</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © {anio} SoftTech s.r.l. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}

export default Footer
