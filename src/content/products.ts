import pelletingImage from "@/assets/products/pelleting-machine.webp"
import shellerImage from "@/assets/products/sheller-grinder.webp"
import hoseBarbImage from "@/assets/products/hose-barb-fitting.webp"

export const productDefinitions = [
  {
    id: "pelleting",
    image: pelletingImage,
    spec: "capacity",
    fit: "cover",
  },
  {
    id: "sheller",
    image: shellerImage,
    spec: "capacity",
    fit: "cover",
  },
  {
    id: "hose-barb",
    image: hoseBarbImage,
    spec: "type",
    fit: "contain",
  },
] as const

export type ProductId = (typeof productDefinitions)[number]["id"]
export type ProductSpec = (typeof productDefinitions)[number]["spec"]

export interface ProductCopy {
  name: string
  description: string
  imageAlt: string
  specValue: string
  quoteMessage: string
}
