import Link from "next/link"

export function CallToAction() {
  return (
    <section className="bg-card py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          <span className="text-balance">Ready when you are.</span>
        </h2>
        <p className="mt-4 text-muted-foreground">
          Pick a time, pull up, and we will take care of the rest.
        </p>
        <div className="mt-10">
          <Link
            href="/booking"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </section>
  )
}
