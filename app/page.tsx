import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { TechStack } from "@/sections/tech-stack"
import { Architecture } from "@/sections/architecture"
import { ServicesGrid } from "@/sections/services-grid"
import { Flow } from "@/sections/flow"
import { DeepDive } from "@/sections/deep-dive"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <TechStack />
      <Architecture />
      <ServicesGrid />
      <Flow />
      <DeepDive />
      <Footer />
    </main>
  )
}
