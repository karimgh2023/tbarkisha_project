import {useMemo, useState} from 'react'
import {EntryScreen} from './components/EntryScreen'
import {QuizStep} from './components/QuizStep'
import {ResultScreen} from './components/ResultScreen'
import {ProductModal} from './components/ProductModal'
import {products} from './data/products'
import type {Flavor, Intensity, Product, Vibe} from './types'

type Screen = 'entry' | 'quiz' | 'result'

export function App() {
  const [screen, setScreen] = useState<Screen>('entry')
  const [step, setStep] = useState(0)
  const [vibe, setVibe] = useState<Vibe | null>(null)
  const [intensity, setIntensity] = useState<Intensity | null>(null)
  const [flavor, setFlavor] = useState<Flavor | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const matches = useMemo(() => {
    if (!vibe || !intensity || !flavor) {
      return []
    }

    const filtered = products.filter(
      p => p.vibe === vibe && p.intensity === intensity && p.flavor === flavor
    )

    if (filtered.length > 0) {
      return filtered.slice(0, 3)
    }

    return products
      .filter(p => p.vibe === vibe || p.flavor === flavor || p.intensity === intensity)
      .slice(0, 3)
  }, [vibe, intensity, flavor])

  const goToResults = () => setScreen('result')

  const restart = () => {
    setScreen('entry')
    setStep(0)
    setVibe(null)
    setIntensity(null)
    setFlavor(null)
    setSelectedProduct(null)
  }

  return (
    <main className="mini-shell">
      <div className="mini-bg-overlay" />
      <section className={`screen ${screen === 'entry' ? 'visible fade-in' : 'hidden'}`}>
        <EntryScreen
          onStart={() => {
            setScreen('quiz')
            setStep(1)
          }}
        />
      </section>

      <section
        className={`screen ${screen === 'quiz' ? 'visible slide-in-right' : 'hidden'}`}
      >
        <QuizStep
          step={step}
          vibe={vibe}
          intensity={intensity}
          flavor={flavor}
          onVibeSelect={value => {
            setVibe(value)
            setStep(2)
          }}
          onIntensitySelect={value => {
            setIntensity(value)
            setStep(3)
          }}
          onFlavorSelect={value => {
            setFlavor(value)
            goToResults()
          }}
        />
      </section>

      <section
        className={`screen ${screen === 'result' ? 'visible slide-in-left' : 'hidden'}`}
      >
        <ResultScreen
          vibe={vibe}
          intensity={intensity}
          flavor={flavor}
          products={matches}
          onRestart={restart}
          onProductClick={setSelectedProduct}
        />
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </main>
  )
}
