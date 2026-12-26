import { getContent } from "@/content"
import type { Language } from "@/content"
import { productDefinitions } from "@/content/products"

export interface SeoMetadata {
  title: string
  description: string
  canonical: string
  alternates: {
    fr: string
    en: string
    default: string
  }
  locale: string
  structuredData: {
    "@context": string
    "@graph": Record<string, unknown>[]
  }
}

export function getSeoMetadata(language: Language, siteUrl: string): SeoMetadata {
  const content = getContent(language === "fr" ? "/" : "/en/")
  const canonical = language === "fr" ? `${siteUrl}/` : `${siteUrl}/en/`
  const businessId = `${siteUrl}/#business`
  const products = productDefinitions.map((product) => {
    const copy = content.products.items[product.id]

    return {
      "@type": "Product",
      "@id": `${siteUrl}/#product-${product.id}`,
      name: copy.name,
      description: copy.description,
      brand: {
        "@type": "Brand",
        name: content.nav.wordmark,
      },
      additionalProperty: [
        {
          "@type": "PropertyValue",
          name: content.products.specLabels[product.spec],
          value: copy.specValue,
        },
      ],
    }
  })

  return {
    title: content.title,
    description: content.description,
    canonical,
    alternates: {
      fr: `${siteUrl}/`,
      en: `${siteUrl}/en/`,
      default: `${siteUrl}/`,
    },
    locale: language === "fr" ? "fr_FR" : "en_US",
    structuredData: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "LocalBusiness",
          "@id": businessId,
          name: content.nav.wordmark,
          slogan: content.footer.tagline,
          description: content.description,
          url: siteUrl,
          telephone: content.quote.phoneNumber.replace(/\s+/g, ""),
          email: content.quote.emailAddress,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Douala",
            addressCountry: "CM",
          },
        },
        ...products,
      ],
    },
  }
}
