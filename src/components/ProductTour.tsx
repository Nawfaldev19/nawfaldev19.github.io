// The Tixters screens on the home page. To swap in new captures, replace the files in
// public/img/tixters and keep the names, or change `src` here; a `video` can stand in for any picture.
type Screen = { id: string; label: string; text: string; alt: string; src: string; h: number; video?: string }

const SCREENS: Screen[] = [
  {
    id: 'events',
    label: 'See every event',
    text: 'The organiser dashboard, which I redesigned.',
    alt: 'The organiser dashboard, showing a list of demo events with filters.',
    src: '/img/tixters/01-organiser-dashboard.jpg',
    h: 900,
  },
  {
    id: 'create',
    label: 'Create an event',
    text: 'Ticket tiers and seating are set up in one wizard.',
    alt: "The event wizard's seating step, with the layout locked because tickets are already sold.",
    src: '/img/tixters/02-event-wizard-layout.jpg',
    h: 794,
  },
  {
    id: 'venue',
    label: 'Draw the venue',
    text: 'My canvas seat-map engine, stress-tested at 5,760 seats.',
    alt: 'The venue builder, showing a seated venue layout being edited.',
    src: '/img/tixters/04-venue-builder-konva.jpg',
    h: 663,
  },
  {
    id: 'door',
    label: 'Run the door',
    text: 'Staff scan tickets beside the guest list.',
    alt: 'The door check-in screen, with a QR scanner beside the guest list.',
    src: '/img/tixters/03-door-check-in.jpg',
    h: 900,
  },
]

/** Pick a job, see its screen. Plain radio buttons, so it works with the keyboard and without JavaScript. */
export function ProductTour() {
  return (
    <div className="tour">
      <fieldset className="tour-tabs">
        <legend className="vh">Tixters screens</legend>
        {SCREENS.map((s, i) => (
          <label key={s.id} className="tour-tab">
            <input type="radio" name="tour" value={s.id} defaultChecked={i === 0} />
            <span className="tour-label">{s.label}</span>
            <span className="tour-text">{s.text}</span>
          </label>
        ))}
      </fieldset>
      <div className="tour-stage" style={{ viewTransitionName: 'vt-fig-tixters' }}>
        {SCREENS.map((s) =>
          s.video ? (
            <video key={s.id} src={s.video} poster={s.src} muted loop playsInline autoPlay aria-label={s.alt} />
          ) : (
            <img key={s.id} src={s.src} alt={s.alt} width={1440} height={s.h} loading="lazy" decoding="async" />
          ),
        )}
        <p className="tour-note">Demo data</p>
      </div>
    </div>
  )
}
