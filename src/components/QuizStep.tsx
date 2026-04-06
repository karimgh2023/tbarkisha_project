import type {Flavor, Intensity, Vibe} from '../types'

type QuizStepProps = {
  step: number
  vibe: Vibe | null
  intensity: Intensity | null
  flavor: Flavor | null
  onVibeSelect: (value: Vibe) => void
  onIntensitySelect: (value: Intensity) => void
  onFlavorSelect: (value: Flavor) => void
}

const vibeOptions: {label: Vibe; emoji: string}[] = [
  {label: 'Chill', emoji: '😌'},
  {label: 'Energetic', emoji: '⚡'},
  {label: 'Focus', emoji: '🧠'},
  {label: 'Chaos', emoji: '🔥'}
]

const intensityOptions: Intensity[] = ['Light', 'Medium', 'Strong']
const flavorOptions: {label: Flavor; emoji: string}[] = [
  {label: 'Mint', emoji: '❄️'},
  {label: 'Fruity', emoji: '🍓'},
  {label: 'Classic', emoji: '🖤'}
]

export function QuizStep({
  step,
  vibe,
  intensity,
  flavor,
  onVibeSelect,
  onIntensitySelect,
  onFlavorSelect
}: QuizStepProps) {
  return (
    <div className="quiz-shell">
      <div className="step-indicator">Step {step} / 3</div>

      {step === 1 && (
        <section className="step-card fade-in">
          <h2>What&apos;s your vibe?</h2>
          <div className="option-grid">
            {vibeOptions.map(item => (
              <button
                key={item.label}
                type="button"
                className={`option-btn ${vibe === item.label ? 'active' : ''}`}
                onClick={() => onVibeSelect(item.label)}
              >
                <span>{item.emoji}</span>
                {item.label}
              </button>
            ))}
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="step-card slide-in-right">
          <h2>Intensity level?</h2>
          <div className="option-stack">
            {intensityOptions.map(level => (
              <button
                key={level}
                type="button"
                className={`option-btn ${intensity === level ? 'active' : ''}`}
                onClick={() => onIntensitySelect(level)}
              >
                {level}
              </button>
            ))}
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="step-card slide-in-right">
          <h2>Flavor profile?</h2>
          <div className="option-grid">
            {flavorOptions.map(item => (
              <button
                key={item.label}
                type="button"
                className={`option-btn ${flavor === item.label ? 'active' : ''}`}
                onClick={() => onFlavorSelect(item.label)}
              >
                <span>{item.emoji}</span>
                {item.label}
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
