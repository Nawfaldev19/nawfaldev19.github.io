import type { ReactNode } from 'react'

// The three flagship case studies: the home card, its collapsed details and the case-page header.
export type CaseCard = {
  slug: string
  path: string
  title: string
  /** Case-page h1 when the title is too long for one (about 8 words); defaults to title. */
  headline?: string
  /** The rest of the title, shown under the case-page h1. */
  subtitle?: string
  /** The card's "Context" line, split on " · " into its three parts. */
  context: string
  status: string
  role: string
  number: ReactNode
  tags: string[]
  problem: ReactNode
  did: ReactNode[]
  judgment: ReactNode
  differently: ReactNode
  /** Page description (the case's "In one line"). */
  oneLine: string
}

export const tixters: CaseCard = {
  slug: 'tixters',
  path: '/work/tixters/',
  title: 'Tixters: from idea to a live ticketing platform',
  context: 'Tixters, a live ticketing platform built as a side project with a small team',
  status: 'live',
  role: 'Shaped and specified the product, and built most of the staff-facing apps, as lead frontend and product engineer',
  number: (
    <>
      <strong>Live</strong> with real organisers, on a seat map stress-tested at 5,760 seats
    </>
  ),
  tags: ['Product design', 'React + Vite', 'Konva canvas', 'Rails GraphQL'],
  problem:
    "Organisers needed one place to create an event, sell tickets, run the door and get paid. Before the June 2026 rebuild, each event had one flat price and the seat map wasn't connected to event creation.",
  did: [
    'Made the product calls, then designed and specified the June 2026 rebuild.',
    "Built the canvas seat-map engine that became the platform's shared seat-map package.",
    "Built about 86% of the organiser app, including the rebuild's organiser side.",
  ],
  judgment:
    "On a live event, only venue, time and seating lock, and everything else stays editable. I turned the server's existing full freeze of published events into that field-level allowlist.",
  differently:
    "I'd make the 5,760-seat stress test a saved, repeatable benchmark from the start, so every release is measured against it.",
  oneLine:
    'Our small team took Tixters from idea to a live ticketing platform. I made the product calls, designed and specified the rebuild, and built most of the three staff-facing apps.',
}

export const reportPerformance: CaseCard = {
  slug: 'report-performance',
  path: '/work/report-performance/',
  title: 'A finance report about 11× faster',
  context: 'A field-sales and installation platform',
  status: 'shipped',
  role: 'Built and verified, AI-assisted',
  number: (
    <>
      Finance report: <strong>12,000+</strong> database queries per load down to <strong>about 9</strong>
    </>
  ),
  tags: ['Ruby on Rails', 'PostgreSQL', 'Query performance', 'AI-assisted (Cursor)'],
  problem:
    'The back-office reports on a long-running field-sales platform were slow. The finance report alone fired more than 12,000 database queries every time it loaded.',
  did: [
    "Grouped the report's SQL log into eight repeating query shapes before changing any code.",
    'Optimised all 7 slow reports in under two weeks of work, with the finance report about 11× faster.',
    'Checked the output with a before/after JSON comparison, which caught 2 regressions before they were committed.',
  ],
  judgment:
    'I treated "the output must not change" as the one hard rule, and checked it against real data, not just by reading the code. The AI agent\'s code looked right; the comparison is what found the two regressions.',
  differently:
    'Make the data comparison the gate from the very first commit, and turn the captures into automated tests.',
  oneLine:
    'I made a finance report about 11× faster and cut its database queries from 12,000+ to about 9, on a field-sales and installation platform, with a before/after data comparison that caught 2 regressions.',
}

export const editors: CaseCard = {
  slug: 'editors',
  path: '/work/editors/',
  title: 'A production diagram editor: large diagrams from under 10 to 40–56 fps',
  headline: 'Large diagrams from under 10 to 40–56 fps',
  subtitle: 'A production diagram editor',
  context: 'A multi-tenant healthcare data platform',
  status: 'in production',
  role: 'Sped up large-diagram editing, and planned and shipped the React Flow 11→12 upgrade',
  number: (
    <>
      <strong>Under 10 → 40–56 fps</strong> when editing large diagrams, measured with React Scan
    </>
  ),
  tags: ['React Flow', 'React performance', 'TypeScript'],
  problem:
    'Clinical teams build care pathways as diagrams in this editor. Large diagrams ran below 10 fps, and a breaking major version of the diagram library touched the app, a shared library and a viewer inside the hospital EHR at once.',
  did: [
    'Took large-diagram editing from under 10 to 40–56 fps, measured with React Scan.',
    'Planned and shipped the React Flow 11→12 upgrade: about 200 files, released in all three codebases together.',
    "Built and extended 10+ of the editor's 17 custom React Flow node types, plus connectors, alignment guides and drawing tools.",
  ],
  judgment:
    "The three codebases share the library's types, so I cut them over together in one release instead of letting them drift apart over weeks.",
  differently: 'Save the React Scan recordings from before and after as a repeatable check.',
  oneLine:
    'I took large-diagram editing in a production editor from under 10 to 40–56 fps, measured with React Scan, and shipped its major library upgrade across three codebases in one release.',
}

export const flagships = [tixters, reportPerformance, editors]
