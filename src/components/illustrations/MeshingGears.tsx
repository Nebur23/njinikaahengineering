import { useState } from "react"
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion"

interface Props {
  className?: string
  pauseLabel: string
  playLabel: string
}

export function MeshingGears({ className, pauseLabel, playLabel }: Props) {
  const reduceMotion = useHydratedReducedMotion()
  const [paused, setPaused] = useState(false)
  const isPaused = paused || reduceMotion === true

  const spin = (x: number, duration: number, reverse = false) => ({
    transformOrigin: `${x}px 60px`,
    animation: `gear-turn ${duration}s linear infinite ${reverse ? "reverse" : ""}`,
    animationPlayState: isPaused ? "paused" : "running",
  })

  return (
    <div className={className}>
      <svg
        viewBox="0 0 180 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
        className="w-full"
      >
        <g className="meshing-gear" style={spin(58, 24)}>
          <path d="M99.03 54.49 L111.28 56.44 L111.28 63.56 L99.03 65.51 L98.02 70.61 L108.59 77.10 L105.86 83.68 L93.80 80.79 L90.91 85.12 L98.19 95.16 L93.16 100.19 L83.12 92.91 L78.79 95.80 L81.68 107.86 L75.10 110.59 L68.61 100.02 L63.51 101.03 L61.56 113.28 L54.44 113.28 L52.49 101.03 L47.39 100.02 L40.90 110.59 L34.32 107.86 L37.21 95.80 L32.88 92.91 L22.84 100.19 L17.81 95.16 L25.09 85.12 L22.20 80.79 L10.14 83.68 L7.41 77.10 L17.98 70.61 L16.97 65.51 L4.72 63.56 L4.72 56.44 L16.97 54.49 L17.98 49.39 L7.41 42.90 L10.14 36.32 L22.20 39.21 L25.09 34.88 L17.81 24.84 L22.84 19.81 L32.88 27.09 L37.21 24.20 L34.32 12.14 L40.90 9.41 L47.39 19.98 L52.49 18.97 L54.44 6.72 L61.56 6.72 L63.51 18.97 L68.61 19.98 L75.10 9.41 L81.68 12.14 L78.79 24.20 L83.12 27.09 L93.16 19.81 L98.19 24.84 L90.91 34.88 L93.80 39.21 L105.86 36.32 L108.59 42.90 L98.02 49.39 Z" />
          <circle cx="58" cy="60" r="14" />
          <path d="M38 60h40M58 40v40" />
        </g>
        <g className="meshing-gear" style={spin(136, 15, true)}>
          <path d="M112.72 57.65 L101.36 52.71 L103.69 45.53 L115.78 48.22 L118.54 44.42 L112.26 33.74 L118.36 29.31 L126.57 38.58 L131.04 37.13 L132.23 24.80 L139.77 24.80 L140.96 37.13 L145.43 38.58 L153.64 29.31 L159.74 33.74 L153.46 44.42 L156.22 48.22 L168.31 45.53 L170.64 52.71 L159.28 57.65 L159.28 62.35 L170.64 67.29 L168.31 74.47 L156.22 71.78 L153.46 75.58 L159.74 86.26 L153.64 90.69 L145.43 81.42 L140.96 82.87 L139.77 95.20 L132.23 95.20 L131.04 82.87 L126.57 81.42 L118.36 90.69 L112.26 86.26 L118.54 75.58 L115.78 71.78 L103.69 74.47 L101.36 67.29 L112.72 62.35 Z" />
          <circle cx="136" cy="60" r="9" />
          <path d="M121 60h30M136 45v30" />
        </g>
      </svg>
      <button
        type="button"
        aria-pressed={isPaused}
        disabled={reduceMotion === true}
        onClick={() => setPaused((wasPaused) => !wasPaused)}
        className="min-h-11 text-xs underline focus-visible:ring-white focus-visible:ring-offset-brand motion-reduce:transition-none"
      >
        {isPaused ? playLabel : pauseLabel}
      </button>
    </div>
  )
}
