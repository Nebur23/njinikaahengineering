import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";

import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";

import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import './index.css'
import App from './App.tsx'

if (typeof document !== "undefined") {
  const rootElement = document.getElementById("root")

  if (!rootElement) {
    throw new Error('Expected the app root element with id "root".')
  }

  const pathname =
    typeof window !== "undefined" ? window.location.pathname : "/"
  const storedYear = Number(rootElement.dataset.buildYear)
  const copyrightYear =
    Number.isInteger(storedYear) && storedYear > 0
      ? storedYear
      : new Date().getFullYear()
  const app = (
    <StrictMode>
      <App pathname={pathname} copyrightYear={copyrightYear} />
    </StrictMode>
  )

  if (rootElement.hasChildNodes()) {
    hydrateRoot(rootElement, app)
  } else {
    createRoot(rootElement).render(app)
  }
}
