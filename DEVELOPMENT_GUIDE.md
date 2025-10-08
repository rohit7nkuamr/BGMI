# BGMI Strategy Hub - Development Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation & Running

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Card, Badge)
│   ├── Header.tsx      # Navigation header
│   ├── Layout.tsx      # Main layout wrapper
│   ├── MapCard.tsx     # Map preview card
│   ├── MapViewer.tsx   # Interactive map component
│   ├── LocationCard.tsx # Location detail card
│   ├── StrategyCard.tsx # Strategy card
│   ├── FilterBar.tsx   # Filter component
│   ├── SearchBar.tsx   # Search component
│   └── StatsCard.tsx   # Statistics card
│
├── pages/              # Page components
│   ├── Home.tsx        # Landing page
│   ├── MapDetail.tsx   # Map detail with interactive viewer
│   └── StrategyBuilder.tsx # Strategy creation page
│
├── data/               # Static data
│   ├── maps.ts         # BGMI map data
│   ├── locations.ts    # Location data for each map
│   └── strategies.ts   # Pre-built strategies
│
├── hooks/              # Custom React hooks
│   └── useLocalStorage.ts # localStorage hook
│
├── store/              # State management
│   └── useStore.ts     # Zustand store
│
├── types/              # TypeScript definitions
│   └── index.ts        # All type definitions
│
├── utils/              # Utility functions
│   └── cn.ts           # Class name utility
│
├── App.tsx             # Main app component
├── main.tsx            # App entry point
└── index.css           # Global styles
```

## 🎨 Tech Stack

### Core
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server

### Styling
- **TailwindCSS** - Utility-first CSS
- **CSS Variables** - Theme customization

### Routing & State
- **React Router** - Client-side routing
- **Zustand** - Lightweight state management

### UI Components
- **Custom Components** - Built with Tailwind
- **Lucide React** - Icon library
- **react-zoom-pan-pinch** - Interactive map controls

## 🗺️ Features Implemented

### ✅ Core Features
- [x] Responsive layout with header and footer
- [x] Home page with hero section
- [x] Map listing with cards
- [x] Interactive map viewer with zoom/pan
- [x] Location markers with click interaction
- [x] Location detail cards
- [x] Pre-built strategies
- [x] Filter system for locations
- [x] Mobile-responsive design

### 🎯 Map Data Included

#### Erangel (8x8)
- Pochinki, School, Military Base
- Georgopol, Rozhok, Mylta Power

#### Livik (2x2)
- Midstein, Blomster
- Waterfall, Iceborg

#### Sanhok (4x4)
- Bootcamp, Paradise Resort
- Ruins

### 📊 Data Structure

#### Map Object
```typescript
{
  id: string
  name: string
  size: string
  description: string
  terrain: string[]
  bestFor: string[]
}
```

#### Location Object
```typescript
{
  id: string
  mapId: string
  name: string
  type: LocationType
  coordinates: { x: number, y: number }
  lootTier: 'low' | 'medium' | 'high' | 'extreme'
  description: string
  tips: string[]
  dangerLevel: 'safe' | 'moderate' | 'high' | 'extreme'
}
```

#### Strategy Object
```typescript
{
  id: string
  mapId: string
  name: string
  description: string
  markers: StrategyMarker[]
  playStyle: 'aggressive' | 'passive' | 'balanced'
  squadSize: 1 | 2 | 4
}
```

## 🎨 Customization

### Theme Colors
Edit `src/index.css` to customize the color scheme:

```css
:root {
  --primary: 217.2 91.2% 59.8%;
  --secondary: 217.2 32.6% 17.5%;
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* ... more colors */
}
```

### Adding New Maps

1. Add map data to `src/data/maps.ts`:
```typescript
{
  id: 'new-map',
  name: 'New Map',
  size: '4x4 km',
  description: 'Description here',
  terrain: ['Urban', 'Desert'],
  bestFor: ['Fast gameplay']
}
```

2. Add locations to `src/data/locations.ts`:
```typescript
export const newMapLocations: Location[] = [
  {
    id: 'location-1',
    mapId: 'new-map',
    name: 'Location Name',
    type: 'hotdrop',
    coordinates: { x: 50, y: 50 },
    lootTier: 'high',
    description: 'Description',
    tips: ['Tip 1', 'Tip 2'],
    dangerLevel: 'high'
  }
]
```

### Adding New Strategies

Add to `src/data/strategies.ts`:
```typescript
{
  id: 'strategy-id',
  mapId: 'map-id',
  name: 'Strategy Name',
  description: 'Description',
  playStyle: 'aggressive',
  squadSize: 4,
  markers: [
    {
      id: 'm1',
      type: 'hotdrop',
      coordinates: { x: 50, y: 50 },
      label: 'Drop Here',
      notes: 'Additional notes',
      order: 1
    }
  ]
}
```

## 🔧 Development Tips

### Hot Reload
Vite provides instant hot module replacement. Changes to components will reflect immediately.

### Type Safety
Always define types for new data structures in `src/types/index.ts`.

### Component Creation
Follow the existing pattern:
1. Create component in `src/components/`
2. Use TypeScript interfaces for props
3. Style with Tailwind classes
4. Export as default

### State Management
- Use Zustand store for global state
- Use React useState for local component state
- Use localStorage hook for persistent data

## 🚀 Next Steps & Enhancements

### Recommended Features to Add

1. **Real Map Images**
   - Replace gradient backgrounds with actual BGMI map images
   - Add to `public/maps/` directory

2. **User Authentication**
   - Firebase Auth or similar
   - Save strategies to cloud

3. **Advanced Strategy Builder**
   - Drag-and-drop markers
   - Draw routes on map
   - Share via URL

4. **Community Features**
   - User-submitted strategies
   - Rating system
   - Comments

5. **Mobile App**
   - React Native version
   - Offline support

6. **Analytics**
   - Track popular locations
   - Strategy effectiveness

## 📱 Mobile Optimization

The app is fully responsive with breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1400px

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
npx kill-port 5173
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Type Errors
Ensure all imports use the `@/` alias defined in `tsconfig.json`.

## 📄 License

MIT License - Feel free to use for personal or commercial projects.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

---

**Happy Coding! 🎮**
