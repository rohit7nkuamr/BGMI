import { Link } from 'react-router-dom'
import { MapPin, Users, Zap } from 'lucide-react'
import { BGMIMap } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card'
import Badge from './ui/Badge'
import Button from './ui/Button'

interface MapCardProps {
  map: BGMIMap
}

export default function MapCard({ map }: MapCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
      <div className="relative h-48 bg-gradient-to-br from-primary/20 to-secondary/20 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <MapPin className="h-24 w-24 text-primary/30 group-hover:scale-110 transition-transform" />
        </div>
        <div className="absolute top-4 right-4">
          <Badge variant="secondary">{map.size}</Badge>
        </div>
      </div>
      
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          {map.name}
        </CardTitle>
        <CardDescription>{map.description}</CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center text-sm text-muted-foreground">
            <Zap className="h-4 w-4 mr-2" />
            <span className="font-medium">Terrain:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {map.terrain.map((terrain) => (
              <Badge key={terrain} variant="outline">
                {terrain}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center text-sm text-muted-foreground">
            <Users className="h-4 w-4 mr-2" />
            <span className="font-medium">Best For:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {map.bestFor.map((feature) => (
              <Badge key={feature} variant="secondary">
                {feature}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex gap-2 pt-4">
          <Link to={`/map/${map.id}`} className="flex-1">
            <Button className="w-full" variant="default">
              View Map
            </Button>
          </Link>
          <Link to={`/strategy/${map.id}`} className="flex-1">
            <Button className="w-full" variant="outline">
              Strategies
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
