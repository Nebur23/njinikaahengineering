import type React from "react"

interface Props {
  className?: string
}

function Sheet({ className, children }: Props & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 160 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  )
}

export function ConceptIllustration(props: Props) {
  return (
    <Sheet {...props}>
      <rect x="20" y="14" width="96" height="92" rx="2" />
      <path d="M32 28H72M32 36H60" />
      <path d="M81 72L85.8 75L84.8 79.4L79.2 80.1L77.4 83.2L79.5 88.4L76.1 91.4L71.2 88.6L67.9 90.1L66.5 95.6L62 96L59.6 90.9L56.1 90.1L51.8 93.7L47.9 91.4L49 85.9L46.6 83.2L41 83.6L39.2 79.4L43.3 75.6L43 72L38.2 69L39.2 64.6L44.8 63.9L46.6 60.8L44.5 55.6L47.9 52.6L52.8 55.4L56.1 53.9L57.5 48.4L62 48L64.4 53.1L67.9 53.9L72.2 50.3L76.1 52.6L75 58.1L77.4 60.8L83 60.4L84.8 64.6L80.7 68.4Z" />
      <circle cx="62" cy="72" r="7" stroke="var(--color-brand-blue)" />
      <path d="M104 82L134 34L144 40L114 88L102 96Z" stroke="var(--color-brand-blue)" />
      <path d="M129 42L139 48M104 82L114 88" stroke="var(--color-brand-blue)" />
    </Sheet>
  )
}

export function DesignIllustration(props: Props) {
  return (
    <Sheet {...props}>
      <circle cx="80" cy="60" r="42" />
      <circle cx="80" cy="60" r="28" />
      <circle cx="80" cy="60" r="12" stroke="var(--color-brand-blue)" />
      <circle cx="104.75" cy="84.75" r="4" />
      <circle cx="55.25" cy="84.75" r="4" />
      <circle cx="55.25" cy="35.25" r="4" />
      <circle cx="104.75" cy="35.25" r="4" />
      <path d="M26 60H134M80 8V112" stroke="var(--color-brand-blue)" strokeDasharray="10 4 2 4" />
    </Sheet>
  )
}

export function FabricateIllustration(props: Props) {
  return (
    <Sheet {...props}>
      <rect x="14" y="30" width="34" height="62" rx="2" />
      <rect x="48" y="42" width="12" height="38" rx="2" />
      <rect x="60" y="50" width="58" height="22" rx="2" />
      <rect x="118" y="55" width="16" height="12" rx="2" />
      <path d="M134 61L146 52V70Z" />
      <path d="M10 100H150M22 92V100M140 72V100" />
      <path d="M84 72L92 84H76Z" stroke="var(--color-brand-blue)" />
      <rect x="76" y="84" width="16" height="12" rx="1" stroke="var(--color-brand-blue)" />
      <path d="M100 46L108 38M106 50L118 44M97 42L99 32" stroke="var(--color-brand-blue)" />
      <path d="M6 61H154" stroke="var(--color-brand-blue)" strokeDasharray="10 4 2 4" />
    </Sheet>
  )
}

export function DeliverIllustration(props: Props) {
  return (
    <Sheet {...props}>
      <path d="M14 84V74H96V84" />
      <path d="M96 74V44H122L140 64V84H132" />
      <path d="M104 52H118L128 64H104Z" />
      <path d="M54 84H100M14 84H22" />
      <circle cx="38" cy="86" r="11" />
      <circle cx="38" cy="86" r="3" />
      <circle cx="116" cy="86" r="11" />
      <circle cx="116" cy="86" r="3" />
      <rect x="26" y="34" width="56" height="40" rx="1" stroke="var(--color-brand-blue)" />
      <path d="M26 34L82 74M82 34L26 74" stroke="var(--color-brand-blue)" />
      <path d="M6 99H154" />
    </Sheet>
  )
}
