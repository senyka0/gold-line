import type { Metadata } from "next"
import { ContactInfo } from "@/components/contact-info"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Gold Line Barbershop in Miami. Book your appointment, find our location on Brickell Ave, or send us a message.",
}

export default function ContactPage() {
  return (
    <>
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
              Contact Gold Line
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Questions, scheduling help, or group bookings. Call, stop by, or
              send us a message.
            </p>
          </div>
          <div className="mt-14 grid gap-12 lg:grid-cols-2">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>
      <section className="bg-card py-12">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="sr-only">Our Location</h2>
          <div className="overflow-hidden rounded-lg">
            <iframe
              title="Gold Line Barbershop location on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3593.0!2d-80.192!3d25.762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s1450+Brickell+Ave%2C+Miami%2C+FL+33131!5e0!3m2!1sen!2sus!4v1700000000000"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  )
}
