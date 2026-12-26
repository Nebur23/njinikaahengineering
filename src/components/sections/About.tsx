import { HeroCornerMarks } from "@/components/sections/HeroCornerMarks"
import type { Content } from "@/content/fr"

interface AboutProps {
  content: Content
}

export function About({ content }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 bg-bg py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
        <div className="lg:col-span-4">
          <h2
            id="about-heading"
            className="font-heading text-3xl font-bold tracking-tight text-text lg:text-4xl"
          >
            {content.about.heading}
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
            {content.about.description}
          </p>
        </div>

        <article className="relative overflow-hidden rounded-card border border-line bg-surface lg:col-span-8">
          <HeroCornerMarks />
          <div className="relative px-6 py-8 md:px-10 md:py-10">
            <dl className="grid gap-6 md:grid-cols-3">
              <div className="border-b border-line pb-5 md:border-b-0 md:pb-0">
                <dt className="text-xs text-muted-foreground">
                  {content.about.founderLabel}
                </dt>
                <dd className="mt-2 font-heading text-xl font-bold text-text md:text-2xl">
                  {content.about.founderName}
                </dd>
              </div>
              <div className="border-b border-line pb-5 md:border-b-0 md:pb-0">
                <dt className="text-xs text-muted-foreground">
                  {content.about.roleLabel}
                </dt>
                <dd className="mt-2 text-base font-medium text-text">
                  {content.about.role}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  {content.about.institutionLabel}
                </dt>
                <dd className="mt-2 text-base font-medium text-text">
                  {content.about.institution}
                </dd>
              </div>
            </dl>
          </div>
        </article>
      </div>
    </section>
  )
}
