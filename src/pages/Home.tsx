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
      {/* Hero Section with Animated Background */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-[#0a0f1a] via-[#0f1729] to-[#1a1f2e]">
        {/* Animated Map Backgrounds */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[url('/maps/erangel.jpg')] bg-cover bg-center animate-bg-slide-1" style={{ animationDelay: '0s' }} />
          <div className="absolute inset-0 bg-[url('/maps/miramar.jpg')] bg-cover bg-center animate-bg-slide-2" style={{ animationDelay: '5s' }} />
          <div className="absolute inset-0 bg-[url('/maps/sanhok.jpg')] bg-cover bg-center animate-bg-slide-3" style={{ animationDelay: '10s' }} />
          <div className="absolute inset-0 bg-[url('/maps/vikendi.jpg')] bg-cover bg-center animate-bg-slide-4" style={{ animationDelay: '15s' }} />
          <div className="absolute inset-0 bg-[url('/maps/livik.jpg')] bg-cover bg-center animate-bg-slide-5" style={{ animationDelay: '20s' }} />
        </div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSg1OSwgMTMwLCAyNDYsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            {/* Animated Logo */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                {/* Outer pulsing ring */}
                <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" style={{ animationDuration: '2s' }} />
                {/* Middle ring */}
                <div className="absolute inset-2 rounded-full bg-primary/30 animate-pulse" />
                {/* Logo container */}
                <div className="relative h-24 w-24 rounded-full bg-gradient-to-br from-primary via-primary/80 to-primary/60 flex items-center justify-center shadow-2xl shadow-primary/50 border-4 border-primary/30">
                  <Target className="h-12 w-12 text-white animate-spin-slow" />
                </div>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Master Every Map in{' '}
              <span className="bg-gradient-to-r from-primary via-blue-400 to-primary bg-clip-text text-transparent animate-gradient">
                BGMI
              </span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Your ultimate strategy companion for Battlegrounds Mobile India. 
              Explore interactive maps, learn pro strategies, and dominate the battlefield.
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <a 
                href="#maps" 
                className="group inline-flex items-center justify-center rounded-md bg-gradient-to-r from-primary to-blue-600 text-white hover:from-primary/90 hover:to-blue-700 h-12 px-8 font-medium transition-all shadow-lg shadow-primary/50 hover:shadow-xl hover:shadow-primary/60 hover:scale-105"
              >
                Explore Maps
                <Map className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#features" 
                className="inline-flex items-center justify-center rounded-md border-2 border-primary/50 bg-background/50 backdrop-blur-sm hover:bg-primary/10 hover:border-primary h-12 px-8 font-medium transition-all hover:scale-105"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
        
        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float-1" />
          <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-blue-400 rounded-full animate-float-2" />
          <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-primary rounded-full animate-float-3" />
          <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-blue-400 rounded-full animate-float-4" />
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
