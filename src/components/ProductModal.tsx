import type {Product} from '../types'

type ProductModalProps = {
  product: Product | null
  onClose: () => void
}

export function ProductModal({product, onClose}: ProductModalProps) {
  if (!product) {
    return null
  }

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section
        className="modal-sheet slide-up"
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        onClick={event => event.stopPropagation()}
      >
        <img src={product.image} alt={product.name} className="modal-image" />
        <p className="product-brand">{product.brand}</p>
        <h3 className="modal-title">{product.name}</h3>
        <p className="modal-copy">{product.description}</p>

        <button
          type="button"
          className="cta-btn"
          onClick={() => {
            // Simulate deep-linking to product in Shop.
            alert(`Viewing ${product.name} in Shop`)
          }}
        >
          View in Shop
        </button>
        <button type="button" className="ghost-btn" onClick={onClose}>
          Close
        </button>
      </section>
    </div>
  )
}
