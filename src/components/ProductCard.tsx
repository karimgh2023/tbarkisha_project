import type {Product} from '../types'

type ProductCardProps = {
  product: Product
  onClick: (product: Product) => void
}

export function ProductCard({product, onClick}: ProductCardProps) {
  return (
    <button type="button" className="product-card" onClick={() => onClick(product)}>
      <img src={product.image} alt={product.name} className="product-image" />
      {product.isPromo && <span className="promo-badge">Promo</span>}
      <div className="product-meta">
        <p className="product-brand">{product.brand}</p>
        <h3 className="product-name">{product.name}</h3>
      </div>
    </button>
  )
}
