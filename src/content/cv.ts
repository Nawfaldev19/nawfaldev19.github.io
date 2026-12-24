// The CV. One source for the /cv/ page and the PDF (scripts/cv.mjs prints it).
// Lines start with a short lead so both can be skimmed.
export type Line = [lead: string, text: string]
export type Block = {
  /** Matching case study, linked from the web page. */
  study?: string

  name: string
  meta: string
  lines: Line[]
  /** Lines shown before the fold on the web page, and on phones. */ open: number
  openPhone: number
}
export type Job = {
  role: string
  company: string
  when: string
  meta: string
  link?: [label: string, href: string]
  blocks: Block[]
}

export const cvStats: [value: string, label: string][] = [
  ['About 11×', 'faster finance report: 12,000+ database queries down to about 9'],
  ['40–56 fps', 'when editing large diagrams, up from under 10'],
  ['500+', 'merged PRs I contributed to on one platform, 350+ of them my own'],
  ['50+', 'tickets through an AI workflow I designed, with three human approvals each'],
]

export const cvSummary = {
  lead: 'Full-stack developer who takes products from idea to production: design, build and ship.',
  text: '4+ years shipping production software in React, TypeScript, Ruby on Rails, GraphQL and PostgreSQL. At DeltaLabs since 2023; also lead on Tixters, a live ticketing platform built as a side project with a small team. I use AI agents daily and review changes against a spec and tests before they merge.',
}

export const cvJobs: Job[] = [
  {
    role: 'Senior Full Stack Developer',
    company: 'DeltaLabs',
    when: 'May 2023 – Present',
    meta: 'Full-time · An engineering studio that builds and maintains software products for clients',
    blocks: [
      {
        name: 'Healthcare data platform',
        study: '/work/editors/',
        meta: '2023 – present · in production · 1M+ patient lives, 30–45 physician organisations, viewer embedded in Epic (platform figures)',
        open: 3,
        openPhone: 2,
        lines: [
          [
            'Diagram speed.',
            'Took large-diagram editing from under 10 to 40–56 fps, measured with React Scan on the production editor: memoised nodes, narrowed selectors, isolated the alignment guides, and worked on per-node state, debounced drag and lazy loading.',
          ],
          [
            'React Flow 11→12.',
            'Planned and shipped the upgrade across the editor, the shared component library and the EHR-embedded viewer: about 200 files, all three codebases released on the same day.',
          ],
          [
            'Lead and reviewer.',
            "The platform's lead earlier, then reviewer and lead over its diagram editor (Oct 2025 – May 2026). I still review frontend and backend pull requests. Directed and reviewed work by a developer I supervised, including the editor's undo and redo. 500+ merged PRs I contributed to, 350+ of them my own, across four codebases.",
          ],
          [
            'Sharing by link.',
            'Designed, built and shipped link-based access to clinical diagrams across four codebases in five days, checked in each GraphQL resolver that serves diagram content. Also closed a cross-organisation leak in global search.',
          ],
          [
            'Editor features.',
            'Built and extended 10+ custom React Flow node types; built editable connectors that became the default, freehand drawing, layers, and alignment guides that only scan nodes in view. Split the largest editor components into containers, hooks and small views, and did an accessibility and keyboard pass.',
          ],
          [
            'Migrations, no feature freeze.',
            'Co-led MUI v4→v5, delivered about half of v6 and key areas of v7, plus React 18.3 and the router groundwork for React 19. Analysed the bundle and moved PR-preview builds onto Vite.',
          ],
          [
            'Rails API and data layer.',
            'Backward-compatible GraphQL mutations, a generic settings API, trigram search, self-updating member groups through background jobs, query fixes, RSpec request specs and Apollo Client cache policies.',
          ],
        ],
      },
      {
        name: 'Field-sales and installation platform',
        study: '/work/report-performance/',
        meta: 'Mar – May 2026 · shipped · AI-assisted (Cursor)',
        open: 2,
        openPhone: 1,
        lines: [
          [
            'Report speed.',
            'Made a finance report about 11× faster, cutting its database queries from 12,000+ to about 9, and a payment report from 5,000+ to about 14 (Rails, PostgreSQL). Grouped the SQL log into repeating query shapes first, then optimised all seven slow reports in under two weeks of work.',
          ],
          [
            'Output checked.',
            "Compared the reports' JSON output before and after, which caught two regressions that reading the code had missed, before they were committed.",
          ],
        ],
      },
      {
        name: 'Practice-management platform for clinics',
        meta: 'Jun 2026 – present · in production · full-stack developer',
        open: 2,
        openPhone: 1,
        lines: [
          [
            'Digital consent, end to end.',
            'The form builder, signing in the clinic or by a link with no login, consent gates, and signed PDFs rendered from a frozen copy so they never change. Each form repeats on its own schedule per patient: every visit, once, every 6 or 12 months, or lifetime.',
          ],
          [
            'AI in production.',
            'Clinical charting with an LLM step that splits a dictated note into SOAP sections and writes provider and client summaries, with retries, an input cap and sanitised output. Extended the charting questionnaire builder.',
          ],
          [
            'Data migration.',
            "Moved a clinic's records off a system that had no export: resumable extraction tools, a second independent count that caught a data-loss bug, a same-day schema change and production backfill scripts. The team ran the final import.",
          ],
          [
            'Mobile discovery.',
            'At the company’s request, compared 9 stacks and built a 56-component design system with a clickable prototype of every admin screen: 0 broken interactions in 4,834 automated taps. Not adopted yet.',
          ],
          ['Tests.', 'Wrote a substantial share of the backend suite (Minitest), often test-first.'],
        ],
      },
      {
        name: 'AI delivery workflow',
        meta: '2026 · designed and run by me',
        open: 2,
        openPhone: 1,
        lines: [
          [
            'Six roles, three human gates.',
            'A multi-agent Claude Code workflow for my tickets: orchestrator, scope-gatherer, plan reviewer, implementer, code reviewer and tester, with my approval at scope, go and ready. 50+ tickets so far. It never pushes: I push by hand.',
          ],
          [
            'Guardrails in code.',
            'Moved must-never rules from prompts into hooks and scripts (blocked pushes, secret and schema edits, unsafe database commands), and ran tickets in parallel, isolated workspaces. The workflow grew out of an AI test-case agent I prototyped; the team built its test-automation tooling on that approach.',
          ],
        ],
      },
    ],
  },
  {
    role: 'Lead Frontend & Product Engineer',
    company: 'Tixters',
    when: 'Jun 2025 – Present',
    meta: 'A live ticketing platform built as a side project with a small team (2–4 developers)',
    link: ['tixters.com', 'https://tixters.com'],
    blocks: [
      {
        name: '',
        meta: '',
        study: '/work/tixters/',
        open: 3,
        openPhone: 2,
        lines: [
          [
            'Product calls.',
            'Shaped the product with the owner as their direct contact: what locks on a live event, how fees are shown, holding seats vs booking them, editing after publish, and Vite + React over the Next.js template.',
          ],
          [
            'Seat-map engine.',
            'Built the venue builder through three generations, ending in a Konva canvas engine now shared by the admin builder, organiser seating and the buyer seat picker. Stress-tested with a 5,760-seat venue.',
          ],
          [
            'Staff-facing apps.',
            'Built about 86% of the organiser app (by git blame) and most of the admin and door check-in apps, in React with Apollo Client, plus backend features for my own work in the Rails GraphQL API.',
          ],
          [
            'The June 2026 rebuild.',
            "Designed and specified it: ticket tiers, the fee display, a product spec, a seating spec and a QA plan, written with AI, plus the prototype the wizard's rules came from. Built its organiser side.",
          ],
          [
            'Safe edits on live events.',
            "Turned the server's existing full freeze of published events into a field-level allowlist: only venue, time and seating lock, and everything else stays editable.",
          ],
          [
            'Delivery.',
            "Authored 104 of the project's 206 merged pull requests and created 31 of its 103 test files. Wrote the AI-agent guideline files for the organiser, admin and door apps.",
          ],
        ],
      },
    ],
  },
]

