import { useState } from "react"
import { motion } from "motion/react"
import type { Content } from "@/content/fr"
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion"

interface HeroCalloutsProps {
  callouts: Content["hero"]["callouts"]
}

const layouts = [
  { x: 52, y: 13, labelX: 52, labelY: 7, line: "M52 13V8", placement: "above" },
  { x: 64, y: 46, labelX: 64, labelY: 39, line: "M64 46V40", placement: "above" },
  { x: 56, y: 63, labelX: 56, labelY: 55, line: "M56 63V56", placement: "above" },
  { x: 39, y: 68, labelX: 39, labelY: 78, line: "M39 68V75", placement: "below" },
] as const

const labelPlacement = {
  above: "-translate-x-1/2 -translate-y-full",
  below: "-translate-x-1/2",
} as const

export function HeroCallouts({ callouts }: HeroCalloutsProps) {
  const reduceMotion = useHydratedReducedMotion()
  const [selected, setSelected] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const [focused, setFocused] = useState<string | null>(null)

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {callouts.map((callout, index) => {
        const layout = layouts[index]
        const isActive =
          selected === callout.number ||
          hovered === callout.number ||
          focused === callout.number

        return (
          <div
            key={callout.number}
            className="group absolute inset-0"
          >
            <svg
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <motion.path
                d={layout.line}
                fill="none"
                pathLength="1"
                stroke="var(--color-brand-blue)"
                strokeDasharray="1"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                initial={{ strokeDashoffset: 1, opacity: 0 }}
                animate={{
                  strokeDashoffset: isActive ? 0 : 1,
                  opacity: isActive ? 1 : 0,
                }}
                transition={{ duration: reduceMotion ? 0 : 0.16 }}
              />
            </svg>
            <motion.button
              type="button"
              aria-label={callout.buttonLabel}
              aria-pressed={selected === callout.number}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.18,
                delay: reduceMotion ? 0 : 0.84 + index * 0.09,
              }}
              onPointerEnter={() => setHovered(callout.number)}
              onPointerLeave={() => setHovered(null)}
              onFocus={() => setFocused(callout.number)}
              onBlur={() => setFocused(null)}
              onClick={() =>
                setSelected((current) =>
                  current === callout.number ? null : callout.number,
                )
              }
              className="pointer-events-auto absolute z-10 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-surface bg-brand-blue font-mono text-xs font-semibold text-white shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              style={{ left: `${layout.x}%`, top: `${layout.y}%` }}
            >
              {callout.number}
            </motion.button>
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 2 }}
              transition={{ duration: reduceMotion ? 0 : 0.16 }}
              className={`pointer-events-none absolute z-10 whitespace-nowrap rounded-sm bg-surface px-2 py-1 text-xs font-medium text-text shadow-sm ${labelPlacement[layout.placement]}`}
              style={{ left: `${layout.labelX}%`, top: `${layout.labelY}%` }}
            >
              {callout.label}
            </motion.span>
          </div>
        )
      })}
    </div>
  )
}
