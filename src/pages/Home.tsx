import { Target, Map, Zap, Shield, TrendingUp } from 'lucide-react'
import { bgmiMaps } from '@/data/maps'
import MapCard from '@/components/MapCard'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'

export default function Home() {
  const features = [
    {
      icon: Map,
      title: 'Interactive Maps',
      description: 'Explore detailed maps with zoom and pan capabilities for all BGMI locations'
    },
    {
      icon: Target,
      title: 'Strategic Locations',
      description: 'Discover hot drops, safe zones, loot routes, and tactical positions'
    },
    {
      icon: Zap,
      title: 'Pro Strategies',
      description: 'Learn from pre-built strategies or create your own custom game plans'
    },
    {
      icon: Shield,
      title: 'Survival Tips',
      description: 'Get expert tips for each location to maximize your survival chances'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="flex justify-center">
              <Target className="h-20 w-20 text-primary animate-pulse" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Master Every Map in{' '}
              <span className="text-primary">BGMI</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Your ultimate strategy companion for Battlegrounds Mobile India. 
              Explore interactive maps, learn pro strategies, and dominate the battlefield.
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <a href="#maps" className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 font-medium transition-colors">
                Explore Maps
              </a>
              <a href="#features" className="inline-flex items-center justify-center rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground h-11 px-8 font-medium transition-colors">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">5+</div>
              <div className="text-sm text-muted-foreground mt-1">Maps Covered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">100+</div>
              <div className="text-sm text-muted-foreground mt-1">Locations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">50+</div>
              <div className="text-sm text-muted-foreground mt-1">Strategies</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">
                <TrendingUp className="h-8 w-8 inline" />
              </div>
              <div className="text-sm text-muted-foreground mt-1">Win Rate Boost</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to Win
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive tools and guides to help you become a BGMI champion
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Maps Section */}
      <section id="maps" className="py-20 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Explore All BGMI Maps
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Detailed guides and strategies for every map in Battlegrounds Mobile India
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bgmiMaps.map((map) => (
              <MapCard key={map.id} map={map} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-br from-primary/20 to-secondary/20 border-primary/20">
            <CardHeader className="text-center space-y-4 pb-8">
              <CardTitle className="text-3xl md:text-4xl">
                Ready to Dominate?
              </CardTitle>
              <CardDescription className="text-lg">
                Start exploring maps and strategies to improve your gameplay today
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center pb-8">
              <a 
                href="#maps" 
                className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 font-medium transition-colors"
              >
                Get Started Now
              </a>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
