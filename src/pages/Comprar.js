//t//tabulacionxd
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

//esta es la pagina de comprar
function Comprar() {
  //esto es para ir a otra pagina
  const navegar = useNavigate()
  const [parametros] = useSearchParams()

  //aqui guardo los datos del cliente
  const [formulario, setFormulario] = useState({
    nombre: '',
    producto: parametros.get('producto') || '',
    precio: parametros.get('precio') || '',
    fecha: new Date().toISOString().slice(0, 10),
    hora: new Date().toTimeString().slice(0, 5),
    vendedor: 'Oscar',
    observaciones: 'Ninguno'
  })

  //esto lo saque de la practica
  function cambiarFormulario(evento) {
    var nombre = evento.target.name
    var valor = evento.target.value
    var nuevoFormulario = { ...formulario }
    nuevoFormulario[nombre] = valor
    setFormulario(nuevoFormulario)
  }

  //sin el preventDefault se recarga la pagina xd
  function aceptar(evento) {
    evento.preventDefault()
    navegar('/venta', { state: formulario })
  }

  function cancelar() {
    navegar('/')
  }

  return (
    <section className="form-page">
      <div className="container">
        <div className="purchase-card">
          <div className="purchase-card-header">Datos del cliente</div>

          <form className="purchase-form" onSubmit={aceptar}>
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
                  value={formulario.nombre}
                  onChange={cambiarFormulario}
                  placeholder="David Arturo Torrez"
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
                  value={formulario.producto}
                  onChange={cambiarFormulario}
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
                  value={formulario.precio}
                  onChange={cambiarFormulario}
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
                  value={formulario.fecha}
                  onChange={cambiarFormulario}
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
                  value={formulario.hora}
                  onChange={cambiarFormulario}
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
                  value={formulario.vendedor}
                  onChange={cambiarFormulario}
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
                  value={formulario.observaciones}
                  onChange={cambiarFormulario}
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
