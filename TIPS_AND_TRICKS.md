# 🎯 BGMI Strategy Hub - Tips & Tricks

## 🖱️ Interactive Map Controls

### Mouse Controls
- **Left Click + Drag** - Pan the map
- **Scroll Wheel** - Zoom in/out
- **Click Marker** - View location details
- **Double Click** - Quick zoom in

### Touch Controls (Mobile)
- **Pinch** - Zoom in/out
- **Swipe** - Pan the map
- **Tap Marker** - View location details
- **Double Tap** - Quick zoom

### Control Buttons
- **+ Button** - Zoom in
- **- Button** - Zoom out
- **⊡ Button** - Reset view to center
- **📍 Button** - Toggle location labels

---

## 🎨 UI Navigation Tips

### Home Page
- Scroll down to see all sections
- Click any map card to view details
- Use "Explore Maps" button for quick access
- Statistics update automatically

### Map Detail Page
- **Back to Maps** link at top
- Filter locations using buttons
- Click location cards to highlight on map
- Strategies section shows pre-built plans

### Mobile Menu
- Tap hamburger icon (☰) to open menu
- Menu auto-closes when selecting page
- Swipe-friendly navigation

---

## 🔍 Finding Locations

### By Type
1. Go to map detail page
2. Use filter buttons:
   - **All Locations** - Show everything
   - **Hot Drops** - High-risk areas
   - **Safe Zones** - Low-risk areas
   - **Compounds** - Building clusters

### By Map Click
1. Click any marker on the map
2. Page auto-scrolls to location card
3. Card highlights with blue ring
4. Click again to deselect

### Visual Indicators
- **🔴 Red Markers** - Hot drops (extreme danger)
- **🟢 Green Markers** - Safe zones (low danger)
- **🔵 Blue Markers** - Compounds (moderate)
- **🟡 Yellow Markers** - Vehicle spawns
- **🟣 Purple Markers** - Sniper spots

---

## 📊 Understanding Location Data

### Loot Tier Badges
- **LOW** - Basic loot only
- **MEDIUM** - Decent gear available
- **HIGH** - Great loot, worth the risk
- **EXTREME** - Best loot on map

### Danger Level Badges
- **SAFE** - Rarely contested
- **MODERATE** - Some competition
- **HIGH** - Often contested
- **EXTREME** - Always hot (Pochinki, School, etc.)

### Pro Tips
- Each location has 3-4 expert tips
- Tips cover landing, looting, and escaping
- Based on competitive play patterns

---

## 🎯 Strategy System

### Pre-Built Strategies
- **Aggressive** - Red badge, high-risk plays
- **Passive** - Green badge, survival-focused
- **Balanced** - Blue badge, flexible approach

### Strategy Details
- **Waypoints** - Number of marked locations
- **Squad Size** - 1, 2, or 4 players
- **Author** - Strategy creator
- **Markers** - Ordered waypoints with notes

---

## 🎨 Customization Tips

### For Developers

#### Quick Color Changes
```css
/* Edit src/index.css */
--primary: 217.2 91.2% 59.8%;  /* Main blue */
--destructive: 0 62.8% 30.6%;  /* Red for danger */
```

#### Add New Map
```typescript
// src/data/maps.ts
{
  id: 'new-map',
  name: 'New Map Name',
  size: '4x4 km',
  description: 'Map description',
  terrain: ['Type1', 'Type2'],
  bestFor: ['Feature1', 'Feature2']
}
```

#### Add New Location
```typescript
// src/data/locations.ts
{
  id: 'unique-id',
  mapId: 'map-id',
  name: 'Location Name',
  type: 'hotdrop', // or safe-zone, compound, etc.
  coordinates: { x: 50, y: 50 }, // percentage
  lootTier: 'high',
  description: 'Description here',
  tips: ['Tip 1', 'Tip 2', 'Tip 3'],
  dangerLevel: 'extreme'
}
```

---

## 🚀 Performance Tips

### For Best Experience
1. **Use Chrome/Edge** - Best performance
2. **Enable Hardware Acceleration** - Smoother animations
3. **Close Unused Tabs** - More memory for app
4. **Update Browser** - Latest features

### Mobile Optimization
1. **Use WiFi** - Faster loading
2. **Close Background Apps** - Better performance
3. **Landscape Mode** - Better map view
4. **Full Screen** - More screen space

---

## 🎮 Gameplay Tips (BGMI)

### Hot Drop Strategy
1. Mark location before plane
2. Land on rooftops when possible
3. Grab weapon immediately
4. Listen for footsteps
5. Have exit plan ready

