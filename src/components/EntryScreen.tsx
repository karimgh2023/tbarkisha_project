import miniLogo from '../assets/mini-logo.png'
import brandLogo from '../assets/wordmark-logo.png'

type EntryScreenProps = {
  onStart: () => void
}

export function EntryScreen({onStart}: EntryScreenProps) {
  return (
    <div className="entry-screen">
      <img src={miniLogo} alt="Tbarkisha mini logo" className="mini-logo pulse" />
      <img src={brandLogo} alt="Tbarkisha brand logo" className="brand-logo" />

      <h1 className="title">Find Your Perfect Hit</h1>
      <p className="subtitle">Discover your vibe in seconds</p>

      <button type="button" className="cta-btn" onClick={onStart}>
        Start تجربة
      </button>
    </div>
  )
}
