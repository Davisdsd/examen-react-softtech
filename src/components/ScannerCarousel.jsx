//tabulacionxd
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { scanners } from '../data/products'

//esto es el carrusel de escaneres
function ScannerCarousel() {
  const [activo, setActivo] = useState(0)
  const navegar = useNavigate()
  var total = scanners.length
  var actual = scanners[activo]

  function irA(indice) {
    var nuevo = indice
    if (nuevo < 0) {
      nuevo = total - 1
    }
    if (nuevo >= total) {
      nuevo = 0
    }
    setActivo(nuevo)
  }

  function siguiente() {
    irA(activo + 1)
  }

  function anterior() {
    irA(activo - 1)
  }

  //esto hace que cambie solo cada 7 segundos
  //no se como funciona pero funciona xd
  useEffect(function () {
    var reloj = setInterval(function () {
      setActivo(function (indice) {
        var siguiente = indice + 1
        if (siguiente >= total) {
          siguiente = 0
        }
        return siguiente
      })
    }, 7000)

    return function () {
      clearInterval(reloj)
    }
  }, [total])

  function comprar() {
    navegar('/comprar?producto=' + encodeURIComponent(actual.nombre) + '&precio=' + actual.precio)
  }

  return (
    <div className="scanner-carousel">
      <button
        type="button"
        className="carousel-arrow carousel-arrow-left"
        aria-label="Escáner anterior"
        onClick={anterior}
      >
        <span aria-hidden="true">‹</span>
      </button>

      <div className="scanner-stage">
        <div className="scanner-image-box">
          <img
            key={actual.id}
            src={actual.imagen}
            alt={actual.nombre + ' ' + actual.modelo}
            className="scanner-image"
          />
        </div>
        <div className="scanner-info">
          <h3>{actual.nombre}</h3>
          <p className="scanner-model">Modelo: {actual.modelo}</p>
          <p className="scanner-price">
            Bs. {actual.precio.toLocaleString('es-BO')}
          </p>
        </div>
      </div>

      <button
        type="button"
        className="carousel-arrow carousel-arrow-right"
        aria-label="Escáner siguiente"
        onClick={siguiente}
      >
        <span aria-hidden="true">›</span>
      </button>

      <div className="carousel-bottom">
        <div className="carousel-dots">
          {scanners.map(function (escaner, indice) {
            var clase = 'carousel-dot'

            if (indice === activo) {
              clase = 'carousel-dot is-active'
            }

            return (
              <button
                key={escaner.id}
                type="button"
                className={clase}
                aria-label={'Ver ' + escaner.nombre + ' ' + escaner.modelo}
                onClick={function () {
                  irA(indice)
                }}
              />
            )
          })}
        </div>
        <button type="button" className="btn btn-comprar" onClick={comprar}>
          Comprar
        </button>
      </div>
    </div>
  )
}

export default ScannerCarousel
