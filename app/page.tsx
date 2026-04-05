import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Gallery } from "@/components/gallery"
import { Trust } from "@/components/trust"
import { CallToAction } from "@/components/cta"

export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/hero-barber.jpg"
        type="image/jpeg"
      />
      <Hero />
      <Services />
      <Gallery />
      <Trust />
      <CallToAction />
    </>
  )
}
