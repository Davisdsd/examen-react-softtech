//t//tabulacionxd
import { Link, useLocation } from 'react-router-dom'

//aqui muestro la venta que se hizo
function Venta() {
  //recibo los datos de la pagina de comprar
  const ubicacion = useLocation()
  var venta = ubicacion.state

  if (!venta) {
    venta = {}
  }

  //esto es para que el precio se vea con separadores xd
  var precio = Number(venta.precio || 0)
  var precioTexto = precio.toLocaleString('es-BO')

  return (
    <section className="sale-page">
      <div className="container">
        <div className="sale-card">
          <div className="sale-header">Sistema integrado SoftTech s.r.l.</div>

          <div className="sale-body">
            <h1>Venta realizada con éxito</h1>

            <p className="sale-line">
              <strong>Cliente:</strong> {venta.nombre || '—'}
            </p>
            <p className="sale-line">
              <strong>Producto:</strong> {venta.producto || '—'}
            </p>
            <p className="sale-line">
              <strong>Precio:</strong> Bs. {precioTexto}
            </p>

            <div className="sale-extra">
              <p>
                <strong>Fecha:</strong> {venta.fecha || '—'}
              </p>
              <p>
                <strong>Hora:</strong> {venta.hora || '—'}
              </p>
              <p>
                <strong>Vendedor:</strong> {venta.vendedor || '—'}
              </p>
              <p>
                <strong>Observaciones:</strong> {venta.observaciones || 'Ninguno'}
              </p>
            </div>

            <Link to="/" className="sale-back-link">
              Volver a la página principal
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Venta
