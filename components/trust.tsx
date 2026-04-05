function StarIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5 text-primary"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

export function Trust() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <div
          className="flex items-center justify-center gap-1"
          role="img"
          aria-label="5 out of 5 stars"
        >
          <StarIcon />
          <StarIcon />
          <StarIcon />
          <StarIcon />
          <StarIcon />
        </div>
        <p className="mt-4 text-sm font-medium text-muted-foreground">
          Trusted by regulars across Brickell and Downtown Miami
        </p>
        <blockquote className="mt-8">
          <p className="text-xl font-medium leading-relaxed text-foreground md:text-2xl">
            &ldquo;I can walk in with an idea and leave with a cut that fits my
            face every time. Solid team, no drama.&rdquo;
          </p>
        </blockquote>
        <p className="mt-8 text-sm font-medium uppercase tracking-wider text-primary">
          Cutting Miami for more than 10 years
        </p>
      </div>
    </section>
  )
}
