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
  },
  {
    id: 'novo',
    mapId: 'erangel',
    name: 'Novorepnoye',
    type: 'compound',
    coordinates: { x: 75, y: 45 },
    lootTier: 'high',
    description: 'Coastal city with container yard. Great loot and multiple buildings.',
    tips: [
      'Start with containers for quick loot',
      'Clear warehouses systematically',
      'Watch for boats if zone is far',
      'Good cover in container stacks'
    ],
    dangerLevel: 'moderate'
  },
  {
    id: 'yasnaya',
    mapId: 'erangel',
    name: 'Yasnaya Polyana',
    type: 'compound',
    coordinates: { x: 60, y: 55 },
    lootTier: 'high',
    description: 'Large town with many buildings. Popular mid-tier drop location.',
    tips: [
      'Land on multi-story buildings',
      'Clear systematically to avoid ambush',
      'Good for squad play',
      'Multiple vehicle spawns nearby'
    ],
    dangerLevel: 'high'
  },
  {
    id: 'lipovka',
    mapId: 'erangel',
    name: 'Lipovka',
    type: 'safe-zone',
    coordinates: { x: 40, y: 60 },
    lootTier: 'medium',
    description: 'Small town with decent loot. Safe landing for passive players.',
    tips: [
      'Quick looting in 5-6 buildings',
      'Rarely contested',
      'Good starting point for rotations',
      'Vehicle spawn at main road'
    ],
    dangerLevel: 'safe'
  },
  {
    id: 'stalber',
    mapId: 'erangel',
    name: 'Stalber',
    type: 'safe-zone',
    coordinates: { x: 45, y: 40 },
    lootTier: 'medium',
    description: 'Quiet town with moderate loot. Good for beginners.',
    tips: [
      'Safe drop with low competition',
      'Loot 4-5 buildings quickly',
      'Easy rotation to center',
      'Watch for Georgopol rotations'
    ],
    dangerLevel: 'safe'
  },
  {
    id: 'mansion',
    mapId: 'erangel',
    name: 'Mansion',
    type: 'landmark',
    coordinates: { x: 55, y: 42 },
    lootTier: 'high',
    description: 'Large mansion with excellent loot. Iconic landmark.',
    tips: [
      'Clear all three floors',
      'Basement has good loot',
      'Rooftop provides good vantage',
      'Usually 1-2 squads land here'
    ],
    dangerLevel: 'moderate'
  },
  {
    id: 'prison',
    mapId: 'erangel',
    name: 'Prison',
    type: 'compound',
    coordinates: { x: 35, y: 52 },
    lootTier: 'high',
    description: 'Prison complex with great loot. Multiple buildings to clear.',
    tips: [
      'Land on main building roof',
      'Clear courtyard buildings',
      'Watch for snipers on walls',
      'Good mid-game position'
    ],
    dangerLevel: 'moderate'
  },
  {
    id: 'sosnovka',
    mapId: 'erangel',
    name: 'Sosnovka Military Base',
    type: 'hotdrop',
    coordinates: { x: 72, y: 72 },
    lootTier: 'extreme',
    description: 'Southern military island with best loot. Bridge crossing required.',
    tips: [
      'Clear C-buildings for best loot',
      'Check all warehouses',
      'Swim if bridge is camped',
      'Coordinate with squad'
    ],
    dangerLevel: 'high'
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
  },
  {
    id: 'crabgrass',
    mapId: 'livik',
    name: 'Crabgrass',
    type: 'compound',
    coordinates: { x: 60, y: 40 },
    lootTier: 'high',
    description: 'Coastal town with good loot. Popular mid-tier drop.',
    tips: [
      'Clear buildings near shore first',
      'Watch for rotations from Midstein',
      'Good vehicle spawns',
      'Use hills for cover'
    ],
    dangerLevel: 'moderate'
  },
  {
    id: 'power-plant-livik',
    mapId: 'livik',
    name: 'Power Plant',
    type: 'compound',
    coordinates: { x: 70, y: 60 },
    lootTier: 'high',
    description: 'Industrial area with excellent loot. Corner location.',
    tips: [
      'Clear main building first',
      'Use towers for scouting',
      'Watch for zone',
      'Vehicle essential'
    ],
    dangerLevel: 'moderate'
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
  },
  {
    id: 'ha-tinh',
    mapId: 'sanhok',
    name: 'Ha Tinh',
    type: 'compound',
    coordinates: { x: 35, y: 45 },
    lootTier: 'high',
    description: 'Large town with multiple buildings. Good squad drop.',
    tips: [
      'Spread out to loot efficiently',
      'Clear systematically',
      'Watch for third parties',
      'Multiple exit routes'
    ],
    dangerLevel: 'moderate'
  },
  {
    id: 'cave',
    mapId: 'sanhok',
    name: 'Cave',
    type: 'landmark',
    coordinates: { x: 55, y: 65 },
    lootTier: 'medium',
    description: 'Underground cave system with unique loot.',
    tips: [
      'Bring flashlight or scope',
      'Check all chambers',
      'Easy to get trapped',
      'Good for ambush'
    ],
    dangerLevel: 'moderate'
  },
  {
    id: 'quarry',
    mapId: 'sanhok',
    name: 'Quarry',
    type: 'compound',
    coordinates: { x: 40, y: 35 },
    lootTier: 'high',
    description: 'Mining area with good loot and elevation.',
    tips: [
      'Use high ground advantage',
      'Clear buildings first',
      'Watch for snipers',
      'Good mid-game position'
    ],
    dangerLevel: 'moderate'
  }
]

