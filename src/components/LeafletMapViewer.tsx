import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Location } from '@/types'
import Button from './ui/Button'
import { ZoomIn, ZoomOut, Maximize } from 'lucide-react'

interface LeafletMapViewerProps {
  mapId: string
  locations: Location[]
  selectedLocation?: Location
  onLocationClick?: (location: Location) => void
}

export default function LeafletMapViewer({
  mapId,
  locations,
  selectedLocation,
  onLocationClick
}: LeafletMapViewerProps) {
  const mapRef = useRef<L.Map | null>(null)
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const markersRef = useRef<Map<string, L.Marker>>(new Map())

  // Map configurations for different BGMI maps
  const mapConfigs: Record<string, { center: [number, number]; zoom: number; maxZoom: number }> = {
    erangel: { center: [0, 0], zoom: 3, maxZoom: 6 },
    miramar: { center: [0, 0], zoom: 3, maxZoom: 6 },
    sanhok: { center: [0, 0], zoom: 3, maxZoom: 6 },
    vikendi: { center: [0, 0], zoom: 3, maxZoom: 6 },
    livik: { center: [0, 0], zoom: 3, maxZoom: 6 }
  }

  const config = mapConfigs[mapId] || mapConfigs.erangel

  // Custom marker icons based on location type
  const getMarkerIcon = (location: Location, isSelected: boolean) => {
    const colors: Record<string, string> = {
      'hotdrop': '#ef4444',
      'safe-zone': '#22c55e',
      'compound': '#3b82f6',
      'vehicle-spawn': '#eab308',
      'sniper-spot': '#a855f7',
      'cover-position': '#9ca3af',
      'landmark': '#06b6d4'
    }

    const color = isSelected ? '#3b82f6' : (colors[location.type] || '#3b82f6')
    const size = isSelected ? 40 : 32

    return L.divIcon({
      className: 'custom-marker',
      html: `
        <div style="position: relative; width: ${size}px; height: ${size}px;">
          ${isSelected ? `
            <div style="
              position: absolute;
              top: 0;
              left: 0;
              width: ${size}px;
              height: ${size}px;
              animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
            ">
              <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
          ` : ''}
          <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" stroke="white" stroke-width="2" style="filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
        </div>
      `,
      iconSize: [size, size],
      iconAnchor: [size / 2, size],
      popupAnchor: [0, -size]
    })
  }

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return

    // Create map
    const map = L.map(mapContainerRef.current, {
      center: config.center,
      zoom: config.zoom,
      maxZoom: config.maxZoom,
      minZoom: 2,
      zoomControl: false,
      attributionControl: false
    })

    // Try to load real map image (supports .jpg, .jpeg, .png), fallback to gradient background
    const imageBounds: L.LatLngBoundsExpression = [[-50, -50], [50, 50]]
    
    // Try multiple image formats
    const tryLoadImage = (formats: string[], index = 0) => {
      if (index >= formats.length) {
        // No image found, use gradient background
        loadFallbackBackground()
        return
      }

      const mapImagePath = `/maps/${mapId}.${formats[index]}`
      const img = new Image()
      
      img.onload = () => {
        // Image exists, use it as overlay
        L.imageOverlay(mapImagePath, imageBounds, {
          opacity: 1,
          interactive: false
        }).addTo(map)
      }
      
      img.onerror = () => {
        // Try next format
        tryLoadImage(formats, index + 1)
      }
      
      img.src = mapImagePath
    }

    const loadFallbackBackground = () => {
      // Image doesn't exist, use gradient background with grid
      L.tileLayer('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', {
        maxZoom: config.maxZoom,
        tileSize: 256
      }).addTo(map)

      // Add grid overlay for reference
      const GridLayerWithTiles = L.GridLayer.extend({
        createTile: function(coords: L.Coords) {
          const tile = document.createElement('canvas')
          const ctx = tile.getContext('2d')
          if (ctx) {
            tile.width = 256
            tile.height = 256
            ctx.strokeStyle = '#666'
            ctx.lineWidth = 1
            ctx.strokeRect(0, 0, 256, 256)
            ctx.fillStyle = '#999'
            ctx.font = '12px monospace'
            ctx.fillText(`${coords.x},${coords.y},${coords.z}`, 10, 20)
          }
          return tile
        }
      })
      
      // @ts-ignore - Leaflet extend pattern
      const gridLayer = new GridLayerWithTiles({
        tileSize: 256,
        opacity: 0.1
      })
      gridLayer.addTo(map)
    }

    // Try to load image in order: jpg, jpeg, png
    tryLoadImage(['jpg', 'jpeg', 'png'])
    
    // Set map bounds
    map.setMaxBounds(imageBounds)
    map.fitBounds(imageBounds)

    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [mapId])

  // Add/update markers
  useEffect(() => {
    if (!mapRef.current) return

    const map = mapRef.current

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove())
    markersRef.current.clear()

    // Add new markers
    locations.forEach(location => {
      // Convert percentage coordinates to lat/lng
      // For a simple implementation, we map 0-100% to lat/lng bounds
      const lat = -(location.coordinates.y - 50) * 0.01 // Invert Y axis
      const lng = (location.coordinates.x - 50) * 0.01

      const isSelected = selectedLocation?.id === location.id
      const icon = getMarkerIcon(location, isSelected)

      const marker = L.marker([lat, lng], { icon })
        .addTo(map)
        .bindPopup(`
          <div style="min-width: 200px;">
            <h3 style="font-weight: bold; margin-bottom: 8px; font-size: 16px;">${location.name}</h3>
            <p style="margin-bottom: 8px; font-size: 14px; color: #666;">${location.description}</p>
            <div style="display: flex; gap: 8px; margin-bottom: 8px;">
              <span style="background: #3b82f6; color: white; padding: 2px 8px; border-radius: 12px; font-size: 12px;">
                ${location.lootTier.toUpperCase()} Loot
              </span>
              <span style="background: ${location.dangerLevel === 'extreme' ? '#ef4444' : location.dangerLevel === 'high' ? '#f97316' : location.dangerLevel === 'moderate' ? '#eab308' : '#22c55e'}; color: white; padding: 2px 8px; border-radius: 12px; font-size: 12px;">
                ${location.dangerLevel.toUpperCase()} Risk
              </span>
            </div>
            <div style="font-size: 13px;">
              <strong>Tips:</strong>
              <ul style="margin: 4px 0; padding-left: 20px;">
                ${location.tips.slice(0, 3).map(tip => `<li>${tip}</li>`).join('')}
              </ul>
            </div>
          </div>
        `)

      marker.on('click', () => {
        onLocationClick?.(location)
      })

      markersRef.current.set(location.id, marker)

      // Open popup for selected location
      if (isSelected) {
        marker.openPopup()
        map.setView([lat, lng], map.getZoom())
      }
    })
  }, [locations, selectedLocation, onLocationClick])

  // Map controls
  const handleZoomIn = () => {
    mapRef.current?.zoomIn()
  }

  const handleZoomOut = () => {
    mapRef.current?.zoomOut()
  }

  const handleReset = () => {
    if (mapRef.current) {
      mapRef.current.setView(config.center, config.zoom)
    }
  }

  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden border">
      {/* Map Container */}
      <div ref={mapContainerRef} className="w-full h-full min-h-[600px]" />

      {/* Controls */}
      <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
        <Button
          size="icon"
          variant="secondary"
          onClick={handleZoomIn}
          title="Zoom In"
          className="md:h-10 md:w-10 h-12 w-12 touch-manipulation shadow-lg"
        >
          <ZoomIn className="h-5 w-5 md:h-4 md:w-4" />
        </Button>
        <Button
          size="icon"
          variant="secondary"
          onClick={handleZoomOut}
          title="Zoom Out"
          className="md:h-10 md:w-10 h-12 w-12 touch-manipulation shadow-lg"
        >
          <ZoomOut className="h-5 w-5 md:h-4 md:w-4" />
        </Button>
        <Button
          size="icon"
          variant="secondary"
          onClick={handleReset}
          title="Reset View"
          className="md:h-10 md:w-10 h-12 w-12 touch-manipulation shadow-lg"
        >
          <Maximize className="h-5 w-5 md:h-4 md:w-4" />
        </Button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 border shadow-lg z-[1000]">
        <p className="text-xs font-semibold mb-2">Location Types</p>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span>Hot Drop</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span>Safe Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <span>Compound</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <span>Vehicle</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-purple-500" />
            <span>Sniper Spot</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-cyan-500" />
            <span>Landmark</span>
          </div>
        </div>
      </div>

      {/* Add ping animation CSS */}
      <style>{`
        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        .leaflet-container {
          background: linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(234, 179, 8, 0.1) 50%, rgba(59, 130, 246, 0.1) 100%);
        }
        .custom-marker {
          background: transparent !important;
          border: none !important;
        }
        .leaflet-popup-content-wrapper {
          border-radius: 8px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
        .leaflet-popup-content {
          margin: 12px;
        }
      `}</style>
    </div>
  )
}
