const services = [
  {
    name: "Men's Haircut",
    price: "$35",
    description: "Consultation, custom cut, lineup, and a clean finish.",
  },
  {
    name: "Skin Fade",
    price: "$40",
    description: "Low, mid, or high fade blended with attention to detail.",
  },
  {
    name: "Beard Trim",
    price: "$25",
    description: "Shape, cleanup, and neckline work to keep things crisp.",
  },
  {
    name: "Hot Towel Shave",
    price: "$45",
    description: "Traditional straight razor service with prep and aftercare.",
  },
]

export function Services() {
  return (
    <section className="bg-background py-20 md:py-28" id="services">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Services and Pricing
          </h2>
          <p className="mt-4 text-muted-foreground">
            Straightforward services, clear prices, consistent results.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.name}
              className="group rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary"
            >
              <p className="text-2xl font-bold text-primary">{service.price}</p>
              <h3 className="mt-3 text-lg font-semibold text-card-foreground">
                {service.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
