"use client"

import { useState, useEffect } from "react"
import { restaurants, getRestaurantsByCity, getRestaurantsByCuisine, type Restaurant } from "@/lib/restaurant-data"
import { RestaurantCard } from "./restaurant-card"

export function RestaurantGrid() {
  const [filteredRestaurants, setFilteredRestaurants] = useState<Restaurant[]>(restaurants)
  const [selectedCity, setSelectedCity] = useState("All Cities")
  const [selectedCuisine, setSelectedCuisine] = useState("All Cuisines")

  useEffect(() => {
    const handleCityChange = (e: CustomEvent<string>) => {
      setSelectedCity(e.detail)
    }
    const handleCuisineChange = (e: CustomEvent<string>) => {
      setSelectedCuisine(e.detail)
    }

    window.addEventListener("cityChange", handleCityChange as EventListener)
    window.addEventListener("cuisineChange", handleCuisineChange as EventListener)

    return () => {
      window.removeEventListener("cityChange", handleCityChange as EventListener)
      window.removeEventListener("cuisineChange", handleCuisineChange as EventListener)
    }
  }, [])

  useEffect(() => {
    const cityFiltered = getRestaurantsByCity(selectedCity)
    const result = getRestaurantsByCuisine(selectedCuisine, cityFiltered)
    setFilteredRestaurants(result)
  }, [selectedCity, selectedCuisine])

  return (
    <section className="py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              {selectedCity === "All Cities" ? "Popular Restaurants" : `Restaurants in ${selectedCity}`}
            </h2>
            <p className="text-muted-foreground mt-1">{filteredRestaurants.length} restaurants found</p>
          </div>
        </div>

        {filteredRestaurants.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">No restaurants found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRestaurants.map((restaurant, index) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
