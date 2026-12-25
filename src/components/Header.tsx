import type { ReactNode } from 'react'
import { EMAIL, LINKS, NAME, NAV, NAV_MORE } from '../site'
import {
  IconFile,
  IconGitHub,
  IconLayers,
  IconLinkedIn,
  IconMail,
  IconPlay,
  IconSpark,
  IconUser,
  IconWork,
} from './Icons'

const SHEET_ICONS: Record<string, ReactNode> = {
  Work: <IconWork />,
  Demos: <IconLayers />,
  Experience: <IconUser />,
  'How I work': <IconSpark />,
  Playground: <IconPlay />,
  CV: <IconFile />,
}

const isPage = (href: string) => !href.includes('#')

/** What opens under the header on phones and small tablets. */
export function MenuSheet({ current }: { current?: string }) {
  const sheet = [...NAV.slice(0, 3), ...NAV_MORE, NAV[3]]
  return (
    <div className="sheet">
      <nav aria-label="Main">
        {sheet.map(([href, label]) => (
          <a key={href} href={href} aria-current={isPage(href) && href === current ? 'page' : undefined}>
            {SHEET_ICONS[label]}
            {label}
          </a>
        ))}
      </nav>
      <div className="sheet-foot">
        <a className="icon-btn" href={LINKS.linkedin} rel="me" aria-label="LinkedIn profile">
          <IconLinkedIn size={18} />
        </a>
        <a className="icon-btn" href={LINKS.github} rel="me" aria-label="GitHub profile">
          <IconGitHub size={19} />
        </a>
        <a className="btn primary" href={`mailto:${EMAIL}`}>
          <IconMail size={16} />
          Email me
        </a>
      </div>
    </div>
  )
}

/** `current` marks the matching page link (CV, Playground) with aria-current="page". */
export function Header({ current }: { current?: string }) {
  return (
    <header className="site-head">
      <div className="nav-shell">
        <a className="brand" href="/">
          <svg className="mark" viewBox="0 0 22 14" width="22" height="14" aria-hidden="true" focusable="false">
            <rect x="0.5" y="0.5" width="5" height="5" rx="1.4" />
            <rect x="8.5" y="0.5" width="5" height="5" rx="1.4" />
            <rect x="16.5" y="0.5" width="5" height="5" rx="1.4" />
            <rect x="0.5" y="8.5" width="5" height="5" rx="1.4" />
            <rect className="gone" x="8.5" y="8.5" width="5" height="5" rx="1.4" />
            <rect x="16.5" y="8.5" width="5" height="5" rx="1.4" />
          </svg>
          <span className="brand-name">{NAME}</span>
        </a>
        <nav className="links" aria-label="Main">
          <span className="nav-ind" aria-hidden="true"></span>
          {NAV.map(([href, label]) => (
            <a key={href} href={href} data-nav aria-current={isPage(href) && href === current ? 'page' : undefined}>
              {label === 'CV' ? <IconFile size={16} /> : null}
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-end">
          <a className="icon-btn" href={LINKS.linkedin} rel="me" aria-label="LinkedIn profile" data-tip="LinkedIn">
            <IconLinkedIn size={17} />
          </a>
          <a className="icon-btn" href={LINKS.github} rel="me" aria-label="GitHub profile" data-tip="GitHub">
            <IconGitHub size={18} />
          </a>
          <a className="btn primary head-cta" href={`mailto:${EMAIL}`}>
            <IconMail size={16} />
            <span>Email me</span>
          </a>
          {/* Below 900px the links collapse into a sheet; it works without JS. */}
          <details className="mnav">
            <summary className="menu-btn">
              <span className="vh">Menu</span>
              <span className="bars" aria-hidden="true"></span>
            </summary>
            <MenuSheet current={current} />
          </details>
        </div>
      </div>
    </header>
  )
}
