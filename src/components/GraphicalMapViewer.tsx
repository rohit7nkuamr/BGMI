import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Location } from '@/types'
import Button from './ui/Button'
import { ZoomIn, ZoomOut, Maximize, Compass, Layers, Navigation } from 'lucide-react'

interface GraphicalMapViewerProps {
  mapId: string
  locations: Location[]
  selectedLocation?: Location
  onLocationClick?: (location: Location) => void
}

export default function GraphicalMapViewer({
  mapId,
  locations,
  selectedLocation,
  onLocationClick
}: GraphicalMapViewerProps) {
  const mapRef = useRef<L.Map | null>(null)
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const markersRef = useRef<Map<string, L.Marker>>(new Map())
  const [currentZoom, setCurrentZoom] = useState(3)

  // Enhanced map configurations
  const mapConfigs: Record<string, { center: [number, number]; zoom: number; maxZoom: number; name: string }> = {
    erangel: { center: [0, 0], zoom: 3, maxZoom: 6, name: 'Erangel' },
    miramar: { center: [0, 0], zoom: 3, maxZoom: 6, name: 'Miramar' },
    sanhok: { center: [0, 0], zoom: 3, maxZoom: 6, name: 'Sanhok' },
    vikendi: { center: [0, 0], zoom: 3, maxZoom: 6, name: 'Vikendi' },
    livik: { center: [0, 0], zoom: 3, maxZoom: 6, name: 'Livik' }
  }

  const config = mapConfigs[mapId] || mapConfigs.erangel

  // Enhanced marker icons with better graphics
  const getMarkerIcon = (location: Location, isSelected: boolean) => {
    const colors: Record<string, { main: string; glow: string }> = {
      'hotdrop': { main: '#ef4444', glow: 'rgba(239, 68, 68, 0.4)' },
      'safe-zone': { main: '#22c55e', glow: 'rgba(34, 197, 94, 0.4)' },
      'compound': { main: '#3b82f6', glow: 'rgba(59, 130, 246, 0.4)' },
      'vehicle-spawn': { main: '#eab308', glow: 'rgba(234, 179, 8, 0.4)' },
      'sniper-spot': { main: '#a855f7', glow: 'rgba(168, 85, 247, 0.4)' },
      'cover-position': { main: '#9ca3af', glow: 'rgba(156, 163, 175, 0.4)' },
      'landmark': { main: '#06b6d4', glow: 'rgba(6, 182, 212, 0.4)' }
    }

    const colorScheme = colors[location.type] || colors['compound']
    const color = isSelected ? '#3b82f6' : colorScheme.main
    const glow = isSelected ? 'rgba(59, 130, 246, 0.6)' : colorScheme.glow
    const size = isSelected ? 48 : 36

    return L.divIcon({
      className: 'custom-graphical-marker',
      html: `
        <div class="marker-container" style="position: relative; width: ${size}px; height: ${size}px;">
          ${isSelected ? `
            <div class="pulse-ring" style="
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              width: ${size + 20}px;
              height: ${size + 20}px;
              border-radius: 50%;
              background: ${glow};
              animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
            "></div>
          ` : ''}
          
          <div class="marker-glow" style="
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: ${size + 10}px;
            height: ${size + 10}px;
            border-radius: 50%;
            background: radial-gradient(circle, ${glow} 0%, transparent 70%);
            filter: blur(8px);
          "></div>
          
          <div class="marker-pin" style="
            position: relative;
            width: ${size}px;
            height: ${size}px;
            filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.4));
            transition: all 0.3s ease;
          ">
            <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" stroke="white" stroke-width="1.5">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3" fill="white"></circle>
            </svg>
          </div>
          
          ${isSelected ? `
            <div class="marker-label" style="
              position: absolute;
              top: -8px;
              left: 50%;
              transform: translateX(-50%);
              background: linear-gradient(135deg, ${color} 0%, ${color}dd 100%);
              color: white;
              padding: 4px 12px;
              border-radius: 12px;
              font-size: 11px;
              font-weight: 600;
              white-space: nowrap;
              box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
              border: 1px solid rgba(255, 255, 255, 0.2);
            ">${location.name}</div>
          ` : ''}
        </div>
      `,
      iconSize: [size, size],
      iconAnchor: [size / 2, size],
      popupAnchor: [0, -size - 10]
    })
  }

  // Initialize map with enhanced graphics
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return

    const map = L.map(mapContainerRef.current, {
      center: config.center,
      zoom: config.zoom,
      maxZoom: config.maxZoom,
      minZoom: 2,
      zoomControl: false,
      attributionControl: false,
      zoomAnimation: true,
      fadeAnimation: true,
      markerZoomAnimation: true
    })

    // Track zoom changes
    map.on('zoomend', () => {
      setCurrentZoom(map.getZoom())
    })

    // Load map image with fallback
    const imageBounds: L.LatLngBoundsExpression = [[-50, -50], [50, 50]]
    
    const tryLoadImage = (formats: string[], index = 0) => {
      if (index >= formats.length) {
        loadFallbackBackground()
        return
      }

      const mapImagePath = `/maps/${mapId}.${formats[index]}`
      const img = new Image()
      
      img.onload = () => {
        L.imageOverlay(mapImagePath, imageBounds, {
          opacity: 1,
          interactive: false,
          className: 'map-image-overlay'
        }).addTo(map)
      }
      
      img.onerror = () => {
        tryLoadImage(formats, index + 1)
      }
      
      img.src = mapImagePath
    }

    const loadFallbackBackground = () => {
      // Enhanced gradient background
      const canvas = document.createElement('canvas')
      canvas.width = 2048
      canvas.height = 2048
      const ctx = canvas.getContext('2d')
      
      if (ctx) {
        // Create gradient
        const gradient = ctx.createRadialGradient(1024, 1024, 0, 1024, 1024, 1024)
        gradient.addColorStop(0, '#1a4d2e')
        gradient.addColorStop(0.5, '#2d5a3d')
        gradient.addColorStop(1, '#1a3a2e')
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, 2048, 2048)
        
        // Add grid pattern
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)'
        ctx.lineWidth = 2
        for (let i = 0; i < 2048; i += 256) {
          ctx.beginPath()
          ctx.moveTo(i, 0)
          ctx.lineTo(i, 2048)
          ctx.stroke()
          ctx.beginPath()
          ctx.moveTo(0, i)
          ctx.lineTo(2048, i)
          ctx.stroke()
        }
      }
      
      const dataUrl = canvas.toDataURL()
      L.imageOverlay(dataUrl, imageBounds, {
        opacity: 1,
        interactive: false
      }).addTo(map)
    }

    tryLoadImage(['jpg', 'jpeg', 'png'])
    
    map.setMaxBounds(imageBounds)
    map.fitBounds(imageBounds)

    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [mapId])

  // Add/update markers with enhanced graphics
  useEffect(() => {
    if (!mapRef.current) return

    const map = mapRef.current

    markersRef.current.forEach(marker => marker.remove())
    markersRef.current.clear()

    locations.forEach(location => {
      const lat = -(location.coordinates.y - 50) * 0.01
      const lng = (location.coordinates.x - 50) * 0.01

      const isSelected = selectedLocation?.id === location.id
      const icon = getMarkerIcon(location, isSelected)

      const marker = L.marker([lat, lng], { 
        icon,
        riseOnHover: true,
        riseOffset: 250
      })
        .addTo(map)
        .bindPopup(`
          <div class="graphical-popup" style="min-width: 280px; font-family: system-ui, -apple-system, sans-serif;">
            <div style="
              background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
              color: white;
              padding: 16px;
              margin: -12px -12px 12px -12px;
              border-radius: 8px 8px 0 0;
            ">
              <h3 style="
                font-weight: 700;
                margin: 0 0 8px 0;
                font-size: 18px;
                text-shadow: 0 2px 4px rgba(0,0,0,0.3);
              ">${location.name}</h3>
              <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                <span style="
                  background: rgba(59, 130, 246, 0.2);
                  border: 1px solid rgba(59, 130, 246, 0.4);
                  color: #60a5fa;
                  padding: 4px 10px;
                  border-radius: 12px;
                  font-size: 11px;
                  font-weight: 600;
                  text-transform: uppercase;
                ">${location.lootTier} Loot</span>
                <span style="
                  background: ${location.dangerLevel === 'extreme' ? 'rgba(239, 68, 68, 0.2)' : 
                               location.dangerLevel === 'high' ? 'rgba(249, 115, 22, 0.2)' : 
                               location.dangerLevel === 'moderate' ? 'rgba(234, 179, 8, 0.2)' : 
                               'rgba(34, 197, 94, 0.2)'};
                  border: 1px solid ${location.dangerLevel === 'extreme' ? 'rgba(239, 68, 68, 0.4)' : 
                                     location.dangerLevel === 'high' ? 'rgba(249, 115, 22, 0.4)' : 
                                     location.dangerLevel === 'moderate' ? 'rgba(234, 179, 8, 0.4)' : 
                                     'rgba(34, 197, 94, 0.4)'};
                  color: ${location.dangerLevel === 'extreme' ? '#f87171' : 
                          location.dangerLevel === 'high' ? '#fb923c' : 
                          location.dangerLevel === 'moderate' ? '#facc15' : 
                          '#4ade80'};
                  padding: 4px 10px;
                  border-radius: 12px;
                  font-size: 11px;
                  font-weight: 600;
                  text-transform: uppercase;
                ">${location.dangerLevel} Risk</span>
              </div>
            </div>
            <p style="
              margin: 0 0 12px 0;
              font-size: 14px;
              line-height: 1.5;
              color: #64748b;
            ">${location.description}</p>
            <div style="
              background: #f8fafc;
              padding: 12px;
              border-radius: 6px;
              border-left: 3px solid #3b82f6;
            ">
              <strong style="
                display: block;
                margin-bottom: 8px;
                color: #1e293b;
                font-size: 13px;
              ">💡 Pro Tips:</strong>
              <ul style="
                margin: 0;
                padding-left: 20px;
                font-size: 13px;
                color: #475569;
                line-height: 1.6;
              ">
                ${location.tips.slice(0, 3).map(tip => `<li style="margin-bottom: 4px;">${tip}</li>`).join('')}
              </ul>
            </div>
          </div>
        `, {
          maxWidth: 300,
          className: 'custom-popup'
        })

      marker.on('click', () => {
        onLocationClick?.(location)
      })

      marker.on('mouseover', () => {
        marker.openPopup()
      })

      markersRef.current.set(location.id, marker)

      if (isSelected) {
        marker.openPopup()
        map.setView([lat, lng], Math.max(map.getZoom(), 4), { animate: true })
      }
    })
  }, [locations, selectedLocation, onLocationClick])

  const handleZoomIn = () => mapRef.current?.zoomIn()
  const handleZoomOut = () => mapRef.current?.zoomOut()
  const handleReset = () => {
    if (mapRef.current) {
      mapRef.current.setView(config.center, config.zoom, { animate: true })
    }
  }

  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden border-2 border-primary/20 shadow-2xl">
      {/* Map Container */}
      <div ref={mapContainerRef} className="w-full h-full min-h-[600px]" />

      {/* Enhanced Controls */}
      <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
        <Button
          size="icon"
          variant="default"
          onClick={handleZoomIn}
          title="Zoom In"
          className="md:h-12 md:w-12 h-14 w-14 touch-manipulation shadow-xl bg-gradient-to-br from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 border-2 border-white/20"
        >
          <ZoomIn className="h-6 w-6 md:h-5 md:w-5" />
        </Button>
        <Button
          size="icon"
          variant="default"
          onClick={handleZoomOut}
          title="Zoom Out"
          className="md:h-12 md:w-12 h-14 w-14 touch-manipulation shadow-xl bg-gradient-to-br from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 border-2 border-white/20"
        >
          <ZoomOut className="h-6 w-6 md:h-5 md:w-5" />
        </Button>
        <Button
          size="icon"
          variant="default"
          onClick={handleReset}
          title="Reset View"
          className="md:h-12 md:w-12 h-14 w-14 touch-manipulation shadow-xl bg-gradient-to-br from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 border-2 border-white/20"
        >
          <Maximize className="h-6 w-6 md:h-5 md:w-5" />
        </Button>
      </div>

      {/* Map Info Overlay */}
      <div className="absolute top-4 left-4 z-[1000] bg-gradient-to-br from-background/95 to-background/90 backdrop-blur-md rounded-lg p-4 border-2 border-primary/20 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
            <Navigation className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-lg">{config.name}</h3>
            <p className="text-xs text-muted-foreground">Zoom: {currentZoom}x | {locations.length} Locations</p>
          </div>
        </div>
      </div>

      {/* Enhanced Legend */}
      <div className="absolute bottom-4 left-4 bg-gradient-to-br from-background/95 to-background/90 backdrop-blur-md rounded-lg p-4 border-2 border-primary/20 shadow-xl z-[1000] max-w-xs">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-bold flex items-center gap-2">
            <Layers className="h-4 w-4 text-primary" />
            Location Types
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-500 shadow-lg shadow-red-500/50"></div>
            <span className="font-medium">Hot Drop</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-green-500 shadow-lg shadow-green-500/50"></div>
            <span className="font-medium">Safe Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50"></div>
            <span className="font-medium">Compound</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-yellow-500 shadow-lg shadow-yellow-500/50"></div>
            <span className="font-medium">Vehicle</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-purple-500 shadow-lg shadow-purple-500/50"></div>
            <span className="font-medium">Sniper</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-cyan-500 shadow-lg shadow-cyan-500/50"></div>
            <span className="font-medium">Landmark</span>
          </div>
        </div>
      </div>

      {/* Compass Indicator */}
      <div className="absolute top-4 right-1/2 translate-x-1/2 z-[1000] bg-gradient-to-br from-background/95 to-background/90 backdrop-blur-md rounded-full p-3 border-2 border-primary/20 shadow-xl">
        <Compass className="h-6 w-6 text-primary animate-pulse" />
      </div>

      {/* Enhanced CSS */}
      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(1.5);
          }
        }

        .leaflet-container {
          background: #0a0f1a;
          font-family: system-ui, -apple-system, sans-serif;
        }

        .map-image-overlay {
          image-rendering: -webkit-optimize-contrast;
          image-rendering: crisp-edges;
        }

        .custom-graphical-marker {
          background: transparent !important;
          border: none !important;
        }

        .marker-container:hover .marker-pin {
          transform: scale(1.1);
        }

        .leaflet-popup-content-wrapper {
          border-radius: 12px;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2);
          padding: 0;
          overflow: hidden;
          border: 2px solid rgba(59, 130, 246, 0.2);
        }

        .leaflet-popup-content {
          margin: 12px;
          max-height: 400px;
          overflow-y: auto;
        }

        .leaflet-popup-tip {
          background: white;
          border: 2px solid rgba(59, 130, 246, 0.2);
        }

        .custom-popup .leaflet-popup-close-button {
          color: white;
          font-size: 24px;
          padding: 8px;
        }

        .custom-popup .leaflet-popup-close-button:hover {
          color: #60a5fa;
        }

        /* Smooth scrollbar for popup */
        .leaflet-popup-content::-webkit-scrollbar {
          width: 6px;
        }

        .leaflet-popup-content::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 3px;
        }

        .leaflet-popup-content::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 3px;
        }

        .leaflet-popup-content::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  )
}
