import type { ReactNode } from 'react'

// The Tixters screens on the home page. To swap in new captures, replace the files in
// public/img/tixters and keep the names, or change `src` here; a `video` can stand in for any picture.
type Screen = { id: string; label: string; text: string; alt: string; src: string; h: number; video?: string }

const SCREENS: Screen[] = [
  {
    id: 'events',
    label: 'Events',
    text: 'The organiser dashboard, which I redesigned.',
    alt: 'The organiser dashboard, showing a list of demo events with filters.',
    src: '/img/tixters/01-organiser-dashboard.jpg',
    h: 900,
  },
  {
    id: 'create',
    label: 'Create',
    text: 'Seating is set in the event wizard, and locks once tickets are sold.',
    alt: "The event wizard's seating step, with the layout locked because tickets are already sold.",
    src: '/img/tixters/02-event-wizard-layout.jpg',
    h: 629,
  },
  {
    id: 'venue',
    label: 'Venue',
    text: 'My canvas seat-map engine on a small venue. Stress-tested at 5,760 seats.',
    alt: 'The venue builder, showing a preview of a seated venue in three zones.',
    src: '/img/tixters/04-venue-builder-wide.jpg',
    h: 663,
  },
  {
    id: 'door',
    label: 'Door',
    text: 'Staff scan tickets beside the guest list.',
    alt: 'The door check-in screen, with a QR scanner beside the guest list.',
    src: '/img/tixters/03-door-check-in.jpg',
    h: 900,
  },
]

/** Five wave bands, the shape of Tixters' own background. src/client/waves.ts moves them. */
const WAVES = [
  'M0 200 C 240 120 480 290 720 210 C 960 130 1200 292 1440 208 C 1680 126 1920 294 2160 212 C 2400 132 2640 290 2880 204 L2880 420 L0 420Z',
  'M0 240 C 300 170 520 322 800 250 C 1080 180 1240 322 1520 252 C 1800 184 1980 324 2260 248 C 2540 174 2700 312 2880 242 L2880 420 L0 420Z',
  'M0 276 C 360 216 600 336 960 276 C 1320 216 1440 332 1800 274 C 2160 216 2400 326 2880 272 L2880 420 L0 420Z',
  'M0 312 C 300 268 640 356 980 306 C 1320 256 1560 350 1900 306 C 2240 262 2520 344 2880 304 L2880 420 L0 420Z',
  'M0 348 C 420 318 700 372 1080 342 C 1460 312 1700 372 2080 344 C 2460 316 2660 366 2880 342 L2880 420 L0 420Z',
]

export function Waves({ once = false }: { once?: boolean }) {
  return (
    <div className="waves" data-waves={once ? 'once' : ''} aria-hidden="true">
      {WAVES.map((d) => (
        <svg key={d} viewBox="0 0 2880 420" preserveAspectRatio="none">
          <path d={d} />
        </svg>
      ))}
    </div>
  )
}

export function TourWaves() {
  return (
    <>
      <Waves />
      <button className="wave-pause" type="button" aria-label="Pause background" hidden>
        <span aria-hidden="true"></span>
      </button>
    </>
  )
}

/** Pick a screen and it comes up in the window. Plain radio buttons: keyboard works, no JavaScript needed. */
export function ProductTour({ children }: { children?: ReactNode }) {
  return (
    <div className="tour">
      <div className="tour-win" style={{ viewTransitionName: 'vt-fig-tixters' }}>
        <div className="tour-deck">
          {SCREENS.map((s) =>
            s.video ? (
              <video key={s.id} src={s.video} poster={s.src} muted loop playsInline autoPlay aria-label={s.alt} />
            ) : (
              <img key={s.id} src={s.src} alt={s.alt} width={1440} height={s.h} loading="lazy" decoding="async" />
            ),
          )}
        </div>
      </div>
      <div className="tour-bar">
        <div className="tour-caps">
          {SCREENS.map((s) => (
            <p key={s.id} id={`tour-${s.id}`}>
              {s.text} <span>Demo data.</span>
            </p>
          ))}
        </div>
        <fieldset className="tour-tabs">
          <legend className="vh">Tixters screens</legend>
          <span className="tour-thumb" aria-hidden="true"></span>
          {SCREENS.map((s, i) => (
            <label key={s.id} className="tour-tab">
              <input type="radio" name="tour" value={s.id} defaultChecked={i === 0} aria-describedby={`tour-${s.id}`} />
              {s.label}
            </label>
          ))}
        </fieldset>
        {children}
      </div>
    </div>
  )
}
