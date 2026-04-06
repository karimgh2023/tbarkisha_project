import {ProductCard} from './ProductCard'
import type {Flavor, Intensity, Product, Vibe} from '../types'

type ResultScreenProps = {
  vibe: Vibe | null
  intensity: Intensity | null
  flavor: Flavor | null
  products: Product[]
  onRestart: () => void
  onProductClick: (product: Product) => void
}

export function ResultScreen({
  vibe,
  intensity,
  flavor,
  products,
  onRestart,
  onProductClick
}: ResultScreenProps) {
  return (
    <div className="result-shell">
      <div className="result-title-wrap">
        <h2>Your Match</h2>
        <p className="result-filter">
          {vibe ?? 'Vibe'} - {intensity ?? 'Intensity'} - {flavor ?? 'Flavor'}
        </p>
      </div>

      <div className="card-list">
        {products.map(product => (
          <ProductCard key={product.id} product={product} onClick={onProductClick} />
        ))}
      </div>

      <button type="button" className="ghost-btn" onClick={onRestart}>
        Try another vibe
      </button>
    </div>
  )
}
