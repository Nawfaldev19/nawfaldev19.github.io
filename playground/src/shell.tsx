// Build-time only: playground/vite.config.ts renders this to static HTML and injects it into
// index.html, so the page text, header and footer ship as plain markup. The demos mount later
// into their [data-demo] slots (see main.ts).
import { renderToStaticMarkup } from 'react-dom/server'
import { Header } from '../../src/components/Header'
import { Footer } from '../../src/components/Footer'
import { InkBackground } from '../../src/components/Document'
import { Page } from './Page'

export function renderShell(buildDate: string): string {
  return renderToStaticMarkup(
    <>
      <InkBackground />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header current="/playground/" />
      <Page />
      <Footer buildDate={buildDate} />
    </>,
  )
}
