import { useEffect, useState } from "react"
import { MenuIcon } from "@/components/icons/SiteIcons"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import type { Content } from "@/content/fr"

interface NavbarProps {
  content: Content
  language: "fr" | "en"
}

export function Navbar({ content, language }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    if (typeof window === "undefined") return

    const updateShadow = () => setScrolled(window.scrollY > 8)
    updateShadow()
    window.addEventListener("scroll", updateShadow, { passive: true })
    return () => window.removeEventListener("scroll", updateShadow)
  }, [])
  const homeUrl = language === "en" ? "/en/" : "/"
  const alternateUrl = language === "en" ? "/" : "/en/"

  const links = [
    { href: "#capabilities", label: content.nav.capabilities },
    { href: "#products", label: content.nav.products },
    { href: "#about", label: content.nav.about },
    { href: "#contact", label: content.nav.contact },
  ]

  return (
    <header className={`sticky top-0 z-50 h-16 border-b border-line bg-surface text-text transition-shadow ${scrolled ? "shadow-md" : ""}`}>
      <nav className="mx-auto flex h-full max-w-7xl items-center gap-3 px-4 lg:px-8" aria-label={content.nav.menuTitle}>
        <a
          href={homeUrl}
          aria-label={content.nav.homeAriaLabel}
          className="flex shrink-0 items-center font-heading text-sm font-bold text-text md:text-base"
        >
          {content.nav.wordmark}
        </a>

        <div className="hidden grow items-center justify-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="border-b-2 border-transparent pb-1 text-sm font-medium text-text/80 transition-colors hover:border-brand-blue hover:text-text focus-visible:border-brand-blue"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="ml-auto lg:ml-0 lg:grow" />

        <a
          href={alternateUrl}
          aria-label={content.nav.languageLabel}
          onClick={(event) => {
            if (typeof window === "undefined" || !window.location.hash) return
            event.preventDefault()
            window.location.assign(`${alternateUrl}${window.location.hash}`)
          }}
          className="flex size-11 shrink-0 items-center justify-center text-sm font-semibold text-text"
        >
          {language === "fr" ? "EN" : "FR"}
        </a>

        <div className="hidden shrink-0 lg:flex">
          <a
            href="#quote"
            className={buttonVariants({
              size: "lg",
              className: "rounded-full",
            })}
          >
            {content.nav.quote}
          </a>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label={content.nav.menuLabel}
                className="size-11 shrink-0 text-text lg:hidden"
              />
            }
          >
            <MenuIcon />
          </SheetTrigger>
          <SheetContent
            side="right"
            closeLabel={content.nav.closeMenu}
            className="bg-surface text-text"
          >
            <SheetHeader>
              <SheetTitle className="text-text">{content.nav.menuTitle}</SheetTitle>
            </SheetHeader>
            <div className="flex flex-1 flex-col px-6 py-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-5 text-lg font-medium text-text"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#quote"
                onClick={() => setOpen(false)}
                className={buttonVariants({
                  size: "lg",
                  className: "mt-auto h-12 w-full rounded-full",
                })}
              >
                {content.nav.quote}
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
