import {
  ElectronicDesignIcon,
  FabricationIcon,
  ManufacturingIcon,
  MechanicalDesignIcon,
} from "@/components/icons/SiteIcons"
import type { Content } from "@/content/fr"

interface CapabilitiesProps {
  content: Content
}

const icons = [
  MechanicalDesignIcon,
  ElectronicDesignIcon,
  FabricationIcon,
  ManufacturingIcon,
]

export function Capabilities({ content }: CapabilitiesProps) {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="scroll-mt-16 bg-bg py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <h2
          id="capabilities-heading"
          className="text-balance font-heading text-3xl font-bold text-text md:text-4xl lg:col-span-4"
        >
          {content.capabilities.heading}
        </h2>
        <ul className="border-t border-line lg:col-span-8">
          {content.capabilities.items.map((item, index) => {
            const Icon = icons[index]

            return (
              <li
                key={item.title}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-b border-line py-6 md:grid-cols-[3rem_minmax(0,1fr)] md:gap-6"
              >
                <Icon aria-hidden="true" className="mt-1 size-6 text-brand-blue" />
                <div className="grid gap-2 md:grid-cols-2 md:items-baseline md:gap-6">
                  <h3 className="font-heading text-lg font-semibold text-text">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
