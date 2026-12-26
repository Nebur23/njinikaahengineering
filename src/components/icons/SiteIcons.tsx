import type React from "react"

interface Props {
  className?: string
}

function Icon({ className = "size-5", children }: Props & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  )
}

export function DimensionArrowIcon(props: Props) {
  return (
    <Icon {...props}>
      <path d="M3 7v10M3 12h13" />
      <path fill="currentColor" d="M21 12l-7-3.5 2 3.5-2 3.5z" />
    </Icon>
  )
}

export function MenuIcon(props: Props) {
  return (
    <Icon {...props}>
      <path d="M3 6h18M7 12h14M3 18h18M3 4v4M21 10v4M3 16v4" />
    </Icon>
  )
}

export function MechanicalDesignIcon(props: Props) {
  return (
    <Icon {...props}>
      <path d="M7 3h10l5 9-5 9H7l-5-9z" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 5v3M12 16v3M5 12h3M16 12h3" />
    </Icon>
  )
}

export function ElectronicDesignIcon(props: Props) {
  return (
    <Icon {...props}>
      <rect x="6" y="6" width="12" height="12" rx="1" />
      <circle cx="9.5" cy="9.5" r="1" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </Icon>
  )
}

export function FabricationIcon(props: Props) {
  return (
    <Icon {...props}>
      <path d="M3 21h18M5 21v-6h5v6M7.5 15V9l6-5 4 4" />
      <path d="M15 10l5-5M17 12l2 3M14 13v3M19 10h3" />
    </Icon>
  )
}

export function ManufacturingIcon(props: Props) {
  return (
    <Icon {...props}>
      <path d="M4 8h5v8H4zM9 6h3v12H9zM12 9h7v6h-7zM19 10.5h2v3h-2z" />
      <path strokeDasharray="4 2 1 2" d="M2 12h21" />
    </Icon>
  )
}

export function PhoneIcon(props: Props) {
  return (
    <Icon {...props}>
      <path d="M7 3H4v3c0 8 6 15 15 15h2v-4l-5-2-2 2c-3-1-5-4-6-6l2-2z" />
    </Icon>
  )
}

export function MailIcon(props: Props) {
  return (
    <Icon {...props}>
      <path d="M3 6h18v13H3zM3 6l9 8 9-8" />
    </Icon>
  )
}

export function LocationIcon(props: Props) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="9" r="6" />
      <circle cx="12" cy="9" r="2" />
      <path d="M8 14l4 8 4-8" />
    </Icon>
  )
}
