import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { VisionMission } from "@/components/vision-mission"
import { Products } from "@/components/products"
import { Brands } from "@/components/brands"
import { Reviews } from "@/components/reviews"
import { ContactFooter } from "@/components/contact-footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <VisionMission />
        <Products />
        <Brands />
        <Reviews />
      </main>
      <ContactFooter />
    </div>
  )
}
