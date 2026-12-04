import { useState } from 'react'
import ScannerCarousel from '../components/ScannerCarousel'
import ProductCard from '../components/ProductCard'
import { computers, printers } from '../data/products'
import { disenoWeb } from '../assets/images.js'

function Home() {
  const [showAllPrinters, setShowAllPrinters] = useState(false)
  const visiblePrinters = showAllPrinters ? printers : printers.slice(0, 6)

  return (
    <>
      <section id="escaneres" className="section scanners-section">
        <div className="container">
          <div className="section-heading section-heading-light">
            <span className="section-kicker">Escáneres</span>
            <h1>Escáneres de alto rendimiento</h1>
            <p>
              Digitaliza documentos, fotografías y planos con la mejor calidad
              del mercado.
            </p>
          </div>
          <ScannerCarousel />
        </div>
      </section>

      <section id="impresoras" className="section printers-section">
        <div className="container">
          <div className="section-heading">
            <span className="section-kicker">Impresoras</span>
            <h2>Impresoras para tu empresa</h2>
            <p>
              Matriciales, láser y multifuncionales de las marcas líderes en
              tecnología.
            </p>
          </div>

          <div className="row g-4">
            {visiblePrinters.map((printer) => (
              <div className="col-12 col-sm-6 col-lg-4" key={printer.id}>
                <ProductCard product={printer} />
              </div>
            ))}
          </div>

          <div className="text-center mt-4">
            <button
              type="button"
              className="btn btn-more"
              onClick={() => setShowAllPrinters((value) => !value)}
            >
              {showAllPrinters ? 'Mostrar menos' : 'Mostrar 3 modelos más'}
            </button>
          </div>
        </div>
      </section>

      <section id="computadoras" className="section computers-section">
        <div className="container">
          <div className="section-heading">
            <span className="section-kicker">Computadoras</span>
            <h2>Equipos para trabajar y estudiar</h2>
            <p>
              Computadoras de escritorio, portátiles y tablets con garantía y
              soporte técnico.
            </p>
          </div>

          <div className="row g-4">
            {computers.map((computer) => (
              <div className="col-12 col-sm-6 col-lg-3" key={computer.id}>
                <ProductCard product={computer} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section web-section">
        <div className="container">
          <div className="web-banner">
            <div className="web-banner-text">
              <span className="section-kicker">Servicios</span>
              <h2>Diseño web para tu negocio</h2>
              <p>
                Creamos sitios modernos, rápidos y adaptables para que tu empresa
                llegue a más clientes.
              </p>
            </div>
            <img
              src={disenoWeb}
              alt="Diseño web"
              className="web-banner-image"
            />
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
