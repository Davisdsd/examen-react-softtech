import { useNavigate } from 'react-router-dom'

function ProductCard({ product }) {
  const navigate = useNavigate()

  const comprar = () => {
    navigate(
      `/comprar?producto=${encodeURIComponent(product.nombre)}&precio=${product.precio}`,
    )
  }

  return (
    <article className="product-card h-100">
      <div className="product-image-box">
        <img
          src={product.imagen}
          alt={`${product.nombre} ${product.modelo}`}
          className="product-image"
        />
      </div>
      <div className="product-body">
        <h3 className="product-name">{product.nombre}</h3>
        <p className="product-model">Modelo: {product.modelo}</p>
        <p className="product-price">
          Bs. {product.precio.toLocaleString('es-BO')}
        </p>
        <button type="button" className="btn btn-comprar w-100" onClick={comprar}>
          Comprar
        </button>
      </div>
    </article>
  )
}

export default ProductCard
