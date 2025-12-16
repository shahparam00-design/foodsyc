"use client"

import { useState } from "react"
import { MapPin, ChevronDown, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const cities = [
  { name: "All Cities", count: 100 },
  { name: "Mumbai", count: 25 },
  { name: "Delhi", count: 22 },
  { name: "Bangalore", count: 18 },
  { name: "Chennai", count: 15 },
  { name: "Hyderabad", count: 20 },
]

const cuisines = ["All Cuisines", "Indian", "Chinese", "Italian", "Japanese", "Mexican", "Thai"]

interface CityFilterProps {
  onCityChange?: (city: string) => void
  onCuisineChange?: (cuisine: string) => void
}

export function CityFilter({ onCityChange, onCuisineChange }: CityFilterProps) {
  const [selectedCity, setSelectedCity] = useState("All Cities")
  const [selectedCuisine, setSelectedCuisine] = useState("All Cuisines")

  const handleCityChange = (city: string) => {
    setSelectedCity(city)
    onCityChange?.(city)
    // Trigger custom event for restaurant grid
    window.dispatchEvent(new CustomEvent("cityChange", { detail: city }))
  }

  const handleCuisineChange = (cuisine: string) => {
    setSelectedCuisine(cuisine)
    onCuisineChange?.(cuisine)
    window.dispatchEvent(new CustomEvent("cuisineChange", { detail: cuisine }))
  }

  return (
    <section className="sticky top-16 z-40 bg-background/95 backdrop-blur-sm border-b border-border py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          {/* City Filter */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="rounded-full border-border hover:border-primary hover:bg-primary/5 transition-all duration-200 bg-transparent"
              >
                <MapPin className="w-4 h-4 mr-2 text-primary" />
                {selectedCity}
                <ChevronDown className="w-4 h-4 ml-2 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              {cities.map((city) => (
                <DropdownMenuItem
                  key={city.name}
                  onClick={() => handleCityChange(city.name)}
                  className={`cursor-pointer ${selectedCity === city.name ? "bg-primary/10 text-primary" : ""}`}
                >
                  <span className="flex-1">{city.name}</span>
                  <span className="text-xs text-muted-foreground">{city.count}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Cuisine Filter */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="rounded-full border-border hover:border-primary hover:bg-primary/5 transition-all duration-200 bg-transparent"
              >
                <Filter className="w-4 h-4 mr-2 text-primary" />
                {selectedCuisine}
                <ChevronDown className="w-4 h-4 ml-2 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-40">
              {cuisines.map((cuisine) => (
                <DropdownMenuItem
                  key={cuisine}
                  onClick={() => handleCuisineChange(cuisine)}
                  className={`cursor-pointer ${selectedCuisine === cuisine ? "bg-primary/10 text-primary" : ""}`}
                >
                  {cuisine}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Quick Filters */}
          <div className="flex gap-2 ml-auto flex-wrap">
            {["Top Rated", "Fast Delivery", "Pure Veg"].map((filter) => (
              <Button
                key={filter}
                variant="ghost"
                size="sm"
                className="rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary text-sm"
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
