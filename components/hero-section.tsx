"use client"

import { Sparkles, TrendingUp, Clock } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/10 py-16 md:py-24">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-2xl" />
      <div className="absolute bottom-10 right-20 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Discover 10,000+ restaurants
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
            Find Your Perfect
            <span className="text-primary block">Dining Experience</span>
          </h1>

          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty">
            Explore the best restaurants in your city. From local favorites to hidden gems, discover amazing food just
            around the corner.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-primary mb-1">
                <TrendingUp className="w-5 h-5" />
                <span className="text-2xl md:text-3xl font-bold">10K+</span>
              </div>
              <p className="text-sm text-muted-foreground">Restaurants</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-primary mb-1">
                <Sparkles className="w-5 h-5" />
                <span className="text-2xl md:text-3xl font-bold">50+</span>
              </div>
              <p className="text-sm text-muted-foreground">Cuisines</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-primary mb-1">
                <Clock className="w-5 h-5" />
                <span className="text-2xl md:text-3xl font-bold">30 min</span>
              </div>
              <p className="text-sm text-muted-foreground">Avg. Delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
