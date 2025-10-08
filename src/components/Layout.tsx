import { ReactNode } from 'react'
import Header from './Header'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <footer className="border-t py-6 md:py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>BGMI Strategy Hub © 2024 - Battlegrounds Mobile India Strategy Guide</p>
          <p className="mt-2">Not affiliated with Krafton or BGMI. For educational purposes only.</p>
        </div>
      </footer>
    </div>
  )
}
