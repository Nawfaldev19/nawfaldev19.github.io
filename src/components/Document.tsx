import type { ReactNode } from 'react'
import { OG_IMAGE, NAME, abs } from '../site'
import { Header } from './Header'
import { Footer } from './Footer'

export type PageMeta = {
  title: string
  description: string
  /** Route path with leading and trailing slash, e.g. "/work/tixters/". */
  path: string
  ogType?: 'website' | 'article' | 'profile'
  noindex?: boolean
  jsonLd?: object
}

export type Assets = {
  css: string[]
  /** Module scripts for this page (home only). */
  js: string[]
  buildDate: string
}

const FONTS =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Hanken+Grotesk:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap'

export function Document({ meta, assets, children }: { meta: PageMeta; assets: Assets; children: ReactNode }) {
  const url = abs(meta.path)
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        {meta.noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
        <meta name="theme-color" content="#090C13" />
        <meta name="color-scheme" content="dark" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FONTS} />
        {assets.css.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <meta property="og:type" content={meta.ogType ?? 'website'} />
        <meta property="og:site_name" content={NAME} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={abs(OG_IMAGE)} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={abs(OG_IMAGE)} />
        {meta.jsonLd ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c') }}
          />
        ) : null}
        {assets.js.map((src) => (
          <script key={src} type="module" src={src} />
        ))}
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer buildDate={assets.buildDate} />
      </body>
    </html>
  )
}
