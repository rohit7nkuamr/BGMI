import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, MapPin, Target, Shield, Zap } from 'lucide-react'
import { getMapById } from '@/data/maps'
import { getLocationsByMap } from '@/data/locations'
import { getStrategiesByMap } from '@/data/strategies'
import LocationCard from '@/components/LocationCard'
import GraphicalMapViewer from '@/components/GraphicalMapViewer'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { useState } from 'react'
import { Location } from '@/types'

export default function MapDetail() {
  const { mapId } = useParams<{ mapId: string }>()
  const map = mapId ? getMapById(mapId) : undefined
  const locations = mapId ? getLocationsByMap(mapId) : []
  const strategies = mapId ? getStrategiesByMap(mapId) : []
  
  const [filterType, setFilterType] = useState<string>('all')
  const [selectedLocation, setSelectedLocation] = useState<Location | undefined>()

  if (!map) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Map Not Found</h1>
        <Link to="/">
          <Button>Go Back Home</Button>
        </Link>
      </div>
    )
  }

  const filteredLocations = filterType === 'all' 
    ? locations 
    : locations.filter(loc => loc.type === filterType)

  const locationTypes = [
    { value: 'all', label: 'All Locations', icon: MapPin },
    { value: 'hotdrop', label: 'Hot Drops', icon: Zap },
    { value: 'safe-zone', label: 'Safe Zones', icon: Shield },
    { value: 'compound', label: 'Compounds', icon: Target },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative py-12 md:py-20 border-b bg-gradient-to-br from-primary/20 to-secondary/20">
        <div className="container mx-auto px-4">
          <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Maps
          </Link>
          
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-4">
              <h1 className="text-4xl md:text-5xl font-bold">{map.name}</h1>
              <Badge variant="secondary" className="text-base px-3 py-1">
                {map.size}
              </Badge>
            </div>
            <p className="text-lg text-muted-foreground mb-6">
              {map.description}
            </p>
            
            <div className="flex flex-wrap gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Terrain Types</p>
                <div className="flex flex-wrap gap-2">
                  {map.terrain.map((terrain) => (
                    <Badge key={terrain} variant="outline">
                      {terrain}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-2">Best For</p>
                <div className="flex flex-wrap gap-2">
                  {map.bestFor.map((feature) => (
                    <Badge key={feature} variant="secondary">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Viewer */}
      <section className="py-8 border-b bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="mb-4">
            <h2 className="text-2xl font-bold mb-2">Interactive Map</h2>
            <p className="text-muted-foreground">
              Zoom, pan, and click on markers to explore locations. Use the controls on the right to navigate.
            </p>
          </div>
          <Card className="overflow-hidden">
            <div className="h-[600px]">
              <GraphicalMapViewer
                mapId={mapId!}
                locations={locations}
                selectedLocation={selectedLocation}
                onLocationClick={(location: Location) => {
                  setSelectedLocation(location)
                  // Scroll to location card
                  const element = document.getElementById(`location-${location.id}`)
                  element?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
                }}
              />
            </div>
          </Card>
        </div>
      </section>

      {/* Strategies Section */}
      {strategies.length > 0 && (
        <section className="py-12 border-b">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6">Pre-Built Strategies</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {strategies.map((strategy) => (
                <Card key={strategy.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {strategy.name}
                      <Badge variant={
                        strategy.playStyle === 'aggressive' ? 'destructive' :
                        strategy.playStyle === 'passive' ? 'success' : 'default'
                      }>
                        {strategy.playStyle}
                      </Badge>
                    </CardTitle>
                    <CardDescription>{strategy.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        {strategy.markers.length} waypoints • {strategy.squadSize} player squad
                      </p>
                      <Link to={`/strategy/${mapId}`}>
                        <Button variant="outline" className="w-full">
                          View Strategy
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Locations Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
            <h2 className="text-2xl font-bold">Key Locations</h2>
            
            <div className="flex flex-wrap gap-2">
              {locationTypes.map((type) => {
                const Icon = type.icon
                return (
                  <Button
                    key={type.value}
                    variant={filterType === type.value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType(type.value)}
                    className="flex items-center gap-2"
                  >
                    <Icon className="h-4 w-4" />
                    {type.label}
                  </Button>
                )
              })}
            </div>
          </div>

          {filteredLocations.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLocations.map((location) => (
                <div 
                  key={location.id} 
                  id={`location-${location.id}`}
                  className={selectedLocation?.id === location.id ? 'ring-2 ring-primary rounded-lg' : ''}
                >
                  <LocationCard 
                    location={location}
                    onClick={() => setSelectedLocation(location)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <p className="text-muted-foreground">
                No locations found for this filter. Try selecting a different category.
              </p>
            </Card>
          )}
        </div>
      </section>
    </div>
  )
}
