import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { scanners } from '../data/products'

function ScannerCarousel() {
  const [active, setActive] = useState(0)
  const navigate = useNavigate()
  const total = scanners.length
  const current = scanners[active]

  const goTo = (index) => setActive((index + total) % total)
  const next = () => goTo(active + 1)
  const prev = () => goTo(active - 1)

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((index) => (index + 1) % total)
    }, 7000)
    return () => clearInterval(timer)
  }, [total])

  const comprar = () => {
    navigate(
      `/comprar?producto=${encodeURIComponent(current.nombre)}&precio=${current.precio}`,
    )
  }

  return (
    <div className="scanner-carousel">
      <button
        type="button"
        className="carousel-arrow carousel-arrow-left"
        aria-label="Escáner anterior"
        onClick={prev}
      >
        <span aria-hidden="true">‹</span>
      </button>

      <div className="scanner-stage">
        <div className="scanner-image-box">
          <img
            key={current.id}
            src={current.imagen}
            alt={`${current.nombre} ${current.modelo}`}
            className="scanner-image"
          />
        </div>
        <div className="scanner-info">
          <h3>{current.nombre}</h3>
          <p className="scanner-model">Modelo: {current.modelo}</p>
          <p className="scanner-price">
            Bs. {current.precio.toLocaleString('es-BO')}
          </p>
        </div>
      </div>

      <button
        type="button"
        className="carousel-arrow carousel-arrow-right"
        aria-label="Escáner siguiente"
        onClick={next}
      >
        <span aria-hidden="true">›</span>
      </button>

      <div className="carousel-bottom">
        <div className="carousel-dots">
          {scanners.map((scanner, index) => (
            <button
              key={scanner.id}
              type="button"
              className={`carousel-dot ${index === active ? 'is-active' : ''}`}
              aria-label={`Ver ${scanner.nombre} ${scanner.modelo}`}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
        <button type="button" className="btn btn-comprar" onClick={comprar}>
          Comprar
        </button>
      </div>
    </div>
  )
}

export default ScannerCarousel
