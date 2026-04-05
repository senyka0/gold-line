export function ContactInfo() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-xl font-semibold text-foreground">
          Gold Line Barbershop
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Walk-ins welcome when chairs are open.
        </p>
      </div>

      <dl className="flex flex-col gap-6">
        <div>
          <dt className="text-sm font-medium uppercase tracking-wider text-primary">
            Address
          </dt>
          <dd className="mt-1 text-foreground">
            1450 Brickell Ave, Miami, FL 33131
          </dd>
        </div>

        <div>
          <dt className="text-sm font-medium uppercase tracking-wider text-primary">
            Phone
          </dt>
          <dd className="mt-1">
            <a
              href="tel:+13055550198"
              className="text-foreground transition-colors hover:text-primary"
            >
              +1 (305) 555-0198
            </a>
          </dd>
        </div>

        <div>
          <dt className="text-sm font-medium uppercase tracking-wider text-primary">
            Email
          </dt>
          <dd className="mt-1">
            <a
              href="mailto:booking@goldlinebarber.com"
              className="text-foreground transition-colors hover:text-primary"
            >
              booking@goldlinebarber.com
            </a>
          </dd>
        </div>

        <div>
          <dt className="text-sm font-medium uppercase tracking-wider text-primary">
            Instagram
          </dt>
          <dd className="mt-1">
            <a
              href="https://instagram.com/goldlinebarber"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground transition-colors hover:text-primary"
            >
              @goldlinebarber
            </a>
          </dd>
        </div>

        <div>
          <dt className="text-sm font-medium uppercase tracking-wider text-primary">
            Hours
          </dt>
          <dd className="mt-1 flex flex-col gap-1 text-foreground">
            <span>Mon - Fri: 9:00 AM - 7:00 PM</span>
            <span>Sat: 10:00 AM - 6:00 PM</span>
            <span>Sun: Closed</span>
          </dd>
        </div>
      </dl>
    </div>
  )
}
