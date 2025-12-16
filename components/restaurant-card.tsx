"use client"

import { useState } from "react"
import { Star, Clock, IndianRupee, X, ChevronRight, Sparkles } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Restaurant } from "@/lib/restaurant-data"

interface RestaurantCardProps {
  restaurant: Restaurant
  index: number
}

export function RestaurantCard({ restaurant, index }: RestaurantCardProps) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <>
      <Card
        className="group overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 cursor-pointer bg-card"
        style={{ animationDelay: `${index * 50}ms` }}
        onClick={() => setShowMenu(true)}
      >
        {/* Image Section */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={restaurant.image || "/placeholder.svg"}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Overlay badges */}
          {restaurant.discount && (
            <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground font-semibold">
              {restaurant.discount}
            </Badge>
          )}

          {!restaurant.isOpen && (
            <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
              <span className="text-card font-semibold text-lg">Currently Closed</span>
            </div>
          )}

          {/* Gradient overlay */}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-foreground/60 to-transparent" />

          {/* Rating badge on image */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-card/95 backdrop-blur-sm px-2 py-1 rounded-md">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span className="font-semibold text-foreground text-sm">{restaurant.rating}</span>
            <span className="text-muted-foreground text-xs">({restaurant.reviews})</span>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-foreground text-lg leading-tight line-clamp-1 group-hover:text-primary transition-colors">
              {restaurant.name}
            </h3>
          </div>

          <p className="text-muted-foreground text-sm mb-3">
            {restaurant.cuisine} • {restaurant.city}
          </p>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{restaurant.deliveryTime} min</span>
            </div>
            <div className="flex items-center gap-1">
              <IndianRupee className="w-4 h-4" />
              <span>₹{restaurant.priceForTwo} for two</span>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="w-full mt-4 text-primary hover:text-primary hover:bg-primary/10 group/btn"
          >
            View Menu
            <ChevronRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </div>
      </Card>

      {/* Menu Modal */}
      {showMenu && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setShowMenu(false)}
        >
          <div
            className="bg-card rounded-2xl max-w-lg w-full max-h-[80vh] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="relative">
              <img
                src={restaurant.image || "/placeholder.svg"}
                alt={restaurant.name}
                className="w-full h-40 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-3 right-3 bg-card/80 hover:bg-card rounded-full"
                onClick={() => setShowMenu(false)}
              >
                <X className="w-5 h-5" />
              </Button>
              <div className="absolute bottom-4 left-4 right-4">
                <h2 className="text-2xl font-bold text-card">{restaurant.name}</h2>
                <p className="text-card/80">
                  {restaurant.cuisine} • {restaurant.city}
                </p>
              </div>
            </div>

            {/* Menu Items */}
            <div className="p-4 overflow-y-auto max-h-[50vh]">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                Popular Items
              </h3>
              <div className="space-y-4">
                {restaurant.menu.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-secondary transition-colors"
                  >
                    <div
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                        item.isVeg ? "border-green-600" : "border-red-600"
                      }`}
                    >
                      <div className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? "bg-green-600" : "bg-red-600"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-foreground">{item.name}</h4>
                        {item.isBestseller && (
                          <Badge variant="secondary" className="text-xs bg-amber-100 text-amber-700 border-none">
                            Bestseller
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                      <p className="text-sm font-semibold text-foreground mt-1">₹{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-border">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full">
                Order Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
