import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

function Comprar() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const [form, setForm] = useState({
    nombre: '',
    producto: searchParams.get('producto') || '',
    precio: searchParams.get('precio') || '',
    fecha: new Date().toISOString().slice(0, 10),
    hora: new Date().toTimeString().slice(0, 5),
    vendedor: 'Oscar',
    observaciones: 'Ninguno',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    navigate('/venta', { state: { ...form } })
  }

  const cancelar = () => {
    navigate('/')
  }

  return (
    <section className="form-page">
      <div className="container">
        <div className="purchase-card">
          <div className="purchase-card-header">Datos del cliente</div>

          <form className="purchase-form" onSubmit={handleSubmit}>
            <div className="row mb-3 align-items-center">
              <label className="col-md-3 col-form-label" htmlFor="nombre">
                Nombre completo
              </label>
              <div className="col-md-9">
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  className="form-control"
                  value={form.nombre}
                  onChange={handleChange}
                  placeholder="Perez Sandoval Pedro"
                  required
                />
              </div>
            </div>

            <div className="row mb-3 align-items-center">
              <label className="col-md-3 col-form-label" htmlFor="producto">
                Producto
              </label>
              <div className="col-md-9">
                <input
                  id="producto"
                  name="producto"
                  type="text"
                  className="form-control"
                  value={form.producto}
                  onChange={handleChange}
                  placeholder="Escáner Fujitsu"
                  required
                />
              </div>
            </div>

            <div className="row mb-3 align-items-center">
              <label className="col-md-3 col-form-label" htmlFor="precio">
                Precio
              </label>
              <div className="col-md-9">
                <input
                  id="precio"
                  name="precio"
                  type="number"
                  min="0"
                  step="0.01"
                  className="form-control"
                  value={form.precio}
                  onChange={handleChange}
                  placeholder="7000"
                  required
                />
              </div>
            </div>

            <div className="row mb-3 align-items-center">
              <label className="col-md-3 col-form-label" htmlFor="fecha">
                Fecha
              </label>
              <div className="col-md-9">
                <input
                  id="fecha"
                  name="fecha"
                  type="date"
                  className="form-control"
                  value={form.fecha}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="row mb-3 align-items-center">
              <label className="col-md-3 col-form-label" htmlFor="hora">
                Hora
              </label>
              <div className="col-md-9">
                <input
                  id="hora"
                  name="hora"
                  type="time"
                  className="form-control"
                  value={form.hora}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="row mb-3 align-items-center">
              <label className="col-md-3 col-form-label" htmlFor="vendedor">
                Nombre del vendedor
              </label>
              <div className="col-md-9">
                <input
                  id="vendedor"
                  name="vendedor"
                  type="text"
                  className="form-control"
                  value={form.vendedor}
                  onChange={handleChange}
                  placeholder="Oscar"
                  required
                />
              </div>
            </div>

            <div className="row mb-4 align-items-start">
              <label className="col-md-3 col-form-label" htmlFor="observaciones">
                Observaciones
              </label>
              <div className="col-md-9">
                <textarea
                  id="observaciones"
                  name="observaciones"
                  className="form-control"
                  rows="2"
                  value={form.observaciones}
                  onChange={handleChange}
                  placeholder="Ninguno"
                />
              </div>
            </div>

            <div className="purchase-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={cancelar}
              >
                Cancelar
              </button>
              <button type="submit" className="btn btn-danger">
                Aceptar
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Comprar
