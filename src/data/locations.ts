import { Location } from '@/types'

export const erangelLocations: Location[] = [
  {
    id: 'pochinki',
    mapId: 'erangel',
    name: 'Pochinki',
    type: 'hotdrop',
    coordinates: { x: 50, y: 50 },
    lootTier: 'high',
    description: 'The most famous hot drop location in BGMI. Central location with excellent loot but extremely dangerous.',
    tips: [
      'Land on rooftops for quick loot',
      'Always check windows before entering buildings',
      'Have an exit strategy planned',
      'Listen for footsteps carefully'
    ],
    dangerLevel: 'extreme'
  },
  {
    id: 'school',
    mapId: 'erangel',
    name: 'School',
    type: 'hotdrop',
    coordinates: { x: 48, y: 52 },
    lootTier: 'high',
    description: 'Iconic three-story building with intense early game fights. High risk, high reward.',
    tips: [
      'Rooftop landing is safest',
      'Control the stairs',
      'Use grenades effectively',
      'Be aware of third parties'
    ],
    dangerLevel: 'extreme'
  },
  {
    id: 'military-base',
    mapId: 'erangel',
    name: 'Military Base',
    type: 'hotdrop',
    coordinates: { x: 70, y: 75 },
    lootTier: 'extreme',
    description: 'Best loot on the map but requires bridge crossing. Multiple buildings with top-tier gear.',
    tips: [
      'Clear buildings systematically',
      'Watch for bridge campers when leaving',
      'Coordinate with squad for building clearing',
      'Grab a vehicle early'
    ],
    dangerLevel: 'high'
  },
  {
    id: 'georgopol',
    mapId: 'erangel',
    name: 'Georgopol',
    type: 'compound',
    coordinates: { x: 30, y: 35 },
    lootTier: 'high',
    description: 'Large city with containers and apartments. Good loot with moderate risk.',
    tips: [
      'Containers offer quick loot',
      'Apartments have better gear',
      'Use rooftops for scouting',
      'Multiple exit routes available'
    ],
    dangerLevel: 'moderate'
  },
  {
    id: 'rozhok',
    mapId: 'erangel',
    name: 'Rozhok',
    type: 'safe-zone',
    coordinates: { x: 52, y: 48 },
    lootTier: 'medium',
    description: 'Small town near Pochinki. Decent loot with less competition.',
    tips: [
      'Good for passive play',
      'Quick looting possible',
      'Easy rotation to circle',
      'Watch for Pochinki survivors'
    ],
    dangerLevel: 'moderate'
  },
  {
    id: 'mylta-power',
    mapId: 'erangel',
    name: 'Mylta Power',
    type: 'compound',
    coordinates: { x: 68, y: 65 },
    lootTier: 'high',
    description: 'Power plant with excellent loot. Corner location but worth the risk.',
    tips: [
      'Clear main building first',
      'Use towers for scouting',
      'Vehicle essential for rotation',
      'Watch for zone positioning'
    ],
    dangerLevel: 'moderate'
  }
]

export const livikLocations: Location[] = [
  {
    id: 'midstein',
    mapId: 'livik',
    name: 'Midstein',
    type: 'hotdrop',
    coordinates: { x: 50, y: 50 },
    lootTier: 'extreme',
    description: 'Central castle with best loot on Livik. Extremely contested.',
    tips: [
      'Land on castle roof',
      'Control the throne room',
      'Use secret passages',
      'Quick rotations needed'
    ],
    dangerLevel: 'extreme'
  },
  {
    id: 'blomster',
    mapId: 'livik',
    name: 'Blomster',
    type: 'hotdrop',
    coordinates: { x: 40, y: 45 },
    lootTier: 'high',
    description: 'Town with good loot density. Popular landing spot.',
    tips: [
      'Clear houses quickly',
      'Use alleys for cover',
      'Listen for nearby enemies',
      'Multiple compounds to loot'
    ],
    dangerLevel: 'high'
  },
  {
    id: 'waterfall',
    mapId: 'livik',
    name: 'Waterfall',
    type: 'landmark',
    coordinates: { x: 35, y: 60 },
    lootTier: 'medium',
    description: 'Scenic location with hidden loot behind waterfall.',
    tips: [
      'Check behind waterfall',
      'Good for healing',
      'Natural cover available',
      'Watch for zone'
    ],
    dangerLevel: 'safe'
  },
  {
    id: 'iceborg',
    mapId: 'livik',
    name: 'Iceborg',
    type: 'safe-zone',
    coordinates: { x: 25, y: 30 },
    lootTier: 'medium',
    description: 'Corner location with decent loot. Less contested.',
    tips: [
      'Safe early game',
      'Loot multiple buildings',
      'Vehicle recommended',
      'Good for passive play'
    ],
    dangerLevel: 'safe'
  }
]

export const sanhokLocations: Location[] = [
  {
    id: 'bootcamp',
    mapId: 'sanhok',
    name: 'Bootcamp',
    type: 'hotdrop',
    coordinates: { x: 50, y: 50 },
    lootTier: 'extreme',
    description: 'The ultimate hot drop on Sanhok. Central training facility with intense fights.',
    tips: [
      'Land on main building roof',
      'Clear systematically',
      'Use second floor advantage',
      'Always have escape route'
    ],
    dangerLevel: 'extreme'
  },
  {
    id: 'paradise-resort',
    mapId: 'sanhok',
    name: 'Paradise Resort',
    type: 'hotdrop',
    coordinates: { x: 60, y: 40 },
    lootTier: 'high',
    description: 'Large resort complex with excellent loot. Popular landing spot.',
    tips: [
      'Multiple buildings to loot',
      'Use balconies for positioning',
      'Watch for third parties',
      'Pool area has good cover'
    ],
    dangerLevel: 'high'
  },
  {
    id: 'ruins',
    mapId: 'sanhok',
    name: 'Ruins',
    type: 'compound',
    coordinates: { x: 45, y: 55 },
    lootTier: 'high',
    description: 'Ancient ruins with good loot and unique terrain.',
    tips: [
      'Use elevation advantage',
      'Lots of cover available',
      'Check underground areas',
      'Good sniping positions'
    ],
    dangerLevel: 'moderate'
  }
]

export const getAllLocations = (): Location[] => {
  return [...erangelLocations, ...livikLocations, ...sanhokLocations]
}

export const getLocationsByMap = (mapId: string): Location[] => {
  return getAllLocations().filter(loc => loc.mapId === mapId)
}

export const getLocationsByType = (type: string): Location[] => {
  return getAllLocations().filter(loc => loc.type === type)
}

export const getHotDrops = (mapId?: string): Location[] => {
  const locations = mapId ? getLocationsByMap(mapId) : getAllLocations()
  return locations.filter(loc => loc.type === 'hotdrop')
}
