import { Strategy } from '@/types'

export const preBuiltStrategies: Strategy[] = [
  {
    id: 'erangel-aggressive',
    mapId: 'erangel',
    name: 'Hot Drop Master',
    description: 'Aggressive strategy focusing on early kills and high-tier loot. Land hot, fight hard, dominate.',
    playStyle: 'aggressive',
    squadSize: 4,
    createdAt: '2024-01-01',
    author: 'BGMI Pro',
    markers: [
      {
        id: 'm1',
        type: 'hotdrop',
        coordinates: { x: 50, y: 50 },
        label: 'Pochinki - Primary Drop',
        notes: 'Land on 3-story buildings, clear systematically',
        order: 1
      },
      {
        id: 'm2',
        type: 'loot-route',
        coordinates: { x: 52, y: 48 },
        label: 'Rotate to Rozhok',
        notes: 'Clean up remaining loot and third party',
        order: 2
      },
      {
        id: 'm3',
        type: 'vehicle-spawn',
        coordinates: { x: 54, y: 46 },
        label: 'Grab Vehicle',
        notes: 'Get vehicle for zone rotation',
        order: 3
      }
    ]
  },
  {
    id: 'erangel-passive',
    mapId: 'erangel',
    name: 'Edge Survivor',
    description: 'Passive strategy for consistent top 10 finishes. Avoid early fights, loot safely, position well.',
    playStyle: 'passive',
    squadSize: 4,
    createdAt: '2024-01-01',
    author: 'BGMI Pro',
    markers: [
      {
        id: 'm1',
        type: 'safe-zone',
        coordinates: { x: 25, y: 25 },
        label: 'Primorsk - Safe Landing',
        notes: 'Corner drop, low competition',
        order: 1
      },
      {
        id: 'm2',
        type: 'loot-route',
        coordinates: { x: 28, y: 28 },
        label: 'Loot Nearby Compounds',
        notes: 'Take your time, full loot',
        order: 2
      },
      {
        id: 'm3',
        type: 'cover-position',
        coordinates: { x: 35, y: 35 },
        label: 'Rotate Early to Zone',
        notes: 'Get center position before others',
        order: 3
      }
    ]
  },
  {
    id: 'livik-rush',
    mapId: 'livik',
    name: 'Castle Rush',
    description: 'Fast-paced Livik strategy. Dominate Midstein castle and control center.',
    playStyle: 'aggressive',
    squadSize: 4,
    createdAt: '2024-01-01',
    author: 'BGMI Pro',
    markers: [
      {
        id: 'm1',
        type: 'hotdrop',
        coordinates: { x: 50, y: 50 },
        label: 'Midstein Castle',
        notes: 'Land on roof, control throne room',
        order: 1
      },
      {
        id: 'm2',
        type: 'sniper-spot',
        coordinates: { x: 50, y: 48 },
        label: 'Castle Walls',
        notes: 'Use walls for sniping rotations',
        order: 2
      }
    ]
  },
  {
    id: 'sanhok-bootcamp',
    mapId: 'sanhok',
    name: 'Bootcamp Domination',
    description: 'Control the center of Sanhok. High risk, high reward strategy.',
    playStyle: 'aggressive',
    squadSize: 4,
    createdAt: '2024-01-01',
    author: 'BGMI Pro',
    markers: [
      {
        id: 'm1',
        type: 'hotdrop',
        coordinates: { x: 50, y: 50 },
        label: 'Bootcamp Main',
        notes: 'Roof landing, control main building',
        order: 1
      },
      {
        id: 'm2',
        type: 'cover-position',
        coordinates: { x: 48, y: 52 },
        label: 'Secondary Buildings',
        notes: 'Clear surrounding buildings',
        order: 2
      }
    ]
  }
]

export const getStrategiesByMap = (mapId: string): Strategy[] => {
  return preBuiltStrategies.filter(s => s.mapId === mapId)
}

export const getStrategiesByPlayStyle = (playStyle: string): Strategy[] => {
  return preBuiltStrategies.filter(s => s.playStyle === playStyle)
}