export const miramarLocations: Location[] = [
  {
    id: 'pecado',
    mapId: 'miramar',
    name: 'Pecado',
    type: 'hotdrop',
    coordinates: { x: 50, y: 50 },
    lootTier: 'extreme',
    description: 'Central casino city. The Pochinki of Miramar with intense early fights.',
    tips: [
      'Land on casino roof for best loot',
      'Arena has good gear',
      'Multiple exit routes',
      'Expect 5-6 squads minimum'
    ],
    dangerLevel: 'extreme'
  },
  {
    id: 'hacienda',
    mapId: 'miramar',
    name: 'Hacienda del Patron',
    type: 'hotdrop',
    coordinates: { x: 40, y: 60 },
    lootTier: 'extreme',
    description: 'Large estate with excellent loot. Very popular drop.',
    tips: [
      'Land on main building',
      'Clear systematically',
      'Watch for snipers on hills',
      'Vehicle essential for escape'
    ],
    dangerLevel: 'extreme'
  },
  {
    id: 'los-leones',
    mapId: 'miramar',
    name: 'Los Leones',
    type: 'compound',
    coordinates: { x: 60, y: 70 },
    lootTier: 'high',
    description: 'Largest city on Miramar. Tons of loot but takes time.',
    tips: [
      'Land on multi-story buildings',
      'Loot systematically by blocks',
      'Watch for long-range fights',
      'Good for squad play'
    ],
    dangerLevel: 'moderate'
  },
  {
    id: 'el-pozo',
    mapId: 'miramar',
    name: 'El Pozo',
    type: 'compound',
    coordinates: { x: 45, y: 45 },
    lootTier: 'high',
    description: 'Large city with arena. Good loot density.',
    tips: [
      'Arena has best loot',
      'Clear buildings near arena',
      'Watch for third parties',
      'Multiple vehicle spawns'
    ],
    dangerLevel: 'high'
  },
  {
    id: 'power-grid',
    mapId: 'miramar',
    name: 'Power Grid',
    type: 'compound',
    coordinates: { x: 70, y: 40 },
    lootTier: 'high',
    description: 'Industrial area with great loot. Corner location.',
    tips: [
      'Clear warehouses first',
      'Use towers for scouting',
      'Watch for zone',
      'Good sniper rifles here'
    ],
    dangerLevel: 'moderate'
  }
]

