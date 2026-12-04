import { Link, useLocation } from 'react-router-dom'

function Venta() {
  const location = useLocation()
  const venta = location.state || {}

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
              <strong>Precio:</strong> Bs.{' '}
              {Number(venta.precio || 0).toLocaleString('es-BO')}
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
