import fr from "./fr"
import en from "./en"

export type Language = "fr" | "en"

export function getLanguage(pathname: string): Language {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr"
}

export function getContent(pathname: string) {
  return getLanguage(pathname) === "en" ? en : fr
}
