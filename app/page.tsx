import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CityFilter } from "@/components/city-filter"
import { RestaurantGrid } from "@/components/restaurant-grid"
import { Chatbot } from "@/components/chatbot"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <CityFilter />
      <RestaurantGrid />
      <Footer />
      <Chatbot />
    </main>
  )
}