export const vikendiLocations: Location[] = [
  {
    id: 'castle',
    mapId: 'vikendi',
    name: 'Castle',
    type: 'hotdrop',
    coordinates: { x: 45, y: 45 },
    lootTier: 'extreme',
    description: 'Medieval castle with best loot on Vikendi. Very popular.',
    tips: [
      'Land on castle towers',
      'Clear throne room first',
      'Watch for footprints in snow',
      'Multiple levels to clear'
    ],
    dangerLevel: 'extreme'
  },
  {
    id: 'cosmodrome',
    mapId: 'vikendi',
    name: 'Cosmodrome',
    type: 'hotdrop',
    coordinates: { x: 60, y: 35 },
    lootTier: 'extreme',
    description: 'Space center with excellent loot. Unique landmark.',
    tips: [
      'Clear main building first',
      'Check all hangars',
      'Use rocket for cover',
      'Watch for snipers'
    ],
    dangerLevel: 'high'
  },
  {
    id: 'volnova',
    mapId: 'vikendi',
    name: 'Volnova',
    type: 'compound',
    coordinates: { x: 50, y: 60 },
    lootTier: 'high',
    description: 'Large town with good loot. Popular mid-tier drop.',
    tips: [
      'Clear multi-story buildings',
      'Watch footprints',
      'Good vehicle spawns',
      'Central location'
    ],
    dangerLevel: 'moderate'
  },
  {
    id: 'cement-factory',
    mapId: 'vikendi',
    name: 'Cement Factory',
    type: 'compound',
    coordinates: { x: 35, y: 50 },
    lootTier: 'high',
    description: 'Industrial area with great loot. Good for squads.',
    tips: [
      'Clear warehouses systematically',
      'Use silos for scouting',
      'Watch for ambushes',
      'Good cover available'
    ],
    dangerLevel: 'moderate'
  }
]

export const rondoLocations: Location[] = [
  {
    id: 'tech-tower',
    mapId: 'rondo',
    name: 'Tech Tower',
    type: 'hotdrop',
    coordinates: { x: 50, y: 50 },
    lootTier: 'extreme',
    description: 'Central skyscraper with multiple floors. Vertical combat at its finest with top-tier loot.',
    tips: [
      'Use ziplines for quick vertical movement',
      'Control the top floors for advantage',
      'Watch for enemies on every floor',
      'Grenades are crucial for clearing floors'
    ],
    dangerLevel: 'extreme'
  },
  {
    id: 'cyber-plaza',
    mapId: 'rondo',
    name: 'Cyber Plaza',
    type: 'hotdrop',
    coordinates: { x: 40, y: 45 },
    lootTier: 'high',
    description: 'Futuristic shopping complex with neon lights. Multiple entry points and close-quarters combat.',
    tips: [
      'Use the mall layout to your advantage',
      'Check corners constantly',
      'Escalators provide quick rotation',
      'Good for SMG and shotgun fights'
    ],
    dangerLevel: 'high'
  },
  {
    id: 'data-center',
    mapId: 'rondo',
    name: 'Data Center',
    type: 'compound',
    coordinates: { x: 60, y: 55 },
    lootTier: 'high',
    description: 'Server farm with tight corridors. Excellent loot but challenging navigation.',
    tips: [
      'Server racks provide cover',
      'Sound is amplified indoors',
      'Multiple exit routes available',
      'Watch for campers'
    ],
    dangerLevel: 'moderate'
  },
  {
    id: 'sky-bridge',
    mapId: 'rondo',
    name: 'Sky Bridge',
    type: 'landmark',
    coordinates: { x: 55, y: 40 },
    lootTier: 'medium',
    description: 'Elevated walkway connecting buildings. High risk crossing but good for rotations.',
    tips: [
      'Cross quickly to avoid snipers',
      'Use smoke grenades',
      'Good vantage point for scouting',
      'Risky but fast rotation'
    ],
    dangerLevel: 'high'
  },
  {
    id: 'neon-district',
    mapId: 'rondo',
    name: 'Neon District',
    type: 'safe-zone',
    coordinates: { x: 35, y: 60 },
    lootTier: 'medium',
    description: 'Colorful urban area with shops and restaurants. Moderate loot with decent cover.',
    tips: [
      'Good for early game looting',
      'Multiple buildings to loot',
      'Easy rotation options',
      'Relatively safe landing'
    ],
    dangerLevel: 'safe'
  },
  {
    id: 'underground-station',
    mapId: 'rondo',
    name: 'Underground Station',
    type: 'compound',
    coordinates: { x: 45, y: 65 },
    lootTier: 'high',
    description: 'Subway system with tunnels and platforms. Unique underground combat experience.',
    tips: [
      'Tunnels provide safe rotation',
      'Limited escape routes',
      'Flashbangs are effective',
      'Watch both ends of platforms'
    ],
    dangerLevel: 'moderate'
  }
]

export const getAllLocations = (): Location[] => {
  return [...erangelLocations, ...livikLocations, ...sanhokLocations, ...miramarLocations, ...vikendiLocations, ...rondoLocations]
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
