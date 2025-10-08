# BGMI Strategy Hub 🎮

A comprehensive strategy web application for BGMI (Battlegrounds Mobile India) featuring interactive maps, location guides, and tactical strategies for all game maps.

## Features

- 🗺️ **Interactive Maps** - Explore all BGMI maps with zoom and pan
- 📍 **Strategic Locations** - Hot drops, safe zones, loot routes
- 🎯 **Tactical Markers** - Vehicle spawns, sniper spots, cover positions
- 💾 **Save Strategies** - Create and save your custom strategies
- 📱 **Mobile Responsive** - Optimized for mobile devices
- 🎨 **Modern UI** - Beautiful interface with smooth animations

## Maps Included

- Erangel (8x8)
- Miramar (8x8)
- Sanhok (4x4)
- Vikendi (6x6)
- Livik (2x2)

## Tech Stack

- **React 18** with TypeScript
- **Vite** - Fast build tool
- **TailwindCSS** - Styling
- **React Router** - Navigation
- **Zustand** - State management
- **Lucide React** - Icons

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/           # Page components
├── data/            # Map and location data
├── hooks/           # Custom React hooks
├── utils/           # Helper functions
├── types/           # TypeScript type definitions
└── styles/          # Global styles
```

## 🚀 Deployment

### Quick Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

### Deploy to GitHub Pages

```bash
# Install gh-pages
npm i -D gh-pages

# Add to package.json scripts
"deploy": "gh-pages -d dist"

# Deploy
npm run build
npm run deploy
```

**See [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) for detailed deployment guide.**

## 📚 Documentation

- **[QUICK_START.md](./QUICK_START.md)** - Get started in 30 seconds
- **[DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)** - Full developer guide
- **[FEATURES.md](./FEATURES.md)** - Complete feature list
- **[DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md)** - Deployment guide
- **[TIPS_AND_TRICKS.md](./TIPS_AND_TRICKS.md)** - Usage tips

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## License

MIT License

---

**Live Demo:** Coming soon! 🚀