export const cvEarlier: { role: string; when: string; text: string }[] = [
  {
    role: 'Freelance client projects',
    when: '2021 – 2023',
    text: 'Part-time, private client work: game development and web.',
  },
  {
    role: 'Game Developer (Unity), vectographic',
    when: 'Apr 2019 – May 2020',
    text: 'About a year part-time, plus a 3-month job.',
  },
]

export const cvProjects: { name: string; text: string; link?: [string, string] }[] = [
  {
    name: 'Open-source demos',
    text: 'Ten small public projects with tests, including Live Canvas, a multi-user diagram editor with a live demo (React Flow, Rails, GraphQL).',
    link: ['github.com/Nawfaldev19', 'https://github.com/Nawfaldev19'],
  },
  {
    name: 'Hisaab',
    text: 'A personal finance app, offline-first and installable, with budgets, loans and a bank-statement importer that runs in the browser. Built AI-first from my own design. React, Vite, Supabase.',
  },
]

export const cvSkills: [group: string, items: string[]][] = [
  [
    'Daily',
    ['React', 'TypeScript', 'React Flow', 'Ruby on Rails', 'GraphQL', 'PostgreSQL', 'MySQL', 'Data migrations', 'Git'],
  ],
  [
    'Comfortable',
    [
      'Next.js',
      'REST APIs',
      'Konva',
      'MUI (large migrations)',
      'Accessibility',
      'Frontend performance',
      'Background jobs (Sidekiq, Solid Queue)',
      'Action Cable',
      'Auth (JWT, 2FA, role-based access, Devise)',
      'Query optimisation and indexing',
      'Transactions and row locking',
      'Docker',
    ],
  ],
  ['AI tooling', ['Claude Code (subagents, skills, hooks, MCP servers)', 'Cursor']],
  ['Testing', ['React Testing Library', 'Vitest', 'RSpec', 'Minitest', 'Playwright']],
  ['Also used', ['Supabase', 'Firebase', 'MongoDB', 'Stripe', 'Vercel', 'Netlify', 'Cloudflare', 'Heroku', 'Tiptap']],
  ['Ways of working', ['Scrum', 'Code review', 'Written async communication', 'Remote teams']],
]

export const cvEducation = {
  degree: 'BS Computer Science',
  school: 'University of Central Punjab',
  when: '2017 – 2021',
  text: 'CGPA 3.57 / 4.0 · Merit scholarship in every semester',
}
