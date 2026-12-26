

import { Navbar } from "@/components/layout/Navbar"
import { Hero } from "@/components/sections/Hero"
import { Products } from "@/components/sections/Products"
import { About } from "@/components/sections/About"
import { QuoteRequest } from "@/components/sections/QuoteRequest"
import { Capabilities } from "@/components/sections/Capabilities"
import { Process } from "@/components/sections/Process"
import { Workshop } from "@/components/sections/Workshop"
import { Footer } from "@/components/layout/Footer"
import { MeshingGears } from "@/components/illustrations/MeshingGears"
import { getContent, getLanguage } from "@/content"
import { buttonVariants } from "@/components/ui/button"

interface AppProps {
  pathname?: string
  copyrightYear?: number
}

export function App({ pathname, copyrightYear }: AppProps) {
  const currentPathname =
    pathname ??
    (typeof window !== "undefined" ? window.location.pathname : "/")
  const content = getContent(currentPathname)
  const language = getLanguage(currentPathname)
  const currentYear = copyrightYear ?? new Date().getFullYear()

  return (
    <>
      <Navbar content={content} language={language} />
      <main>
        <Hero content={content} />
        <Products content={content} />
        <Capabilities content={content} />
        <Process content={content} />
        <Workshop content={content} />
        <About content={content} />
        <QuoteRequest content={content} />
        <section className="bg-brand py-16 text-white md:py-24">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-[minmax(0,1fr)_auto_auto] md:items-center lg:px-8">
            <h2 className="max-w-2xl font-heading text-3xl leading-tight font-bold text-white lg:text-4xl">
              {content.ctaBand.title}
            </h2>
            <MeshingGears
              className="hidden w-56 text-white md:block"
              pauseLabel={content.ctaBand.gearsPauseLabel}
              playLabel={content.ctaBand.gearsPlayLabel}
            />
            <a
              href="#quote"
              className={buttonVariants({
                size: "lg",
                className: "h-12 rounded-full bg-surface px-6 text-text hover:bg-lab max-[399px]:w-full",
              })}
            >
              {content.ctaBand.button}
            </a>
          </div>
        </section>
      </main>
      <Footer content={content} currentYear={currentYear} />
    </>
  )
}

export default App
