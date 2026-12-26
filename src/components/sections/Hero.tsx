import { motion } from "motion/react"
import { buttonVariants } from "@/components/ui/button"
import { DimensionArrowIcon } from "@/components/icons/SiteIcons"
import { HeroCallouts } from "@/components/sections/HeroCallouts"
import { HeroCornerMarks } from "@/components/sections/HeroCornerMarks"
import { ProductSpecStrip } from "@/components/sections/ProductSpecStrip"
import heroImage from "@/assets/hero/hero-render.webp"
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion"
import type { Content } from "@/content/fr"

interface HeroProps {
  content: Content
}

export function Hero({ content }: HeroProps) {
  const reduceMotion = useHydratedReducedMotion()
  const textVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <>
      <section className="bg-bg">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-x-12">
            <motion.div
              initial={reduceMotion ? "visible" : "hidden"}
              animate="visible"
              transition={{ staggerChildren: reduceMotion ? 0 : 0.06 }}
              className="lg:col-span-5"
            >
              <motion.p
                variants={textVariants}
                transition={{ duration: reduceMotion ? 0 : 0.3 }}
                className="text-xs font-semibold text-brand-blue"
              >
                {content.hero.eyebrow}
              </motion.p>
              <motion.h1
                variants={textVariants}
                transition={{ duration: reduceMotion ? 0 : 0.3 }}
                className="mt-4 text-balance font-heading text-4xl leading-[1.02] font-bold tracking-tight text-text lg:text-6xl xl:text-7xl"
              >
                {content.hero.title}
              </motion.h1>
              <motion.p
                variants={textVariants}
                transition={{ duration: reduceMotion ? 0 : 0.3 }}
                className="mt-6 max-w-md text-base leading-7 text-muted-foreground"
              >
                {content.hero.sentence}
              </motion.p>
              <motion.div
                variants={textVariants}
                transition={{ duration: reduceMotion ? 0 : 0.3 }}
                className="mt-7 flex flex-wrap items-center gap-3 max-[399px]:flex-col max-[399px]:items-stretch"
              >
                <a
                  href="#quote"
                  className={buttonVariants({
                    size: "lg",
                    className: "h-12 rounded-full px-6 max-[399px]:w-full",
                  })}
                >
                  {content.hero.cta}
                  <DimensionArrowIcon
                    className="size-5 transition-transform duration-200 group-hover/button:translate-x-0.5"
                  />
                </a>
                <a
                  href="#products"
                  className={buttonVariants({
                    variant: "outline",
                    size: "lg",
                    className: "h-12 rounded-full px-6 max-[399px]:w-full",
                  })}
                >
                  {content.nav.seeProducts}
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.3, delay: reduceMotion ? 0 : 0.24 }}
              className="lg:col-span-7 lg:justify-self-end"
            >
              <figure className="relative w-full overflow-hidden rounded-card border border-line bg-surface lg:w-[calc((100svh-23rem)*4/3)] lg:max-w-full">
                <div className="relative overflow-hidden">
                  <HeroCornerMarks />
                  <img
                    src={heroImage}
                    alt={content.hero.imageAlt}
                    width="1080"
                    height="881"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="aspect-[4/3] w-full scale-[1.03] object-cover"
                  />
                  <HeroCallouts callouts={content.hero.callouts} />
                </div>
                <ol className="grid grid-cols-2 border-b border-line md:grid-cols-4">
                  {content.hero.callouts.map((callout, index) => (
                    <li
                      key={callout.number}
                      className={`flex min-h-11 items-center gap-2 border-line px-3 py-2 ${
                        index < 2 ? "border-b md:border-b-0" : ""
                      } ${index % 2 === 0 ? "border-r" : ""} ${
                        index < 3 ? "md:border-r" : ""
                      }`}
                    >
                      <span className="font-mono text-xs text-muted-foreground">
                        {callout.number}
                      </span>
                      <span className="text-xs font-medium text-text">{callout.label}</span>
                    </li>
                  ))}
                </ol>
                <dl className="grid grid-cols-2 border-t border-line md:grid-cols-3">
                  <div className="col-span-2 border-b border-line px-4 py-3 md:col-span-1 md:border-r md:border-b-0">
                    <dt className="text-xs text-muted-foreground">{content.hero.productLabel}</dt>
                    <dd className="mt-1 text-sm font-medium text-text">{content.hero.productName}</dd>
                  </div>
                  <div className="border-r border-line px-4 py-3">
                    <dt className="text-xs text-muted-foreground">{content.hero.capacityLabel}</dt>
                    <dd className="mt-1 font-mono text-sm font-medium tabular-nums text-spec">{content.hero.capacity}</dd>
                  </div>
                  <div className="px-4 py-3">
                    <dt className="text-xs text-muted-foreground">{content.hero.workshopLabel}</dt>
                    <dd className="mt-1 text-sm font-medium text-text">{content.hero.workshop}</dd>
                  </div>
                </dl>
              </figure>
            </motion.div>
          </div>
        </div>
      </section>

      <ProductSpecStrip content={content} />
    </>
  )
}
