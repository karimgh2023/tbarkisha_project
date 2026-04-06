export type Vibe = 'Chill' | 'Energetic' | 'Focus' | 'Chaos'
export type Intensity = 'Light' | 'Medium' | 'Strong'
export type Flavor = 'Mint' | 'Fruity' | 'Classic'

export type Product = {
  id: string
  name: string
  brand: string
  image: string
  vibe: Vibe
  intensity: Intensity
  flavor: Flavor
  isPromo: boolean
  description: string
}
