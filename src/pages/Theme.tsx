import type { ReactNode } from 'react'
import { Demo } from '../../playground/src/Page'
import demoCss from '../../playground/src/playground.css?raw'
import pageCss from '../theme/theme-page.css?raw'
import tokensCss from '../theme/tokens.css?raw'
import { PAIRS, contrast, parseTheme, type Group, type Token } from '../theme/parse'
import { BeforeAfter, LivePicture } from '../components/BeforeAfter'
import { Call, Chart, ContactBand, Engineers, Moves, NextWork, Pair, Section } from '../components/Case'
import { LockCard } from '../components/CaseStory'
import { EmailCopy } from '../components/Contact'
import { CvJob, CvSheet, CvSkills } from '../components/CvParts'
import {
  AlsoBuilt,
  Facts,
  Faq,
  HomeQuotes,
  HowIWork,
  Jobs,
  Marquee,
  OpenSourceCard,
  Portrait,
  Proof,
} from '../components/HomeParts'
import { MenuSheet } from '../components/Header'
import * as Icons from '../components/Icons'
import { ProductTour, TourWaves, Waves } from '../components/ProductTour'
import { Quotes } from '../components/Quotes'
import { Chips, Frame, SeatMap } from '../components/WorkCard'
import { flagships } from '../content/cases'
import { cvJobs } from '../content/cv'
import { tixtersQuotes } from '../content/quotes'
import { LostLinks, MissingSeat } from './NotFound'

const theme = parseTheme(tokensCss)
const ref = (name: string) => `var(${name})`
const byArea = (area: string) => theme.groups.filter((g) => g.area === area)
const group = (area: string, name: string) => {
  const g = theme.groups.find((x) => x.area === area && x.name === name)
  if (!g) throw new Error(`Theme page: no group "${area}: ${name}" in tokens.css`)
  return g
}
const short = (value: string) => value.replace(/var\((--[\w-]+)\)/g, '$1')

/** A token name that copies itself when clicked (src/client/theme-page.ts). Plain text without JavaScript. */
function Name({ children }: { children: string }) {
  return (
    <button className="th-name" type="button" data-token={children}>
      {children}
    </button>
  )
}

/** Says when a token has another value on some screens. */
function Elsewhere({ name }: { name: string }) {
  const other = theme.screens.flatMap((s) =>
    s.tokens.filter((t) => t.name === name).map((t) => `${s.name}: ${short(t.value)}`),
  )
  return other.length ? <span className="th-value">{other.join(' · ')}</span> : null
}

function Table({ tokens, show }: { tokens: Token[]; show: (t: Token) => ReactNode }) {
  return (
    <div className="th-rows">
      {tokens.map((t) => (
        <div className="th-row" key={t.name}>
          <div className="th-show">{show(t)}</div>
          <div className="th-what">
            <Name>{t.name}</Name>
            <span className="th-value">{short(t.value)}</span>
            <Elsewhere name={t.name} />
            {t.use ? <span className="th-use">{t.use}</span> : null}
          </div>
        </div>
      ))}
    </div>
  )
}

/** Samples in a grid, for values that are easiest to judge side by side. */
function Tiles({ tokens, show, small }: { tokens: Token[]; show?: (t: Token) => ReactNode; small?: boolean }) {
  return (
    <ul className={small ? 'th-tiles th-small' : 'th-tiles'}>
      {tokens.map((t) => (
        <li key={t.name}>
          {show?.(t)}
          <Name>{t.name}</Name>
          <span className="th-value">{short(t.value)}</span>
          <Elsewhere name={t.name} />
          {t.use ? <span className="th-use">{t.use}</span> : null}
        </li>
      ))}
    </ul>
  )
}

