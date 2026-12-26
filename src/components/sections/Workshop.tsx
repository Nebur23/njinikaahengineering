import fabricationPump from "@/assets/process/fabrication-pump.webp"
import shellerInUse from "@/assets/process/sheller-in-use.webp"
import type { Content } from "@/content/fr"

interface WorkshopProps {
  content: Content
}

const photos = [fabricationPump, shellerInUse]

export function Workshop({ content }: WorkshopProps) {
  return (
    <section
      aria-labelledby="workshop-heading"
      className="scroll-mt-16 bg-bg py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h2
          id="workshop-heading"
          className="text-balance font-heading text-3xl font-bold text-text md:text-4xl"
        >
          {content.workshop.heading}
        </h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
          {content.workshop.photos.map((photo, index) => (
            <figure
              key={photo.alt}
              className={index === 0 ? "grid gap-3 lg:col-span-7" : "grid gap-3 lg:col-span-5"}
            >
              <img
                src={photos[index]}
                alt={photo.alt}
                width={index === 0 ? 1200 : 1080}
                height={index === 0 ? 798 : 812}
                loading="lazy"
                decoding="async"
                className="aspect-[7/5] w-full rounded-card object-cover"
              />
              <figcaption className="text-sm leading-6 text-muted-foreground">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
