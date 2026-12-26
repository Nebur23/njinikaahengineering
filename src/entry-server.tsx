import { renderToString } from "react-dom/server"
import App from "./App"
import { getSeoMetadata } from "./seo"

export function renderPage(pathname: string, copyrightYear: number) {
  return renderToString(
    <App pathname={pathname} copyrightYear={copyrightYear} />,
  )
}

export { getSeoMetadata }
