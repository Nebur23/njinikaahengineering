import { motion } from "motion/react"
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion"

interface CornerMarkProps {
  position: string
  horizontal: string
  vertical: string
  index: number
  reduceMotion: boolean | null
}

function CornerMark({
  position,
  horizontal,
  vertical,
  index,
  reduceMotion,
}: CornerMarkProps) {
  const transition = {
    duration: reduceMotion ? 0 : 0.16,
    delay: reduceMotion ? 0 : 0.54 + index * 0.045,
  }

  return (
    <span aria-hidden="true" className={`pointer-events-none absolute size-4 ${position}`}>
      <motion.span
        initial={reduceMotion ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={transition}
        className={`absolute h-0.5 w-4 bg-brand-blue ${horizontal}`}
      />
      <motion.span
        initial={reduceMotion ? false : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={transition}
        className={`absolute h-4 w-0.5 bg-brand-blue ${vertical}`}
      />
    </span>
  )
}

const corners = [
  { position: "top-3 left-3", horizontal: "top-0 left-0 origin-left", vertical: "top-0 left-0 origin-top" },
  { position: "top-3 right-3", horizontal: "top-0 right-0 origin-right", vertical: "top-0 right-0 origin-top" },
  { position: "bottom-3 left-3", horizontal: "bottom-0 left-0 origin-left", vertical: "bottom-0 left-0 origin-bottom" },
  { position: "right-3 bottom-3", horizontal: "right-0 bottom-0 origin-right", vertical: "right-0 bottom-0 origin-bottom" },
] as const

export function HeroCornerMarks() {
  const reduceMotion = useHydratedReducedMotion()

  return (
    <>
      {corners.map((corner, index) => (
        <CornerMark key={corner.position} {...corner} index={index} reduceMotion={reduceMotion} />
      ))}
    </>
  )
}
