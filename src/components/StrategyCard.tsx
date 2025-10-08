import { Link } from 'react-router-dom'
import { Strategy } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card'
import Badge from './ui/Badge'
import Button from './ui/Button'
import { Users, MapPin, Bookmark } from 'lucide-react'

interface StrategyCardProps {
  strategy: Strategy
  onSave?: (strategyId: string) => void
  isSaved?: boolean
}

export default function StrategyCard({ strategy, onSave, isSaved }: StrategyCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="flex-1">{strategy.name}</CardTitle>
          <Badge
            variant={
              strategy.playStyle === 'aggressive'
                ? 'destructive'
                : strategy.playStyle === 'passive'
                ? 'success'
                : 'default'
            }
          >
            {strategy.playStyle}
          </Badge>
        </div>
        <CardDescription>{strategy.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span>{strategy.markers.length} waypoints</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{strategy.squadSize} player{strategy.squadSize > 1 ? 's' : ''}</span>
          </div>
        </div>

        {strategy.author && (
          <p className="text-xs text-muted-foreground">
            By {strategy.author}
          </p>
        )}

        <div className="flex gap-2">
          <Link to={`/strategy/${strategy.mapId}`} className="flex-1">
            <Button variant="default" className="w-full">
              View Details
            </Button>
          </Link>
          {onSave && (
            <Button
              variant={isSaved ? 'default' : 'outline'}
              size="icon"
              onClick={() => onSave(strategy.id)}
              title={isSaved ? 'Saved' : 'Save Strategy'}
            >
              <Bookmark className={isSaved ? 'fill-current' : ''} />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
