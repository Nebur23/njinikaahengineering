import type { Content } from "@/content/fr"
import { LocationIcon, MailIcon, PhoneIcon } from "@/components/icons/SiteIcons"

interface FooterProps {
  content: Content
  currentYear: number
}

export function Footer({ content, currentYear }: FooterProps) {
  return (
    <footer id="contact" className="scroll-mt-16 border-t border-steel bg-graphite text-lab">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 md:grid-cols-3 md:py-24 lg:px-8">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold text-lab/60">{content.footer.headingBrand}</p>
          <p className="font-heading text-base font-bold text-lab">Njinikaah Engineering</p>
          <p className="text-sm text-lab/80">{content.footer.tagline}</p>
        </div>

        <div className="flex flex-col gap-3">
          <p className="mb-1 text-xs font-semibold text-lab/60">{content.footer.headingServices}</p>
          {content.footer.services.map((service) => (
            <p key={service} className="text-sm text-lab/90">{service}</p>
          ))}
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <p className="mb-1 text-xs font-semibold text-lab/60">{content.footer.headingContact}</p>
          <p className="flex items-center gap-2">
            <LocationIcon className="size-5 shrink-0" />
            {content.footer.location}
          </p>
          <a className="flex w-fit items-center gap-2" href="tel:+237641591565">
            <PhoneIcon className="size-5 shrink-0" />
            +237 6 41 59 15 65
          </a>
          <a className="flex w-fit items-center gap-2" href="mailto:njinikaheng@gmail.com">
            <MailIcon className="size-5 shrink-0" />
            njinikaheng@gmail.com
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-7xl border-t border-steel px-4 py-6 text-sm text-lab/70 lg:px-8">
        © {currentYear} Njinikaah Engineering
      </div>
    </footer>
  )
}
