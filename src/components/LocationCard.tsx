import { Location } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card'
import Badge from './ui/Badge'
import { MapPin, AlertTriangle, Package, Lightbulb } from 'lucide-react'

interface LocationCardProps {
  location: Location
  onClick?: () => void
}

export default function LocationCard({ location, onClick }: LocationCardProps) {
  const lootColors = {
    low: 'secondary',
    medium: 'warning',
    high: 'success',
    extreme: 'default'
  } as const

  const dangerColors = {
    safe: 'success',
    moderate: 'warning',
    high: 'destructive',
    extreme: 'destructive'
  } as const

  return (
    <Card 
      className="hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              {location.name}
            </CardTitle>
            <CardDescription className="mt-1">
              {location.description}
            </CardDescription>
          </div>
        </div>
        <div className="flex gap-2 mt-3">
          <Badge variant={lootColors[location.lootTier]}>
            <Package className="h-3 w-3 mr-1" />
            {location.lootTier.toUpperCase()} Loot
          </Badge>
          <Badge variant={dangerColors[location.dangerLevel]}>
            <AlertTriangle className="h-3 w-3 mr-1" />
            {location.dangerLevel.toUpperCase()} Risk
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <Lightbulb className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium mb-2">Pro Tips:</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                {location.tips.slice(0, 3).map((tip, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
