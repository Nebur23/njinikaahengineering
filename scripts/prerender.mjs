import { mkdir, readFile, rm, writeFile } from "node:fs/promises"
import path from "node:path"
import { pathToFileURL } from "node:url"

const SITE_URL = new URL(
  process.env.SITE_URL ?? "https://njinikaahengineering.com",
).origin
const BUILD_YEAR = new Date().getUTCFullYear()
const LAST_MODIFIED = new Date().toISOString().slice(0, 10)
const pages = [
  { language: "fr", pathname: "/", file: "index.html" },
  { language: "en", pathname: "/en/", file: "en/index.html" },
]

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }

    return entities[character]
  })
}

function createHead(metadata, siteUrl) {
  const image = `${siteUrl}/og.jpg`
  const tags = [
    `<title>${escapeHtml(metadata.title)}</title>`,
    `<meta name="description" content="${escapeHtml(metadata.description)}" />`,
    `<link rel="canonical" href="${escapeHtml(metadata.canonical)}" />`,
    `<link rel="alternate" hreflang="fr" href="${escapeHtml(metadata.alternates.fr)}" />`,
    `<link rel="alternate" hreflang="en" href="${escapeHtml(metadata.alternates.en)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(metadata.alternates.default)}" />`,
    `<meta property="og:title" content="${escapeHtml(metadata.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(metadata.description)}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:url" content="${escapeHtml(metadata.canonical)}" />`,
    `<meta property="og:locale" content="${metadata.locale}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(metadata.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(metadata.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    `<script type="application/ld+json">${JSON.stringify(metadata.structuredData).replace(/</g, "\\u003c")}</script>`,
  ]

  return tags.join("\n    ")
}

function replaceRequired(html, search, replacement, file) {
  if (!html.includes(search)) {
    throw new Error(`Expected build placeholder was not found in ${file}: ${search}`)
  }

  return html.replace(search, replacement)
}

const prerenderDirectory = path.resolve(".prerender")

try {
  const serverEntry = await import(
    pathToFileURL(path.join(prerenderDirectory, "entry-server.js")).href
  )

  if (
    typeof serverEntry.renderPage !== "function" ||
    typeof serverEntry.getSeoMetadata !== "function"
  ) {
    throw new Error("The prerender entry must export renderPage and getSeoMetadata.")
  }

  for (const page of pages) {
    const outputFile = path.resolve("dist", page.file)
    const template = await readFile(outputFile, "utf8")
    const metadata = serverEntry.getSeoMetadata(page.language, SITE_URL)
    const appHtml = serverEntry.renderPage(page.pathname, BUILD_YEAR)
    let html = replaceRequired(
      template,
      "<!-- SEO_META -->",
      createHead(metadata, SITE_URL),
      page.file,
    )
    const languageTag = html.match(/<html lang="(?:fr|en)">/)
    if (!languageTag) {
      throw new Error(`Expected an html language attribute in ${page.file}.`)
    }
    html = html.replace(languageTag[0], `<html lang="${page.language}">`)
    html = replaceRequired(
      html,
      '<div id="root" data-build-year="__BUILD_YEAR__"><!--APP_HTML--></div>',
      `<div id="root" data-build-year="${BUILD_YEAR}">${appHtml}</div>`,
      page.file,
    )

    await writeFile(outputFile, html)
  }

  const routes = [`${SITE_URL}/`, `${SITE_URL}/en/`]
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.flatMap((url) => [
      "  <url>",
      `    <loc>${url}</loc>`,
      `    <lastmod>${LAST_MODIFIED}</lastmod>`,
      "  </url>",
    ]),
    "</urlset>",
    "",
  ].join("\n")

  await mkdir(path.resolve("dist", "en"), { recursive: true })
  await writeFile(path.resolve("dist", "sitemap.xml"), sitemap)
  await writeFile(
    path.resolve("dist", "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  )
} finally {
  await rm(prerenderDirectory, { recursive: true, force: true })
}
