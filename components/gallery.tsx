import Image from "next/image"

const images = [
  { src: "/images/cut-1.jpg", alt: "Fade haircut close-up" },
  { src: "/images/cut-2.jpg", alt: "Professional beard trim" },
  { src: "/images/cut-3.jpg", alt: "Classic men's haircut" },
  { src: "/images/cut-4.jpg", alt: "Barber at work with clippers" },
  { src: "/images/cut-5.jpg", alt: "Finished fade haircut side profile" },
  { src: "/images/cut-6.jpg", alt: "Luxury barber chair detail" },
]

export function Gallery() {
  return (
    <section className="bg-card py-20 md:py-28" id="gallery">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Recent Cuts
          </h2>
          <p className="mt-4 text-muted-foreground">
            Real clients from the chair this week.
          </p>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image) => (
            <div
              key={image.src}
              className="relative aspect-4/3 overflow-hidden rounded-lg"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                loading="lazy"
                quality={75}
                className="object-cover"
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
