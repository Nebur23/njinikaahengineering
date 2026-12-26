import { DimensionArrowIcon } from "@/components/icons/SiteIcons"
import type { Content } from "@/content/fr"

interface ProductSpecStripProps {
  content: Content
}

export function ProductSpecStrip({ content }: ProductSpecStripProps) {
  const items = [
    {
      id: "pelleting",
      name: content.specStrip.pelletingName,
      value: content.specStrip.pelletingValue,
    },
    {
      id: "sheller",
      name: content.specStrip.shellerName,
      value: content.specStrip.shellerValue,
    },
    {
      id: "hose-barb",
      name: content.specStrip.fittingsName,
      value: content.specStrip.fittingsValue,
    },
  ]

  return (
    <section
      className="bg-graphite text-bg"
      aria-label={content.nav.products}
    >
      <div className="mx-auto grid max-w-7xl md:grid-cols-3">
        {items.map((item, index) => (
          <a
            key={item.id}
            href={`#product-${item.id}`}
            className={`group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-steel px-4 py-5 transition-colors hover:bg-steel/40 focus-visible:bg-steel/40 md:flex md:min-h-28 md:flex-col md:items-start md:justify-center md:border-b-0 md:px-8 ${
              index > 0 ? "md:border-l" : ""
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-bg/60">0{index + 1}</span>
              <p className="text-sm text-bg/80">{item.name}</p>
            </div>
            <div className="flex items-center justify-end gap-3 md:w-full md:justify-between">
              <p className="font-mono text-lg font-medium tabular-nums text-bg md:text-xl">
                {item.value}
              </p>
              <DimensionArrowIcon className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5" />
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
