import { QuoteRequestForm } from "@/components/sections/QuoteRequestForm"
import type { Content } from "@/content/fr"

interface QuoteRequestProps {
  content: Content
}

export function QuoteRequest({ content }: QuoteRequestProps) {
  return (
    <section
      id="quote"
      aria-labelledby="quote-heading"
      className="scroll-mt-16 bg-surface py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-5">
          <h2
            id="quote-heading"
            className="font-heading text-3xl font-bold tracking-tight text-text lg:text-4xl"
          >
            {content.quote.heading}
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
            {content.quote.introduction}
          </p>

          <div className="mt-8 border-t border-line pt-5">
            <h3 className="text-sm font-semibold text-text">
              {content.quote.contactHeading}
            </h3>
            <dl className="mt-4 grid gap-4">
              <div>
                <dt className="text-xs text-muted-foreground">
                  {content.quote.phoneLabel}
                </dt>
                <dd className="mt-1">
                  <a
                    href="tel:+237641591565"
                    className="text-sm font-medium text-text underline decoration-line underline-offset-4 hover:decoration-brand-blue"
                  >
                    {content.quote.phoneNumber}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  {content.quote.emailLabel}
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${content.quote.emailAddress}`}
                    className="text-sm font-medium text-text underline decoration-line underline-offset-4 hover:decoration-brand-blue"
                  >
                    {content.quote.emailAddress}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-sm leading-6 text-muted-foreground">
            {content.quote.sendInstructions}
          </p>
          <QuoteRequestForm content={content} />
        </div>
      </div>
    </section>
  )
}