### Safe Drop Strategy
1. Drop at map edges
2. Loot multiple compounds
3. Get vehicle early
4. Rotate to center circle
5. Avoid early fights

### Mid-Game Rotation
1. Check circle early
2. Use vehicles wisely
3. Avoid open fields
4. Use cover positions
5. Third-party carefully

---

## 🔧 Troubleshooting

### Map Not Loading?
- Refresh page (F5)
- Clear browser cache
- Check internet connection
- Try different browser

### Markers Not Clickable?
- Zoom in closer
- Try clicking center of marker
- Disable browser extensions
- Check if labels are on

### Slow Performance?
- Close other tabs
- Disable browser extensions
- Update graphics drivers
- Use lighter browser

### Mobile Issues?
- Rotate to landscape
- Zoom out then back in
- Refresh page
- Clear app cache

---

## 📱 Mobile-Specific Tips

### Best Practices
1. **Two-Finger Pinch** - Zoom control
2. **Tap and Hold** - See location name
3. **Swipe Gently** - Smooth panning
4. **Portrait for Lists** - Better card view
5. **Landscape for Maps** - Better map view

### Battery Saving
- Lower screen brightness
- Close when not in use
- Use WiFi instead of data
- Enable battery saver mode

---

## 🎯 Pro User Tips

### Keyboard Shortcuts (Desktop)
- **Ctrl + F** - Search (browser)
- **F5** - Refresh page
- **Ctrl + +** - Zoom in browser
- **Ctrl + -** - Zoom out browser
- **Ctrl + 0** - Reset browser zoom

### Browser DevTools
- **F12** - Open developer tools
- **Ctrl + Shift + I** - Inspect element
- **Ctrl + Shift + M** - Mobile view toggle

### Bookmarking
- Bookmark favorite maps
- Save strategy pages
- Create bookmark folder
- Use browser sync

---

## 📊 Data Organization

### Location Coordinates
- **X: 0-100** - Left to right
- **Y: 0-100** - Top to bottom
- **50, 50** - Map center
- Percentages for responsiveness

### Map Sizes
- **8x8 km** - Erangel, Miramar
- **6x6 km** - Vikendi
- **4x4 km** - Sanhok
- **2x2 km** - Livik

---

## 🎨 Visual Hierarchy

### Color Meanings
- **Blue** - Primary actions, links
- **Red** - Danger, aggressive
- **Green** - Safe, passive
- **Yellow** - Warning, vehicles
- **Purple** - Special, sniper
- **Gray** - Neutral, disabled

### Badge Colors
- **Default (Blue)** - Standard info
- **Secondary (Gray)** - Less important
- **Success (Green)** - Positive
- **Warning (Yellow)** - Caution
- **Destructive (Red)** - Danger

---

## 💡 Hidden Features

### Easter Eggs
- Ping animation on selected markers
- Smooth scroll to location cards
- Gradient backgrounds (placeholders for real maps)
- Responsive grid system

### Advanced Features
- LocalStorage for preferences (future)
- Zustand state management (ready)
- Custom hooks for data (implemented)
- Type-safe throughout

---

## 🚀 Future Features Preview

### Coming Soon
- Real BGMI map images
- User authentication
- Save custom strategies
- Share via URL
- Community strategies
- Mobile app version

### Requested Features
- Route drawing
- Distance calculator
- Circle predictor
- Weapon locations
- Loot heatmap

---

## 📚 Learning Resources

### BGMI Gameplay
- Official BGMI website
- Pro player streams
- Tournament VODs
- Community guides

### Web Development
- React documentation
- TypeScript handbook
- Tailwind CSS docs
- Vite guide

---

## 🎯 Best Practices

### For Players
1. Study map before playing
2. Learn 2-3 drop spots well
3. Practice rotations
4. Know vehicle spawns
5. Adapt to play style

### For Developers
1. Keep components small
2. Use TypeScript types
3. Follow naming conventions
4. Comment complex logic
5. Test on mobile

---

## 🏆 Achievement Ideas

### Explore All Maps
- [ ] View Erangel
- [ ] View Miramar
- [ ] View Sanhok
- [ ] View Vikendi
- [ ] View Livik

### Try All Features
- [ ] Use map zoom
- [ ] Click a marker
- [ ] Filter locations
- [ ] View a strategy
- [ ] Test on mobile

---

## 🎮 Final Tips

1. **Bookmark This App** - Quick access
2. **Share with Squad** - Team coordination
3. **Update Regularly** - New features coming
4. **Provide Feedback** - Help improve
5. **Have Fun!** - Most important

---

**Remember: The best strategy is the one that works for you! 🎯**

Good luck on the battlefield! 🏆
