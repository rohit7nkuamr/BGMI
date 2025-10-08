import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Save, Share2, Plus, Trash2 } from 'lucide-react'
import { getMapById } from '@/data/maps'
import { getStrategiesByMap } from '@/data/strategies'
import Button from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'

export default function StrategyBuilder() {
  const { mapId } = useParams<{ mapId: string }>()
  const map = mapId ? getMapById(mapId) : undefined
  const strategies = mapId ? getStrategiesByMap(mapId) : []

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

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative py-8 border-b bg-gradient-to-br from-primary/20 to-secondary/20">
        <div className="container mx-auto px-4">
          <Link 
            to={`/map/${mapId}`} 
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to {map.name}
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Strategy Builder
              </h1>
              <p className="text-muted-foreground">
                Create custom strategies for {map.name}
              </p>
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" className="flex items-center gap-2">
                <Share2 className="h-4 w-4" />
                Share
              </Button>
              <Button className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Save Strategy
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Strategy Canvas */}
          <div className="lg:col-span-2">
            <Card className="h-[600px]">
              <CardHeader>
                <CardTitle>Strategy Map</CardTitle>
                <CardDescription>
                  Click on the map to add markers and create your custom strategy
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative h-96 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center border-2 border-dashed border-border">
                  <div className="text-center space-y-4">
                    <Plus className="h-16 w-16 text-muted-foreground mx-auto" />
                    <div>
                      <p className="font-medium">Interactive Strategy Builder</p>
                      <p className="text-sm text-muted-foreground">
                        Coming soon: Click to add waypoints, routes, and tactical markers
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Marker Tools */}
            <Card>
              <CardHeader>
                <CardTitle>Add Markers</CardTitle>
                <CardDescription>
                  Select a marker type to place on the map
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  { type: 'hotdrop', label: 'Hot Drop', color: 'destructive' },
                  { type: 'safe-zone', label: 'Safe Zone', color: 'success' },
                  { type: 'loot-route', label: 'Loot Route', color: 'default' },
                  { type: 'vehicle-spawn', label: 'Vehicle', color: 'secondary' },
                  { type: 'sniper-spot', label: 'Sniper Spot', color: 'warning' },
                  { type: 'cover-position', label: 'Cover', color: 'outline' },
                ].map((marker) => (
                  <Button
                    key={marker.type}
                    variant="outline"
                    className="w-full justify-start"
                  >
                    <Badge variant={marker.color as any} className="mr-2">
                      {marker.label}
                    </Badge>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Pre-built Strategies */}
            <Card>
              <CardHeader>
                <CardTitle>Pre-Built Strategies</CardTitle>
                <CardDescription>
                  Load a template to get started
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {strategies.length > 0 ? (
                  strategies.map((strategy) => (
                    <div
                      key={strategy.id}
                      className="p-3 border rounded-lg hover:bg-accent transition-colors cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <p className="font-medium text-sm">{strategy.name}</p>
                        <Badge variant="outline" className="text-xs">
                          {strategy.playStyle}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {strategy.markers.length} waypoints
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No pre-built strategies available
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Current Markers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Your Markers</span>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </CardTitle>
                <CardDescription>
                  Markers you've placed on the map
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center py-4">
                  No markers added yet
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
