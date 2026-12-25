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
  /** Font files to preload (woff2). */
  preload: string[]
  /** Module scripts for this page. */
  js: string[]
  buildDate: string
}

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
        <meta name="theme-color" content="#FAF8F4" />
        <meta name="color-scheme" content="light" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        {/* Motion flag before first paint, so animated blocks never flash. Removed again if main.ts never runs. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(d){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('mo');setTimeout(function(){if(!d.classList.contains('mo-ok'))d.classList.remove('mo')},2500)})(document.documentElement)",
          }}
        />
        {assets.preload.map((href) => (
          <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="" />
        ))}
        {assets.css.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        {/* Pictures drawn by scripts would be empty boxes without them. */}
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: '.ba canvas,.smap-stage{display:none}' }} />
        </noscript>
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
        <Header current={meta.path} />
        {children}
        <Footer buildDate={assets.buildDate} />
      </body>
    </html>
  )
}
