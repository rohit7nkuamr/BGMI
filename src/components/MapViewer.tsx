import { useState } from 'react'
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch'
import { ZoomIn, ZoomOut, Maximize, MapPin } from 'lucide-react'
import { Location } from '@/types'
import Button from './ui/Button'
import { cn } from '@/utils/cn'

interface MapViewerProps {
  mapId?: string
  locations: Location[]
  onLocationClick?: (location: Location) => void
  selectedLocation?: Location
}

export default function MapViewer({ 
  locations, 
  onLocationClick,
  selectedLocation 
}: MapViewerProps) {
  const [showLabels, setShowLabels] = useState(true)

  return (
    <div className="relative w-full h-full bg-secondary/20 rounded-lg overflow-hidden border">
      <TransformWrapper
        initialScale={1}
        minScale={0.5}
        maxScale={4}
        centerOnInit
      >
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            {/* Controls - Larger touch targets for mobile */}
            <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
              <Button
                size="icon"
                variant="secondary"
                onClick={() => zoomIn()}
                title="Zoom In"
                className="md:h-10 md:w-10 h-12 w-12 touch-manipulation"
              >
                <ZoomIn className="h-5 w-5 md:h-4 md:w-4" />
              </Button>
              <Button
                size="icon"
                variant="secondary"
                onClick={() => zoomOut()}
                title="Zoom Out"
                className="md:h-10 md:w-10 h-12 w-12 touch-manipulation"
              >
                <ZoomOut className="h-5 w-5 md:h-4 md:w-4" />
              </Button>
              <Button
                size="icon"
                variant="secondary"
                onClick={() => resetTransform()}
                title="Reset View"
                className="md:h-10 md:w-10 h-12 w-12 touch-manipulation"
              >
                <Maximize className="h-5 w-5 md:h-4 md:w-4" />
              </Button>
              <Button
                size="icon"
                variant={showLabels ? "default" : "secondary"}
                onClick={() => setShowLabels(!showLabels)}
                title="Toggle Labels"
                className="md:h-10 md:w-10 h-12 w-12 touch-manipulation"
              >
                <MapPin className="h-5 w-5 md:h-4 md:w-4" />
              </Button>
            </div>

            {/* Map Content */}
            <TransformComponent
              wrapperClass="!w-full !h-full"
              contentClass="!w-full !h-full"
            >
              <div className="relative w-full h-full min-h-[600px]">
                {/* Map Background - Placeholder gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 via-yellow-900/20 to-blue-900/20">
                  {/* Grid overlay for visual reference */}
                  <svg className="w-full h-full opacity-20">
                    <defs>
                      <pattern
                        id="grid"
                        width="50"
                        height="50"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 50 0 L 0 0 0 50"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="0.5"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </div>

                {/* Location Markers */}
                {locations.map((location) => {
                  const isSelected = selectedLocation?.id === location.id
                  
                  // Convert percentage coordinates to actual positions
                  const x = `${location.coordinates.x}%`
                  const y = `${location.coordinates.y}%`

                  return (
                    <div
                      key={location.id}
                      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group touch-manipulation"
                      style={{ left: x, top: y }}
                      onClick={() => onLocationClick?.(location)}
                    >
                      {/* Larger touch target for mobile */}
                      <div className="p-2 -m-2">
                        {/* Marker Pin */}
                        <div
                          className={cn(
                            'relative transition-all duration-200',
                            isSelected ? 'scale-125' : 'group-hover:scale-110 group-active:scale-110'
                          )}
                        >
                          {/* Ping animation for selected */}
                          {isSelected && (
                            <span className="absolute inset-0 animate-ping">
                              <MapPin className="h-8 w-8 md:h-8 md:w-8 text-primary" />
                            </span>
                          )}
                          
                          {/* Main pin - Larger on mobile */}
                          <MapPin
                            className={cn(
                              'h-10 w-10 md:h-8 md:w-8 drop-shadow-lg',
                              location.type === 'hotdrop' && 'text-red-500',
                              location.type === 'safe-zone' && 'text-green-500',
                              location.type === 'compound' && 'text-blue-500',
                              location.type === 'vehicle-spawn' && 'text-yellow-500',
                              location.type === 'sniper-spot' && 'text-purple-500',
                              location.type === 'cover-position' && 'text-gray-400',
                              location.type === 'landmark' && 'text-cyan-500',
                              isSelected && 'text-primary'
                            )}
                          />
                        </div>
                      </div>

                      {/* Label */}
                      {showLabels && (
                        <div
                          className={cn(
                            'absolute top-full mt-1 left-1/2 transform -translate-x-1/2',
                            'bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium',
                            'whitespace-nowrap border shadow-lg',
                            'opacity-0 group-hover:opacity-100 transition-opacity',
                            isSelected && 'opacity-100'
                          )}
                        >
                          {location.name}
                        </div>
                      )}
                    </div>
                  )
                })}

                {/* Center indicator */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-2 h-2 bg-primary rounded-full opacity-50" />
                </div>
              </div>
            </TransformComponent>
          </>
        )}
      </TransformWrapper>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 border shadow-lg">
        <p className="text-xs font-semibold mb-2">Location Types</p>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-red-500" />
            <span>Hot Drop</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-green-500" />
            <span>Safe Zone</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-blue-500" />
            <span>Compound</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-yellow-500" />
            <span>Vehicle</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-purple-500" />
            <span>Sniper Spot</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3 w-3 text-cyan-500" />
            <span>Landmark</span>
          </div>
        </div>
      </div>
    </div>
  )
}
