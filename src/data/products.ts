import defaultProduct from '../assets/default-product.png'
import type {Product} from '../types'

export const products: Product[] = [
  {
    id: 'tb-1',
    name: 'Ice Drift',
    brand: 'Tbarkisha',
    image: defaultProduct,
    vibe: 'Chill',
    intensity: 'Light',
    flavor: 'Mint',
    isPromo: true,
    description: 'A smooth icy profile for relaxed moments and laid-back energy.'
  },
  {
    id: 'tb-2',
    name: 'Pulse Rush',
    brand: 'Tbarkisha',
    image: defaultProduct,
    vibe: 'Energetic',
    intensity: 'Strong',
    flavor: 'Fruity',
    isPromo: true,
    description: 'High-intensity fruity kick built for fast-paced moods.'
  },
  {
    id: 'tb-3',
    name: 'Mind Lock',
    brand: 'Tbarkisha',
    image: defaultProduct,
    vibe: 'Focus',
    intensity: 'Medium',
    flavor: 'Classic',
    isPromo: false,
    description: 'Balanced classic taste to stay locked in and centered.'
  },
  {
    id: 'tb-4',
    name: 'Night Riot',
    brand: 'Tbarkisha',
    image: defaultProduct,
    vibe: 'Chaos',
    intensity: 'Strong',
    flavor: 'Classic',
    isPromo: true,
    description: 'Dark and bold profile for unpredictable high-energy sessions.'
  },
  {
    id: 'tb-5',
    name: 'Fresh Orbit',
    brand: 'Tbarkisha',
    image: defaultProduct,
    vibe: 'Energetic',
    intensity: 'Medium',
    flavor: 'Mint',
    isPromo: false,
    description: 'Cooling mint with a bright pulse that keeps momentum going.'
  },
  {
    id: 'tb-6',
    name: 'Velvet Berry',
    brand: 'Tbarkisha',
    image: defaultProduct,
    vibe: 'Chill',
    intensity: 'Light',
    flavor: 'Fruity',
    isPromo: false,
    description: 'Soft fruity layers with mellow impact and premium finish.'
  }
]
