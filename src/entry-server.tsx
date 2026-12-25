// Build-time only. scripts/prerender.mjs imports the SSR build of this file and writes one
// static HTML file per route. No React code is shipped to the browser.
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Document, type Assets, type PageMeta } from './components/Document'
import { editors, reportPerformance, tixters } from './content/cases'
import { Home } from './pages/Home'
import { Tixters } from './pages/Tixters'
import { ReportPerformance } from './pages/ReportPerformance'
import { Editors } from './pages/Editors'
import { Cv } from './pages/Cv'
import { NotFound } from './pages/NotFound'
import { Theme } from './pages/Theme'
import { JOB_TITLE, LINKS, NAME, abs } from './site'

export type Route = {
  meta: PageMeta
  /** Output file relative to dist/. */
  file: string
  inSitemap: boolean
  page: () => ReactElement
}

const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: NAME,
  jobTitle: JOB_TITLE,
  url: abs('/'),
  image: abs('/img/photo.jpg'),
  knowsAbout: ['React', 'TypeScript', 'Ruby on Rails', 'GraphQL', 'PostgreSQL'],
  sameAs: [LINKS.linkedin, LINKS.github],
}

const caseRoute = (c: typeof tixters, Page: () => ReactElement): Route => ({
  meta: { title: `${c.title} · ${NAME}`, description: c.oneLine, path: c.path, ogType: 'article' },
  file: c.path.slice(1) + 'index.html',
  inSitemap: true,
  page: () => <Page />,
})

export const routes: Route[] = [
  {
    meta: {
      title: 'Nawfal Imran · Senior Full Stack Developer',
      description:
        'Full-stack developer who takes products from idea to production. React, TypeScript, Ruby on Rails and GraphQL, on healthcare, clinic and ticketing platforms. Available for remote work.',
      path: '/',
      ogType: 'profile',
      jsonLd: personLd,
    },
    file: 'index.html',
    inSitemap: true,
    page: () => <Home />,
  },
  caseRoute(tixters, Tixters),
  caseRoute(reportPerformance, ReportPerformance),
  caseRoute(editors, Editors),
  {
    meta: {
      title: `CV · ${NAME}`,
      description: `CV of ${NAME}, ${JOB_TITLE}. Download the PDF.`,
      path: '/cv/',
    },
    file: 'cv/index.html',
    inSitemap: true,
    page: () => <Cv />,
  },
  {
    // The visual system. Reachable by address only: not linked, not in the sitemap, not indexed.
    meta: {
      title: `Theme · ${NAME}`,
      description: 'The colours, type, spacing, motion and components this site is built from.',
      path: '/theme/',
      noindex: true,
    },
    file: 'theme/index.html',
    inSitemap: false,
    page: () => <Theme />,
  },
  {
    meta: {
      title: `Page not found · ${NAME}`,
      description: 'This page does not exist.',
      path: '/404.html',
      noindex: true,
    },
    file: '404.html',
    inSitemap: false,
    page: () => <NotFound />,
  },
]

export function render(route: Route, assets: Assets): string {
  return (
    '<!doctype html>' +
    renderToStaticMarkup(
      <Document meta={route.meta} assets={assets}>
        {route.page()}
      </Document>,
    )
  )
}
