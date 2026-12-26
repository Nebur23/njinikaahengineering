import { buttonVariants } from "@/components/ui/button"
import { DimensionArrowIcon } from "@/components/icons/SiteIcons"
import { HeroCornerMarks } from "@/components/sections/HeroCornerMarks"
import { productDefinitions } from "@/content/products"
import type { Content } from "@/content/fr"

interface ProductsProps {
  content: Content
}

export function Products({ content }: ProductsProps) {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="scroll-mt-16 bg-bg py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h2
          id="products-heading"
          className="font-heading text-3xl font-bold tracking-tight text-text lg:text-4xl"
        >
          {content.products.heading}
        </h2>

        <div className="mt-10 space-y-12 md:mt-14 lg:space-y-20">
          {productDefinitions.map((product, index) => {
            const copy = content.products.items[product.id]
            const imageOnRight = index % 2 === 1
            const quoteUrl = `https://wa.me/237641591565?text=${encodeURIComponent(copy.quoteMessage)}`

            return (
              <article
                key={product.id}
                id={`product-${product.id}`}
                className="scroll-mt-16 grid items-center gap-6 border-t border-line pt-8 lg:grid-cols-12 lg:gap-12 lg:pt-12"
              >
                <figure
                  className={`relative order-1 overflow-hidden rounded-card border border-line bg-surface lg:col-span-7 ${
                    imageOnRight ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="pointer-events-none absolute inset-0 z-10">
                      <HeroCornerMarks />
                    </div>
                    <img
                      src={product.image}
                      alt={copy.imageAlt}
                      width={product.id === "sheller" ? 1070 : 1080}
                      height={
                        product.id === "pelleting"
                          ? 881
                          : product.id === "sheller"
                            ? 727
                            : 1438
                      }
                      loading="lazy"
                      decoding="async"
                      className={`relative h-full w-full ${
                        product.fit === "contain" ? "object-contain" : "object-cover"
                      }`}
                    />
                  </div>
                </figure>

                <div
                  className={`order-2 lg:col-span-5 ${
                    imageOnRight ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <h3 className="font-heading text-2xl font-bold tracking-tight text-text lg:text-3xl">
                    {copy.name}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground">
                    {copy.description}
                  </p>

                  <dl className="mt-6 grid grid-cols-[auto_1fr] items-baseline gap-4 border-y border-line py-4">
                    <dt className="text-sm text-muted-foreground">
                      {content.products.specLabels[product.spec]}
                    </dt>
                    <dd className="justify-self-end font-mono text-base font-medium tabular-nums text-text">
                      {copy.specValue}
                    </dd>
                  </dl>

                  <a
                    href={quoteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({
                      size: "lg",
                      className: "mt-6 h-12 rounded-full px-6",
                    })}
                  >
                    {content.products.quoteButton}
                    <DimensionArrowIcon className="size-5 transition-transform duration-200 group-hover/button:translate-x-0.5" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
