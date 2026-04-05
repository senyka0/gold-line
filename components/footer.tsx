import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-lg font-bold tracking-tight text-foreground">
              GOLD <span className="text-primary">LINE</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Independent barbershop in Miami focused on reliable cuts and good
              service.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Navigation
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/booking"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Hours
            </h3>
            <dl className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
              <div className="flex justify-between">
                <dt>Mon - Fri</dt>
                <dd>9:00 AM - 7:00 PM</dd>
              </div>
              <div className="flex justify-between">
                <dt>Saturday</dt>
                <dd>10:00 AM - 6:00 PM</dd>
              </div>
              <div className="flex justify-between">
                <dt>Sunday</dt>
                <dd>Closed</dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Gold Line Barbershop. All rights reserved.
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            1450 Brickell Ave, Miami, FL 33131
          </p>
        </div>
      </div>
    </footer>
  )
}
