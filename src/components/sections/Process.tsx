import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import {
  ConceptIllustration,
  DesignIllustration,
  FabricateIllustration,
  DeliverIllustration,
} from "@/components/illustrations/ProcessIllustrations"
import type { Content } from "@/content/fr"
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion"

interface ProcessProps {
  content: Content
}

export function Process({ content }: ProcessProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useHydratedReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  const strokeDashOffset = useTransform(scrollYProgress, [0, 1], [1, 0])

  const steps = [
    { ...content.process.steps[0], Illustration: ConceptIllustration },
    { ...content.process.steps[1], Illustration: DesignIllustration },
    { ...content.process.steps[2], Illustration: FabricateIllustration },
    { ...content.process.steps[3], Illustration: DeliverIllustration },
  ]

  return (
    <section
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="bg-surface py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h2
          id="process-heading"
          className="text-balance font-heading text-3xl font-bold text-text md:text-4xl"
        >
          {content.process.heading}
        </h2>
        <div className="relative mt-10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <svg
              className="absolute inset-0 hidden h-full w-full md:block lg:hidden"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path
                d="M25 8H75L25 58H75"
                fill="none"
                stroke="var(--color-line)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              <motion.path
                d="M25 8H75L25 58H75"
                fill="none"
                pathLength="1"
                stroke="var(--color-brand-blue)"
                strokeDasharray="1"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                style={{ strokeDashoffset: reduceMotion ? 0 : strokeDashOffset }}
              />
            </svg>
            <svg
              className="absolute inset-0 h-full w-full md:hidden"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path
                d="M50 4V79"
                fill="none"
                stroke="var(--color-line)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              <motion.path
                d="M50 4V79"
                fill="none"
                pathLength="1"
                stroke="var(--color-brand-blue)"
                strokeDasharray="1"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                style={{ strokeDashoffset: reduceMotion ? 0 : strokeDashOffset }}
              />
            </svg>
            <svg
              className="absolute inset-0 hidden h-full w-full lg:block"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path
                d="M12.5 16H87.5"
                fill="none"
                stroke="var(--color-line)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              <motion.path
                d="M12.5 16H87.5"
                fill="none"
                pathLength="1"
                stroke="var(--color-brand-blue)"
                strokeDasharray="1"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                style={{ strokeDashoffset: reduceMotion ? 0 : strokeDashOffset }}
              />
            </svg>
          </div>
          <ol className="relative grid grid-rows-4 md:grid-cols-2 md:grid-rows-2 lg:grid-cols-4 lg:grid-rows-1">
            {steps.map(({ title, description, number, Illustration }) => (
              <li
                key={number}
                className="relative grid min-h-64 grid-rows-[auto_1fr] justify-items-center gap-4 border-b border-line px-4 py-8 text-center last:border-b-0 md:border-r md:last:border-r-0 lg:border-b-0"
              >
                <span className="relative z-10 inline-grid size-8 place-items-center rounded-full bg-surface font-mono text-xs font-medium text-brand-blue ring-1 ring-line">
                  {number}
                </span>
                <div className="relative z-10 grid justify-items-center gap-3 bg-surface">
                  <Illustration className="h-auto w-40 text-graphite" />
                  <h3 className="font-heading text-lg font-semibold text-text">{title}</h3>
                  <p className="max-w-56 text-sm leading-6 text-muted-foreground">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
