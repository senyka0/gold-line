import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Book your appointment at Gold Line Barbershop. Schedule online for premium haircuts, fades, and beard grooming in Miami.",
}

export default function BookingPage() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Book Your Slot
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose a time that works and we will confirm the rest at the chair.
          </p>
        </div>
        <div className="mt-12 overflow-hidden rounded-lg border border-border bg-card">
          <iframe
            title="Schedule an appointment at Gold Line Barbershop"
            src="https://calendly.com/goldlinebarber/appointment"
            width="100%"
            height="700"
            style={{ border: 0, minHeight: 700 }}
            loading="lazy"
            allowFullScreen
          />
        </div>
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Prefer to call?{" "}
            <a
              href="tel:+13055550198"
              className="font-medium text-primary transition-colors hover:text-primary/80"
            >
              +1 (305) 555-0198
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
