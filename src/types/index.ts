export interface BGMIMap {
  id: string
  name: string
  size: string
  description: string
  imageUrl: string
  thumbnail: string
  terrain: string[]
  bestFor: string[]
}

export interface Location {
  id: string
  mapId: string
  name: string
  type: LocationType
  coordinates: { x: number; y: number }
  lootTier: 'low' | 'medium' | 'high' | 'extreme'
  description: string
  tips: string[]
  dangerLevel: 'safe' | 'moderate' | 'high' | 'extreme'
}

export type LocationType =
  | 'hotdrop'
  | 'safe-zone'
  | 'loot-route'
  | 'vehicle-spawn'
  | 'sniper-spot'
  | 'cover-position'
  | 'compound'
  | 'landmark'

export interface Strategy {
  id: string
  mapId: string
  name: string
  description: string
  markers: StrategyMarker[]
  playStyle: 'aggressive' | 'passive' | 'balanced'
  squadSize: 1 | 2 | 4
  createdAt: string
  author?: string
}

export interface StrategyMarker {
  id: string
  type: LocationType
  coordinates: { x: number; y: number }
  label: string
  notes?: string
  order?: number
}

export interface UserPreferences {
  favoriteMap?: string
  savedStrategies: string[]
  playStyle: 'aggressive' | 'passive' | 'balanced'
  theme: 'dark' | 'light'
}
