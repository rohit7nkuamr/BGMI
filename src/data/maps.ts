import { BGMIMap } from '@/types'

export const bgmiMaps: BGMIMap[] = [
  {
    id: 'erangel',
    name: 'Erangel',
    size: '8x8 km',
    description: 'The classic battle royale map with diverse terrain including cities, military bases, and open fields. Perfect for all play styles.',
    imageUrl: '/maps/erangel.jpg',
    thumbnail: '/maps/erangel-thumb.jpg',
    terrain: ['Urban', 'Rural', 'Military', 'Coastal'],
    bestFor: ['Balanced gameplay', 'Long-range combat', 'Vehicle rotations']
  },
  {
    id: 'miramar',
    name: 'Miramar',
    size: '8x8 km',
    description: 'Desert map with vast open spaces, perfect for long-range engagements. Features cities, canyons, and elevated positions.',
    imageUrl: '/maps/miramar.jpg',
    thumbnail: '/maps/miramar-thumb.jpg',
    terrain: ['Desert', 'Urban', 'Canyon', 'Elevated'],
    bestFor: ['Sniper gameplay', 'Vehicle combat', 'Strategic positioning']
  },
  {
    id: 'sanhok',
    name: 'Sanhok',
    size: '4x4 km',
    description: 'Tropical jungle map with dense vegetation and fast-paced action. Smaller circle means constant engagement.',
    imageUrl: '/maps/sanhok.jpg',
    thumbnail: '/maps/sanhok-thumb.jpg',
    terrain: ['Jungle', 'Ruins', 'Caves', 'Rivers'],
    bestFor: ['Fast-paced action', 'Close combat', 'Aggressive play']
  },
  {
    id: 'vikendi',
    name: 'Vikendi',
    size: '6x6 km',
    description: 'Snow-covered map with unique tracking mechanics. Features castles, cosmodrome, and winter landscapes.',
    imageUrl: '/maps/vikendi.jpg',
    thumbnail: '/maps/vikendi-thumb.jpg',
    terrain: ['Snow', 'Castle', 'Cosmodrome', 'Villages'],
    bestFor: ['Tracking enemies', 'Mid-range combat', 'Tactical gameplay']
  },
  {
    id: 'livik',
    name: 'Livik',
    size: '2x2 km',
    description: 'The smallest and fastest map with Nordic theme. Intense action from start to finish with unique features like waterfalls and hot springs.',
    imageUrl: '/maps/livik.jpg',
    thumbnail: '/maps/livik-thumb.jpg',
    terrain: ['Nordic', 'Waterfall', 'Hot Springs', 'Volcano'],
    bestFor: ['Quick matches', 'Intense combat', 'Practice aim']
  },
  {
    id: 'rondo',
    name: 'Rondo',
    size: '2x2 km',
    description: 'The newest addition to BGMI! A compact urban map with futuristic elements, vertical gameplay, and fast-paced action. Features high-tech buildings and unique combat zones.',
    imageUrl: '/maps/rondo.jpg',
    thumbnail: '/maps/rondo-thumb.jpg',
    terrain: ['Urban', 'Futuristic', 'Vertical', 'Tech'],
    bestFor: ['Quick matches', 'Close combat', 'Vertical gameplay']
  }
]

export const getMapById = (id: string): BGMIMap | undefined => {
  return bgmiMaps.find(map => map.id === id)
}

export const getMapsByTerrain = (terrain: string): BGMIMap[] => {
  return bgmiMaps.filter(map => 
    map.terrain.some(t => t.toLowerCase().includes(terrain.toLowerCase()))
  )
}
