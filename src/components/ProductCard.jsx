//tabulacionxd
import { useNavigate } from 'react-router-dom'

//esto es una tarjeta de producto
function ProductCard(props) {
  const navegar = useNavigate()
  var producto = props.product

  function comprar() {
    navegar('/comprar?producto=' + encodeURIComponent(producto.nombre) + '&precio=' + producto.precio)
  }

  return (
    <article className="product-card h-100">
      <div className="product-image-box">
        <img
          src={producto.imagen}
          alt={producto.nombre + ' ' + producto.modelo}
          className="product-image"
        />
      </div>
      <div className="product-body">
        <h3 className="product-name">{producto.nombre}</h3>
        <p className="product-model">Modelo: {producto.modelo}</p>
        <p className="product-price">
          Bs. {producto.precio.toLocaleString('es-BO')}
        </p>
        <button type="button" className="btn btn-comprar w-100" onClick={comprar}>
          Comprar
        </button>
      </div>
    </article>
  )
}

export default ProductCard