function Swatches({ g, roles }: { g: Group; roles?: boolean }) {
  return (
    <section className="th-group">
      <h3>{g.name}</h3>
      {g.note ? <p>{g.note}</p> : null}
      <ul className={roles ? 'th-swatches th-roles' : 'th-swatches'}>
        {g.tokens.map((t) => (
          <li key={t.name}>
            <span className="th-swatch" style={{ background: ref(t.name) }}></span>
            <Name>{t.name}</Name>
            <span className="th-value">{short(t.value)}</span>
            {t.use ? <span className="th-use">{t.use}</span> : null}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Part({ id, title, intro, children }: { id: string; title: ReactNode; intro: ReactNode; children: ReactNode }) {
  return (
    <section className="th-part" id={id} aria-labelledby={`${id}-h`}>
      <header>
        <h2 id={`${id}-h`}>{title}</h2>
        <p>{intro}</p>
      </header>
      {children}
    </section>
  )
}

/** One component: live, with when to use it and where it lives. */
function Piece({
  name,
  code,
  file,
  use,
  avoid,
  states,
  wide,
  children,
}: {
  name: string
  /** Component or class to write. */
  code: string
  file: string
  use: ReactNode
  avoid?: ReactNode
  states?: ReactNode
  wide?: boolean
  children: ReactNode
}) {
  const id = pieceId(name)
  return (
    <article className={wide ? 'th-piece th-wide' : 'th-piece'} id={id} aria-labelledby={`${id}-h`}>
      <div className="th-about">
        <h3 id={`${id}-h`}>{name}</h3>
        <p>{use}</p>
        {avoid ? (
          <p>
            <strong>Not for:</strong> {avoid}
          </p>
        ) : null}
        {states ? (
          <p>
            <strong>States:</strong> {states}
          </p>
        ) : null}
        <p className="th-code">
          <code>{code}</code> <span>{file}</span>
        </p>
      </div>
      <div className="th-live">{children}</div>
    </article>
  )
}

const STATES = [
  ['Rest', undefined],
  ['Hover', 'hover'],
  ['Focus', 'focus'],
  ['Pressed', 'hover active'],
] as const

/** Each state side by side. src/client/theme-page.ts copies the site's own :hover, :focus-visible and :active rules. */
function States({ rows }: { rows: [string, (state?: string) => ReactNode][] }) {
  return (
    <div className="th-states">
      {rows.map(([name, draw]) => (
        <ul key={name} aria-label={`${name}: states`}>
          {STATES.map(([label, state]) => (
            <li key={label}>
              {draw(state)}
              <span className="th-value">{label}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}

const CONTENTS: [string, string][] = [
  ['principles', 'Principles'],
  ['colour', 'Colour'],
  ['light', 'Light'],
  ['type', 'Type'],
  ['space', 'Space'],
  ['screens', 'Screens'],
  ['shape', 'Shape'],
  ['motion', 'Motion'],
  ['icons', 'Icons'],
  ['components', 'Components'],
  ['access', 'Access'],
  ['writing', 'Writing'],
  ['changing', 'Changing it'],
]

/** Component groups, in page order, for the index at the top of the section. */
const PIECES: [string, string[]][] = [
  ['Every page', ['Header', 'Phone menu', 'Footer', 'Skip link']],
  ['Actions and links', ['Buttons', 'Arrow link', 'Text links', 'Icon button', 'Email row', 'Back link']],
  ['Small pieces', ['Tags', 'Status dot', 'Proof list', 'Facts', 'Card', 'Key numbers', 'Fold', 'Questions']],
  [
    'Pictures and data',
    [
      'Portrait',
      'Product showcase',
      'Project panel',
      'Before and after',
      'Bar chart',
      'Open-source card',
      'Seat map',
      'Window frame',
      'Scroll story',
      'Lock card',
      'Missing seat',
    ],
  ],
  [
    'Page sections',
    [
      'Section',
      'Skills strip',
      'Experience list',
      'CV job',
      'CV skills',
      'CV sheet',
      'Steps',
      'Statement',
      'Side by side',
      'Quotes',
      'Large quotes',
      'How I work',
      'More work',
      'Way out',
      'Closing band',
    ],
  ],
  ['Playground', ['Contents pills', 'Demo']],
]
const pieceId = (name: string) => `c-${name.toLowerCase().replace(/[^a-z]+/g, '-')}`

const TITLE_SAMPLE: Record<string, string> = {
  '--title-hero': 'From idea',
  '--title-name': 'Nawfal Imran',
  '--title-page': 'About 11× faster',
  '--title-band': 'Hiring a developer?',
  '--title-panel': 'Tixters runs the show',
  '--title-statement': 'One hard rule',
  '--title-role': 'Senior Full Stack Developer',
  '--title-section': 'Selected work',
  '--title-chapter': 'The problem',
  '--title-number': '40–56 fps',
  '--title-card': 'A finance report',
  '--title-lead': 'Design, build and ship.',
  '--title-sub': 'Senior full-stack developer.',
  '--title-small': 'Working with me',
  '--title-item': 'Measured first.',
  '--title-mini': 'Large diagrams',
}

/** /theme/. The whole visual system, drawn with the site's own components and read from src/theme/tokens.css. */
export function Theme() {
  const count = Object.keys(theme.values).length
  return (
    <main id="main" className="pg th" tabIndex={-1} data-theme-page>
      {/* Only this page needs these styles, so the site's stylesheet doesn't carry them. */}
      <style dangerouslySetInnerHTML={{ __html: demoCss + pageCss }} />
      <p className="vh" role="status" data-theme-said></p>
      <div className="wrap">
        <header className="pg-panel th-hero">
          <Waves once />
          <p className="pg-eyebrow">Theme · {count} tokens</p>
          <h1>
            One look, <em>one source</em>
          </h1>
          <p className="cs-lead">
            Every colour, size, space and movement on this site, shown with the site's own parts.{' '}
            <span data-theme-js hidden>
              Click a name to copy it.
            </span>
          </p>
        </header>

        <nav className="th-contents" aria-label="Theme contents">
          <ul>
            {CONTENTS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <Part id="principles" title="Principles" intro="Five rules that settle most design questions.">
          <ol className="th-rules">
            <li>
              <h3>One accent, used sparingly</h3>
              <p>Orange marks one word per heading, key numbers and focus. If everything is orange, nothing is.</p>
            </li>
            <li>
              <h3>Black does, orange says</h3>
              <p>Main buttons and chosen tabs are black. Orange is for meaning, never for a large filled button.</p>
            </li>
            <li>
              <h3>Show the thing itself</h3>
              <p>
                Live pictures and real screens come before description. Product colours stay inside product screens.
              </p>
            </li>
            <li>
              <h3>White floats on paper</h3>
              <p>Panels are white on a warm page, with a hairline. Only things that really float cast a shadow.</p>
            </li>
            <li>
              <h3>Light appears three times</h3>
              <p>The orange glow opens the page, lifts the lead project and closes the page. Nowhere else on home.</p>
            </li>
          </ol>
        </Part>

        <Part
          id="colour"
          title="Colour"
          intro="Raw colours are the paint. Roles say what each one is for. Components only ever use roles, so changing one line changes the site."
        >
          <h3 className="th-sub">Roles</h3>
          {byArea('Colour roles').map((g) => (
            <Swatches g={g} key={g.name} roles />
          ))}
          <h3 className="th-sub">Contrast</h3>
          <p className="th-note">
            Text needs 4.5 to 1 and large marks need 3 to 1 (WCAG AA). The check runs with every lint, so a colour
            change that breaks reading fails before it ships.
          </p>
          <ul className="th-pairs">
            {PAIRS.map(([text, surface, least, where]) => {
              const ratio = contrast(theme.values[text], theme.values[surface])
              return (
                <li key={text + surface} style={{ background: ref(surface), color: ref(text) }}>
                  <strong>{where}</strong>
                  <span>
                    {ratio.toFixed(1)} to 1, needs {least}
                  </span>
                </li>
              )
            })}
          </ul>
          <details className="eng th-raw">
            <summary>
              <span className="chev" aria-hidden="true"></span>Raw colours, for when a role needs a new one
            </summary>
            <div className="eng-body">
              {byArea('Raw colours').map((g) => (
                <Swatches g={g} key={g.name} />
              ))}
            </div>
          </details>
        </Part>

        <Part id="light" title="Light" intro={group('Light', 'Glow and waves').note}>
          <div className="th-lights">
            <div className="th-light" style={{ background: 'var(--gradient-panel)' }}>
              <TourWaves />
              <p>Waves on a panel: see-through bands, always moving, with a pause button.</p>
            </div>
            <div className="th-light th-dark">
              <Waves once />
              <p>Waves on dark: solid bands that sweep in once and settle.</p>
            </div>
          </div>
          <Tiles
            tokens={group('Light', 'Glow and waves').tokens}
            show={(t) => <span className="th-swatch" style={{ background: ref(t.name) }}></span>}
          />
        </Part>

        <Part id="type" title="Type" intro={group('Type', 'Families').note}>
          <div className="th-families">
            {group('Type', 'Families').tokens.map((t) => (
              <div key={t.name}>
                <p
                  className="th-letters"
                  style={{ fontFamily: ref(t.name), fontStyle: t.name === '--font-serif' ? 'italic' : undefined }}
                >
                  Aa
                </p>
                <Name>{t.name}</Name>
                <span className="th-value">{t.value.split(',')[0].replace(/'/g, '')}</span>
                <span className="th-use">{t.use}</span>
              </div>
            ))}
          </div>
          <h3 className="th-sub">A heading</h3>
          <p className="th-example">
            Selected <em>work</em>
          </p>
          <p className="th-note">
            Heavy sans, with one word in <code>&lt;em&gt;</code>. The serif is set 10% larger so both look the same
            size.
          </p>
          <h3 className="th-sub">Title sizes</h3>
          <p className="th-note">{group('Type', 'Title sizes').note}</p>
          <Table
            tokens={group('Type', 'Title sizes').tokens}
            show={(t) => (
              <span
                className={t.name === '--title-role' ? 'th-title th-serif' : 'th-title'}
                style={{ fontSize: ref(t.name) }}
                data-size
              >
                {TITLE_SAMPLE[t.name]}
              </span>
            )}
          />
          <h3 className="th-sub">Text sizes</h3>
          <Table
            tokens={group('Type', 'Text sizes').tokens}
            show={(t) =>
              t.value.endsWith('em') ? (
                <span className="th-title" style={{ fontSize: 'var(--title-item)' }}>
                  {t.name === '--text-serif' ? (
                    <>
                      Selected <em>work</em>
                    </>
                  ) : (
                    <>
                      Run <code>npm run lint</code>
                    </>
                  )}
                </span>
              ) : (
                <span
                  className={t.name === '--text-numeral' ? 'th-serif' : undefined}
                  style={{ fontSize: ref(t.name) }}
                  data-size={t.value.startsWith('clamp') || undefined}
                >
                  {t.name === '--text-numeral' ? '1' : t.name === '--text-mark' ? '“' : 'Built for real people'}
                </span>
              )
            }
          />
          <h3 className="th-sub">Weights</h3>
          <Tiles
            tokens={group('Type', 'Weights').tokens}
            show={(t) => (
              <span style={{ fontWeight: ref(t.name), fontSize: 'var(--text-2xl)' }}>Ship it, then own it</span>
            )}
          />
          <h3 className="th-sub">Line heights</h3>
          <Tiles
            tokens={group('Type', 'Line heights').tokens}
            show={(t) => (
              <span className="th-lines" style={{ lineHeight: ref(t.name) }}>
                Designed, built and shipped,
                <br />
                then looked after.
              </span>
            )}
          />
          <h3 className="th-sub">Letter spacing</h3>
          <Tiles
            tokens={group('Type', 'Letter spacing').tokens}
            show={(t) => (
              <span style={{ letterSpacing: ref(t.name), fontSize: 'var(--text-2xl)' }}>From idea to production</span>
            )}
          />
        </Part>

        <Part
          id="space"
          title="Space"
          intro="Steps are for distances inside a component. Fluid spaces are for layout: they grow with the window so a page breathes at every size."
        >
          <h3 className="th-sub">Steps</h3>
          <Tiles
            small
            tokens={group('Space', 'Steps').tokens}
            show={(t) => <span className="th-step" style={{ width: ref(t.name), height: ref(t.name) }}></span>}
          />
          <h3 className="th-sub">Fluid</h3>
          <Tiles
            tokens={group('Space', 'Fluid').tokens}
            show={(t) => <span className="th-bar" style={{ width: ref(t.name) }} data-width></span>}
          />
          <h3 className="th-sub">Sizes</h3>
          <p className="th-note">{group('Size', 'Page').note}</p>
          <Tiles tokens={group('Size', 'Page').tokens} />
          <h3 className="th-sub">Layers</h3>
          <Tiles tokens={byArea('Layers')[0].tokens} />
        </Part>

        <Part
          id="screens"
          title="Screens"
          intro="Sizes change in the theme first, on three kinds of screen. A component adds its own rule only when its layout changes, and only at the widths below."
        >
          <div className="th-screens">
            <section>
              <h3>Desktop</h3>
              <p>The default. Everything above is a desktop value.</p>
            </section>
            {theme.screens.map((s) => (
              <section key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.range}</p>
                <dl>
                  {s.tokens.map((t) => (
                    <div key={t.name}>
                      <dt>{t.name}</dt>
                      <dd>{short(t.value)}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
          <h3 className="th-sub">Where layouts may change</h3>
          <dl className="th-edges">
            {theme.edges.map((e) => (
              <div key={e.side + e.size}>
                <dt>
                  {e.size}px {e.side}
                </dt>
                <dd>{e.note}</dd>
              </div>
            ))}
          </dl>
          <h3 className="th-sub">What to expect on each</h3>
          <ul className="th-list">
            <li>
              <strong>Phone:</strong> one column, main buttons 50px tall, product screens cropped to one readable part.
            </li>
            <li>
              <strong>Tablet:</strong> two columns wherever both halves still fit. Never a stretched phone page.
            </li>
            <li>
              <strong>Short laptop:</strong> titles and windows follow the height, so the first screen holds together.
            </li>
            <li>
              <strong>Touch:</strong> every control is at least <code>--size-tap</code> tall. The one exception is
              inside the node editor demo, which opens as a plain form on phones. Hover effects are extras.
            </li>
          </ul>
        </Part>

        <Part id="shape" title="Shape" intro={group('Shape', 'Corners').note}>
          <h3 className="th-sub">Corners</h3>
          <Tiles
            tokens={group('Shape', 'Corners').tokens}
            show={(t) => (
              <span
                className={t.name === '--radius-round' ? 'th-corner th-circle' : 'th-corner'}
                style={{ borderRadius: ref(t.name) }}
              ></span>
            )}
          />
          <h3 className="th-sub">Depth</h3>
          <p className="th-note">{group('Shape', 'Depth').note}</p>
          <ul className="th-tiles">
            {group('Shape', 'Depth').tokens.map((t) => (
              <li key={t.name}>
                <span className="th-depth" style={{ boxShadow: ref(t.name) }}></span>
                <Name>{t.name}</Name>
                <span className="th-value">{short(t.value)}</span>
                <span className="th-use">{t.use}</span>
              </li>
            ))}
          </ul>
        </Part>

        <Part
          id="motion"
          title="Motion"
          intro="Movement explains or welcomes; it never delays. Visitors who ask for less motion get the finished picture at once."
        >
          <p className="th-play-row" data-theme-js hidden>
            <button className="btn" type="button" data-theme-play>
              Play all
            </button>
          </p>
          <div className="th-moves">
            {[...group('Motion', 'Speed').tokens, ...group('Motion', 'Easing').tokens].map((t) => {
              const speed = t.name.startsWith('--time')
              if (['--time-drift', '--time-step', '--time-pulse'].includes(t.name)) return null
              return (
                <div key={t.name}>
                  <span className="th-track">
                    <i
                      style={{
                        transitionDuration: speed ? ref(t.name) : 'var(--time-draw)',
                        transitionTimingFunction: speed ? 'var(--ease-out)' : ref(t.name),
                      }}
                    ></i>
                  </span>
                  <Name>{t.name}</Name>
                  <span className="th-value">{t.value}</span>
                  <span className="th-use">{t.use}</span>
                </div>
              )
            })}
          </div>
          <Tiles
            tokens={group('Motion', 'Speed').tokens.filter((t) =>
              ['--time-pulse', '--time-drift', '--time-step'].includes(t.name),
            )}
          />
          <ul className="th-list">
            <li>
              <strong>Blocks</strong> rise 12px and fade in once, one after another, when they come into view.
            </li>
            <li>
              <strong>Live pictures</strong> play once when 60% visible, then belong to the visitor. They stop off
              screen.
            </li>
            <li>
              <strong>Waves</strong> keep the pace they have in the Tixters app: one pass takes 46 to 128 seconds.
            </li>
            <li>
              <strong>Waves and strips that keep moving</strong> have a pause button. Live dots beat three times, then
              rest. Only the soft light behind the home headline drifts on its own.
            </li>
            <li>
              <strong>Hover</strong> moves arrows 5px and lifts buttons 2px. Cards change their outline, not their size.
            </li>
            <li>
              <strong>The header's marker</strong> is the only spring: it overshoots a little, then settles.
            </li>
          </ul>
        </Part>

        <Part
          id="icons"
          title="Icons"
          intro="Thin outlines on a 24px grid, in the text colour. Logos are filled, as their owners draw them. An icon never stands alone without a label for screen readers. Ticks, locks and arrows are drawn by the parts that use them."
        >
          <ul className="th-icons">
            {Object.entries(Icons).map(([name, Icon]) => (
              <li key={name}>
                <Icon size={24} />
                <span className="th-value">{name}</span>
              </li>
            ))}
          </ul>
        </Part>

        <Part id="components" title="Components" intro="The site's parts, live. These are the real ones, not copies.">
          <nav className="th-index" aria-label="Components">
            {PIECES.map(([kind, names]) => (
              <div key={kind}>
                <h3>{kind}</h3>
                <ul>
                  {names.map((n) => (
                    <li key={n}>
                      <a href={`#${pieceId(n)}`}>{n}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <p className="th-kind">
            Every page <a href="#components">All components</a>
          </p>
          <Piece
            name="Header"
            code="<Header current />"
            file="Header.tsx"
            use="A floating pill: name, four links, two profiles, one black button. It hides while reading down and returns on the way up. The marker behind the links follows the pointer, then the section in view."
            avoid="a second row, or more than four links."
            states="see-through at the top; nearly solid with a shadow once the page moves; hidden while scrolling down; folded into a menu at 900px and below; an icon instead of the button at 380px and below"
          >
            <p className="th-note">It's at the top of this page. Scroll up a little to bring it back.</p>
          </Piece>
          <Piece
            name="Phone menu"
            code="<MenuSheet current />"
            file="Header.tsx"
            use="Every page, one tap each, with an icon and a full-height row. It opens under the header."
            states="closed, open, current page; closes with Escape or a tap outside; works without JavaScript"
          >
            <div className="th-narrow th-sheet">
              <MenuSheet current="/cv/" />
            </div>
          </Piece>
          <Piece
            name="Footer"
            code="<Footer buildDate />"
            file="Footer.tsx"
            use="One quiet line: name, the date the site was last updated, and the links that didn't fit above."
            avoid="anything a visitor must see."
            states="a hairline above it on pages that don't end with the closing band"
          >
            <p className="th-note">It's at the bottom of this page.</p>
          </Piece>
          <Piece
            name="Skip link"
            code=".skip"
            file="elements.css"
            use="The first thing the Tab key reaches: jumps over the header. Press Tab at the top of any page to see it."
            states="hidden until focused"
          >
            <a className="skip th-skip" href="#main">
              Skip to content
            </a>
          </Piece>
          <p className="th-kind">
            Actions and links <a href="#components">All components</a>
          </p>
          <Piece
            name="Buttons"
            code=".btn, .btn.primary"
            file="buttons.css"
            use="One black button per view for the main action. Outlined buttons for everything beside it."
            avoid="moving between pages inside text. Use a link."
            states="rest, hover, focus, pressed; on dark both turn light, as in the open-source card"
          >
            <States
              rows={[
                [
                  'Main',
                  (state) => (
                    <a className="btn primary btn-go" href="#c-buttons" data-state={state}>
                      Email me
                      <span className="go" aria-hidden="true">
                        →
                      </span>
                    </a>
                  ),
                ],
                [
                  'Beside it',
                  (state) => (
                    <a className="btn" href="#c-buttons" data-state={state}>
                      <Icons.IconFile size={16} />
                      Download CV
                    </a>
                  ),
                ],
              ]}
            />
          </Piece>
          <Piece
            name="Arrow link"
            code=".h-lead-go"
            file="buttons.css"
            use="The way into a case study. The arrow moves 5px on hover."
            states="hover, focus ring"
          >
            <States
              rows={[
                [
                  'Arrow link',
                  (state) => (
                    <a className="h-lead-go" href="#c-arrow-link" data-state={state}>
                      Read the case study
                      <span className="arr" aria-hidden="true">
                        →
                      </span>
                    </a>
                  ),
                ],
              ]}
            />
          </Piece>
          <Piece
            name="Text links"
            code=".link, .link.quiet"
            file="buttons.css"
            use="Links that stand beside a button. The quiet one is for the least important of them."
            avoid="links inside a sentence. Those need no class."
            states="hover turns the underline orange"
          >
            <States
              rows={[
                [
                  'Link',
                  (state) => (
                    <a className="link" href="#c-text-links" data-state={state}>
                      LinkedIn
                    </a>
                  ),
                ],
                [
                  'Quiet',
                  (state) => (
                    <a className="link quiet" href="#c-text-links" data-state={state}>
                      GitHub
                    </a>
                  ),
                ],
              ]}
            />
          </Piece>
          <Piece
            name="Icon button"
            code=".icon-btn"
            file="buttons.css"
            use="A profile link in the header. The name shows as a tooltip and is read to screen readers."
            avoid="actions people may not recognise. Use words."
            states="hover, focus ring, tooltip"
          >
            <States
              rows={[
                [
                  'Icon button',
                  (state) => (
                    <a
                      className="icon-btn"
                      href="#c-icon-button"
                      aria-label="GitHub"
                      data-tip="GitHub"
                      data-state={state}
                    >
                      <Icons.IconGitHub />
                    </a>
                  ),
                ],
              ]}
            />
          </Piece>
          <Piece
            name="Email row"
            code="<EmailCopy />"
            file="Contact.tsx"
            use="The address with a Copy button. The button appears only when copying works."
            states="copied, for 1.6 seconds, also announced to screen readers"
          >
            <EmailCopy />
          </Piece>
          <Piece
            name="Back link"
            code=".cs-back"
            file="case.css"
            use="The way back to all work, at the top of a case study. The one arrow that points left."
            states="hover"
          >
            <p className="cs-back">
              <a href="/#work">
                <span aria-hidden="true">←</span> All work
              </a>
            </p>
          </Piece>
          <p className="th-kind">
            Small pieces <a href="#components">All components</a>
          </p>
          <Piece
            name="Tags"
            code="<Chips tags />"
            file="WorkCard.tsx"
            use="The stack on a case study. Mono, quiet, never clickable."
          >
            <Chips tags={['React', 'TypeScript', 'GraphQL']} />
          </Piece>
          <Piece
            name="Status dot"
            code=".dot"
            file="elements.css"
            use="Green means live or open. Three slow beats, then still."
            avoid="showing status by colour alone. Words sit beside it."
            states="still for reduced motion"
          >
            <p>
              <span className="dot" aria-hidden="true"></span>Now
            </p>
          </Piece>
          <Piece
            name="Proof list"
            code="<Proof />"
            file="HomeParts.tsx"
            use="Three results beside the opening headline, each with a drawn tick."
            avoid="promises. Only results that can be shown."
          >
            <Proof />
          </Piece>
          <Piece name="Facts" code="<Facts />" file="HomeParts.tsx" use="Two or three label and answer pairs.">
            <div className="th-narrow">
              <Facts />
            </div>
          </Piece>
          <Piece
            name="Card"
            code=".pg-card"
            file="page.css"
            use="One idea with a title. White, hairline outline, no shadow."
            avoid="cards inside cards."
          >
            <div className="pg-card">
              <h3>Open-source demos</h3>
              <p>Ten small public projects with tests.</p>
              <a href="#c-card">github.com/Nawfaldev19</a>
            </div>
          </Piece>
          <Piece
            name="Key numbers"
            code=".pg-stats"
            file="page.css"
            use="Up to four results in a row. The number first, then what it measures, in plain words."
            avoid="numbers without a source on the page."
            wide
          >
            <dl className="pg-stats">
              {[
                ['About 11×', 'faster finance report'],
                ['40–56 fps', 'when editing large diagrams, up from under 10'],
                ['500+', 'merged PRs I contributed to'],
                ['50+', 'tickets through my AI workflow'],
              ].map(([value, label]) => (
                <div key={value}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </Piece>
          <Piece
            name="Fold"
            code="<Engineers />"
            file="Case.tsx"
            use="Depth for the readers who want it, one click away. Works without JavaScript. The second kind is a fold on phones only."
            avoid="anything a visitor must see."
            states="closed, open"
          >
            <Engineers>
              <p>The detail goes here, for people who read code.</p>
            </Engineers>
            <Engineers open>
              <p>And this is how it looks open.</p>
            </Engineers>
            <div className="h-about th-also">
              <AlsoBuilt />
            </div>
          </Piece>
          <Piece
            name="Questions"
            code="<Faq />"
            file="HomeParts.tsx"
            use="Short questions that open in place, separated by hairlines."
            states="closed, open"
          >
            <Faq />
          </Piece>
          <p className="th-kind">
            Pictures and data <a href="#components">All components</a>
          </p>
          <Piece
            name="Portrait"
            code="<Portrait />"
            file="HomeParts.tsx"
            use="The photo in a ring on a warm ground, with two floating badges. Once, on home."
            states="the ring draws itself and the badges pop in on load"
          >
            <div className="th-narrow">
              <Portrait />
            </div>
          </Piece>
          <Piece
            name="Product showcase"
            code="<ProductTour />"
            file="ProductTour.tsx"
            use="Real product screens in a floating window, with a pill switch. Changing screen pushes the waves behind it."
            avoid="more than four or five screens."
            states="switches without JavaScript; arrow keys move between screens"
            wide
          >
            <div className="h-lead">
              <TourWaves />
              <ProductTour>
                <a className="h-lead-go" href="/work/tixters/">
                  Read the case study
                  <span className="arr" aria-hidden="true">
                    →
                  </span>
                </a>
              </ProductTour>
            </div>
          </Piece>
          <Piece
            name="Project panel"
            code="<BeforeAfter />"
            file="BeforeAfter.tsx"
            use="A project on home: what it was, a live picture, and the way into the case study. Two sit side by side."
            states="before, after"
          >
            <div className="h-two th-one">
              <BeforeAfter
                kind="shapes"
                slug="theme-sample"
                path="/work/editors/"
                name="Diagram editor"
                context="DeltaLabs · Healthcare platform"
                title={
                  <>
                    Large diagrams, from under 10 to <em>40–56 fps</em>
                  </>
                }
                text="I removed what made the whole diagram redraw."
                label="Frames per second"
                before={{ value: 'under 10', note: 'Simplified: moving one shape redrew the whole diagram.' }}
                after={{ value: '40–56', note: 'Simplified: the whole diagram no longer redraws.' }}
              />
            </div>
          </Piece>
          <Piece
            name="Before and after"
            code="<LivePicture />"
            file="BeforeAfter.tsx"
            use="One result as a moving picture. It plays once, then the switch is the visitor's."
            avoid="decoration. Every picture must show something true, and say so if it is simplified."
            states="before, after, still picture for reduced motion"
          >
            <LivePicture
              kind="queries"
              name="Finance report"
              label="Database queries per load"
              before={{ value: '12,000+', note: 'Each dot is one query.' }}
              after={{ value: 'about 9', note: 'Each dot is one query, counted from the code.' }}
            />
          </Piece>
          <Piece
            name="Bar chart"
            code="<Chart />"
            file="Case.tsx"
            use="Before and after, drawn to scale from zero. Grey is before, orange is after."
            avoid="more than three groups, or an axis that doesn't start at zero."
          >
            <div className="cs-fig">
              <Chart
                label="Database queries per load. Before: 12,000+. After: about 9."
                height={62}
                caption="Drawn to scale. The orange bar would be thinner than a pixel, so it is drawn 3 pixels wide."
              >
                <text className="lab" x="0" y="14">
                  Finance report
                </text>
                <rect className="bar-b" x="0" y="22" width="78%" height="14" rx="2" />
                <text x="78%" dx="8" y="33">
                  12,000+
                </text>
                <rect className="bar-a" x="0" y="40" width="3" height="14" rx="1" />
                <text x="3" dx="8" y="51">
                  about 9
                </text>
              </Chart>
            </div>
          </Piece>
          <Piece
            name="Open-source card"
            code="<OpenSourceCard />"
            file="HomeParts.tsx"
            use="The one dark card on home. Two durations are played in real time, so the difference is felt."
            avoid="times over three seconds."
            states="the race plays once when seen; both buttons turn light on dark"
          >
            <OpenSourceCard />
          </Piece>
          <Piece
            name="Seat map"
            code="<SeatMap />"
            file="WorkCard.tsx"
            use="A small working demo in a window frame. Loaded only when it is about to be seen."
            states="hover or tap to look closer, hold a seat, keyboard"
          >
            <SeatMap />
          </Piece>
          <Piece
            name="Window frame"
            code="<Frame label />"
            file="WorkCard.tsx"
            use="Holds a product screen or a demo, with a short mono label."
            avoid="text or cards."
          >
            <Frame label="Venue builder · canvas">
              <img
                src="/img/tixters/04-venue-builder-wide.jpg"
                alt="The Tixters venue builder."
                width={1440}
                height={663}
                loading="lazy"
              />
            </Frame>
          </Piece>
          <Piece
            name="Scroll story"
            code="<CaseStory steps />"
            file="CaseStory.tsx"
            use="A project told in steps. The picture stays put while the words scroll past, and a line draws itself down the side."
            avoid="home, or more than one story on a page."
            states="pinned from 1100px wide; below that, for reduced motion and without JavaScript, each step shows its own picture"
          >
            <p>
              <a className="btn" href="/work/tixters/#what-i-did">
                See it on the Tixters page
              </a>
            </p>
          </Piece>
          <Piece
            name="Lock card"
            code="<LockCard />"
            file="CaseStory.tsx"
            use="What is fixed and what is free, as a short list. It belongs to the scroll story on the Tixters page, which pins its pictures from 1100px."
          >
            <LockCard />
          </Piece>
          <Piece
            name="Missing seat"
            code="<MissingSeat />"
            file="NotFound.tsx"
            use="The one joke: a seat map with a seat gone, on the page that is not found."
            states="the outline beats three times"
          >
            <MissingSeat />
          </Piece>
          <p className="th-kind">
            Page sections <a href="#components">All components</a>
          </p>
          <Piece
            name="Section"
            code="<Section title />"
            file="Case.tsx"
            use="The basic block of the CV and case studies: heading on the left, reading text on the right."
            wide
          >
            <Section level={4} title="The problem">
              <p>Text is held to 68 characters a line, so it stays easy to read at any width.</p>
            </Section>
          </Piece>
          <Piece
            name="Skills strip"
            code="<Marquee />"
            file="HomeParts.tsx"
            use="Tools passing slowly. Daily ones are bold words, the rest are pills with a logo."
            states="pauses on hover and with its button; a still, wrapped list for reduced motion"
            wide
          >
            <Marquee />
          </Piece>
          <Piece
            name="Experience list"
            code="<Jobs />"
            file="HomeParts.tsx"
            use="Work history in short: when on the left, role and place on the right."
            wide
          >
            <Jobs />
          </Piece>
          <Piece
            name="CV job"
            code="<CvJob />"
            file="CvParts.tsx"
            use="One job in full. The strongest lines are open, the rest are one click away."
            states="more, less"
            wide
          >
            <CvJob job={cvJobs[1]} />
          </Piece>
          <Piece
            name="CV skills"
            code="<CvSkills />"
            file="CvParts.tsx"
            use="Skills by how often they are used. Daily ones are black."
            avoid="bars or percentages."
            wide
          >
            <CvSkills />
          </Piece>
          <Piece
            name="CV sheet"
            code="<CvSheet />"
            file="CvParts.tsx"
            use="The first page of the PDF, rising from the bottom of the panel, as a link to it."
            states="rises 6px on hover"
          >
            <div className="th-narrow">
              <CvSheet />
            </div>
          </Piece>
          <Piece
            name="Steps"
            code="<Moves items />"
            file="Case.tsx"
            use="What was done, as three or four numbered cards. The number is the serif accent."
            wide
          >
            <Moves
              level={4}
              title="What I did"
              items={[
                ['Measured first.', 'I grouped the SQL log by the shape of each statement.'],
                ['Fixed each report for its own case.', 'Related records are loaded up front.'],
                ['Compared the output.', 'I compared report data before and after.'],
              ]}
            />
          </Piece>
          <Piece
            name="Statement"
            code="<Call says />"
            file="Case.tsx"
            use="The one decision a project turned on, set large on black. Once per page."
            wide
          >
            <Call level={4} says="One hard rule: the output must not change by a single value.">
              <p>Comparing the data caught 2 regressions that reading the code had missed.</p>
            </Call>
          </Piece>
          <Piece
            name="Side by side"
            code="<Pair items />"
            file="Case.tsx"
            use="Two short sections of equal weight, with no boxes around them."
            wide
          >
            <Pair
              level={4}
              items={[
                ['One side', 'Two or three sentences, no more.'],
                ['Other side', 'About the same length, so neither looks forgotten.'],
              ]}
            />
          </Piece>
          <Piece
            name="Quotes"
            code="<Quotes quotes />"
            file="Quotes.tsx"
            use="Exact, approved words with who said them."
            avoid="edited praise, or words without saying who they came from."
            wide
          >
            <Quotes quotes={tixtersQuotes} />
          </Piece>
          <Piece
            name="Large quotes"
            code="<HomeQuotes />"
            file="HomeParts.tsx"
            use="The same words on home: large, on the page, no boxes."
            wide
          >
            <HomeQuotes />
          </Piece>
          <Piece
            name="How I work"
            code="<HowIWork />"
            file="HomeParts.tsx"
            use="A white band with a heading on the left and three short rules on the right."
            wide
          >
            <HowIWork level={4} />
          </Piece>
          <Piece
            name="More work"
            code="<NextWork cases />"
            file="Case.tsx"
            use="The way on at the end of a case study: title, result, arrow."
            states="hover outlines the card in orange"
            wide
          >
            <div className="cs-next">
              <NextWork cases={flagships.slice(1)} />
            </div>
          </Piece>
          <Piece
            name="Way out"
            code="<LostLinks />"
            file="NotFound.tsx"
            use="The three projects as cards, on the 404 page, so a dead end still leads somewhere."
            states="hover darkens the outline"
            wide
          >
            <div className="nf">
              <LostLinks />
            </div>
          </Piece>
          <Piece
            name="Closing band"
            code="<ContactBand />"
            file="Case.tsx"
            use="Ends every main page, edge to edge, with one question and the contact links."
            wide
          >
            <ContactBand level={4} id="th-contact">
              Hiring a senior full-stack developer?
            </ContactBand>
          </Piece>
          <p className="th-kind">
            Playground <a href="#components">All components</a>
          </p>
          <Piece
            name="Contents pills"
            code=".pg-toc"
            file="playground.css"
            use="Jumps to each demo, under the page title."
            avoid="filters or choices. Use the pill switch."
            states="hover"
          >
            <nav className="pg-toc" aria-label="Sample contents">
              <a href="#c-contents-pills">Re-render cost</a>
              <a href="#c-contents-pills">Node editor</a>
              <a href="#c-contents-pills">Seat map</a>
            </nav>
          </Piece>
          <Piece
            name="Demo"
            code="<Demo />"
            file="playground/src/Page.tsx"
            use="A numbered demo: what it shows, the label that says whose code it is, and the frame it loads into. Inside the frame, each demo has its own drawing in theme colours."
            states="loading, as here; ready; a note on small screens when a demo needs room"
            wide
          >
            <Demo
              id="th-demo"
              index="01"
              title="Re-render cost, before and after"
              demo="rerenders"
              level={4}
              narrowNote="Best on a larger screen. This note appears at 720px and below."
            >
              <p>Two or three sentences on what to try and what to look for.</p>
            </Demo>
          </Piece>
        </Part>

        <Part
          id="access"
          title="Access"
          intro="Everyone gets the whole site: by keyboard, by screen reader, on a small screen, without motion or without JavaScript."
        >
          <ul className="th-list">
            <li>
              <strong>Contrast:</strong> 4.5 to 1 for text. Every colour pair in the list above is checked on each
              change.
            </li>
            <li>
              <strong>Focus:</strong> a 2px orange ring around the thing it marks. In the node editor demo, a chosen
              wire turns orange instead.
            </li>
            <li>
              <strong>Keyboard:</strong> everything can be done with Tab, in reading order. A picture that repeats the
              button beside it is skipped.
            </li>
            <li>
              <strong>Touch:</strong> controls are at least 44px tall. Links inside a sentence get a taller touch area.
            </li>
            <li>
              <strong>Names:</strong> icons, pictures and charts say in words what they show. Decoration is hidden from
              screen readers.
            </li>
            <li>
              <strong>Less motion:</strong> pictures show their final state and nothing slides, drifts or beats.
            </li>
            <li>
              <strong>No JavaScript:</strong> switches, folds and the phone menu still work.
            </li>
          </ul>
        </Part>

        <Part
          id="writing"
          title="Writing"
          intro="The words follow rules as well. They do as much for the look as the colours."
        >
          <ul className="th-list">
            <li>
              <strong>Plain and short.</strong> Say what it does for a person first, then how it works.
            </li>
            <li>
              <strong>True and checkable.</strong> A number appears only with what it measures and how it was measured.
            </li>
            <li>
              <strong>Credit is exact.</strong> "Built", "led" and "reviewed" are different words, used as such.
            </li>
            <li>
              <strong>Buttons say what happens:</strong> "Email me", "Download CV", "Read the case study".
            </li>
            <li>
              <strong>Sentence case</strong> for headings. Capitals only in tiny mono labels.
            </li>
            <li>
              <strong>Demo screens say "Demo data".</strong> Client work is described without naming the client.
            </li>
          </ul>
        </Part>

        <Part
          id="changing"
          title="Changing it"
          intro="The system stays whole because there is one place to change each thing."
        >
          <ol className="th-list">
            <li>
              <strong>Change a value:</strong> edit <code>src/theme/tokens.css</code>. The site and this page follow.
              For the CV file, run <code>node scripts/cv.mjs</code> after a colour or font change.
            </li>
            <li>
              <strong>Add a value:</strong> only if nothing here fits. Give it a role name and a note saying what it is
              for.
            </li>
            <li>
              <strong>Add a component:</strong> one file in <code>src/theme/components/</code>, phone and tablet rules
              beside it. List it in <code>src/styles/site.css</code>, then show it on this page.
            </li>
            <li>
              <strong>Run</strong> <code>npm run lint</code>. It fails on loose colours, sizes, shadows and screen
              sizes, on unused values, and on text that is too faint.
            </li>
          </ol>
        </Part>
      </div>
    </main>
  )
}
