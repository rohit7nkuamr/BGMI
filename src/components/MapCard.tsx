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
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group hover:scale-[1.02]">
      <div className="relative h-48 overflow-hidden">
        {/* Map Image Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
          style={{ 
            backgroundImage: `url(${map.imageUrl})`,
            backgroundPosition: 'center'
          }}
        />
        
        {/* Gradient Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        {/* Fallback if image doesn't load */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 -z-10" />
        
        {/* Map Pin Icon (subtle) */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <MapPin className="h-24 w-24 text-white group-hover:scale-110 transition-transform" />
        </div>
        
        {/* Size Badge */}
        <div className="absolute top-4 right-4 z-10">
          <Badge variant="secondary" className="backdrop-blur-sm bg-background/80">
            {map.size}
          </Badge>
        </div>
        
        {/* Map Name Overlay */}
        <div className="absolute bottom-4 left-4 z-10">
          <h3 className="text-2xl font-bold text-white drop-shadow-lg">
            {map.name}
          </h3>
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
