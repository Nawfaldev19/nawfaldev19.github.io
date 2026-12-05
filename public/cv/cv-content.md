# Nawfal Imran

**Senior Full Stack Developer · 4+ years · Available for remote work**

[nawfal.imran.dev0@gmail.com](mailto:nawfal.imran.dev0@gmail.com) · [nawfaldev19.github.io](https://nawfaldev19.github.io) · [LinkedIn](https://www.linkedin.com/in/nawfal-imran-886b13218/) · [GitHub](https://github.com/Nawfaldev19)

## Summary

Full-stack developer who takes products from idea to production: design, build and ship. 4+ years shipping production software, working daily in React, TypeScript, Ruby on Rails, GraphQL and PostgreSQL. At DeltaLabs since 2023 on healthcare, clinic and field-sales platforms: I made a finance report about 11× faster, took large-diagram editing from under 10 to 40–56 fps (measured with React Scan), and built digital consent and clinical charting for a clinic platform in production. Lead Developer of Tixters, a live ticketing platform built as a side project with a small team, where I made the product calls and built most of the staff-facing apps. I design and run a gated multi-agent AI workflow (six roles per ticket, three human approval gates, 50+ tickets) and review changes against a spec and tests before they merge.

## Experience

### Senior Full Stack Developer · DeltaLabs

May 2023 – Present · Full-time · An engineering studio that builds and maintains software products for clients

#### A multi-tenant healthcare data platform

2023 – present · in production · 1M+ patient lives, 30–45 physician organisations, viewer embedded in Epic (platform figures)

- Was the platform's lead earlier, and reviewer and lead over its diagram-editor area from Oct 2025 to May 2026. I still review frontend and backend pull requests. Directed and reviewed work by a developer I supervised, including the editor's undo and redo. 500+ merged PRs I contributed to, 350+ of them my own, across four codebases.
- Planned and shipped the React Flow 11→12 upgrade of the diagram editor, the shared component library and the EHR-embedded viewer: about 200 files, released in all three codebases on the same day.
- Took large-diagram editing from under 10 to 40–56 fps, measured with React Scan on the production editor: I memoised nodes, narrowed selectors and isolated the alignment guides, and worked on the editor's per-node state, debounced drag and lazy loading.
- Built and extended 10+ custom React Flow node types, and built editable connectors that became the default type, step and floating connectors, freehand drawing and layers, and alignment guides that only scan nodes in the viewport. Extended the editor's Zustand state and split the largest editor components into containers, hooks and small views in behaviour-preserving refactors, and did an accessibility and keyboard pass.
- Designed and built link-based access to shared clinical diagrams, checked in each GraphQL resolver that serves diagram content; closed a cross-organisation leak in global search; built member groups that keep themselves current through background jobs and bulk inserts.
- Co-led the MUI v4→v5 migration, delivered about half of v6 and key areas of v7, plus React 18.3 and the router groundwork for React 19, with no feature freeze. Analysed the bundle and moved PR-preview builds onto Vite.
- On the Rails API: GraphQL types, resolvers and backward-compatible mutations, a generic settings API with a shared settings hook, trigram search, query fixes (a query-per-node pattern removed, a DISTINCT-over-JSON crash fixed) and RSpec request specs. On the client: Apollo Client cache policies and direct cache reads and writes.

#### A practice-management platform for aesthetic and wellness clinics

Jun 2026 – present · in production · full-stack developer

- Built digital consent end to end: the consent-form builder, signing in the clinic or by a link with no login, consent gates, and signed PDFs rendered from a frozen copy so they never change. Built per-patient consent scheduling: each form repeats on its own cadence (every visit, once, every 6 or 12 months, or lifetime), worked out at runtime per patient.
- Built clinical charting with an LLM step, in production, that splits a dictated note into SOAP sections and writes provider and client summaries, with retries, an input cap and sanitised output. Extended the charting questionnaire builder.
- Moved a clinic's clinical records off a previous system that had no export: resumable extraction tools, a second independent count that caught a data-loss bug, a same-day schema change and production backfill scripts. The team ran the final import.
- Ran mobile discovery at the company's request: compared 9 mobile stacks, narrowed 122 design variations to 44, built a 56-component design system and a clickable prototype of every admin screen, checked by a 29-rule release gate with 0 broken interactions in 4,834 automated taps. Not adopted yet.
- Wrote a substantial share of the backend test suite (Minitest), often test-first. Reviewed and merged a teammate's free-trial feature set.

#### A field-sales and installation platform

Mar – May 2026 · shipped · AI-assisted (Cursor)

- Made a finance report about 11× faster and cut its database queries from 12,000+ to about 9 (Rails, PostgreSQL). Grouped the SQL log into repeating query shapes first, then optimised all seven slow reports in under two weeks of work.
- Checked the changes with before/after comparisons of the reports' JSON output, which caught two regressions that reading the code had missed, before they were committed.

#### AI delivery workflow

2026 · designed and run by me

- Designed a multi-agent Claude Code workflow that I run on my tickets: six roles per ticket (orchestrator, scope-gatherer, cold plan reviewer, implementer, cold code reviewer, tester) and three human approval gates (scope, go, ready). It has handled 50+ tickets, and it never pushes: I push by hand.
- Moved must-never rules from prompts into hooks and scripts (blocked pushes, secret and schema edits, unsafe database commands) and ran tickets in parallel, isolated workspaces with their own clones, ports and databases.
- The workflow grew out of an AI test-case generation agent I prototyped on the healthcare platform; the team built its test-automation tooling on its approach.

### Lead Developer · Tixters

Jun 2025 – Present · A live ticketing platform built as a side project with a small team (2–4 developers) · [tixters.com](https://tixters.com)

- Made the product calls: a live-event lock list, a seat-map builder for layout and zones only, all-in or itemised fee display, holding seats for the organiser vs booking them for a customer, edit after publish, and Vite + React over the Next.js template. Shaped the product with the owner as their direct contact.
- Designed and specified the June 2026 rebuild: ticket tiers, the fee display, a product spec, a seating-layout spec and a QA plan, written with AI, plus a playground prototype the wizard's rules came from. Built the rebuild's organiser side.
- Built about 86% of the organiser app (by git blame) and most of the admin and door check-in apps, in React with Apollo Client, plus backend features for my own work in the Rails GraphQL API.
- Built the venue seat-map builder through three generations, ending in a Konva canvas engine that became the shared package behind the admin builder, organiser seating and the buyer seat picker. Stress-tested it with a 5,760-seat venue.
- Turned the server's existing full freeze of published events into a field-level allowlist, so only venue, time and seating lock and everything else stays editable.
- Authored 104 of the project's 206 merged pull requests and created 31 of its 103 test files. Wrote the AI-agent guideline files for the organiser, admin and door apps.

### Earlier

- **Game Developer (Unity), vectographic** · Apr 2019 – May 2020: about a year part-time, plus a 3-month job.
- **Freelance client projects** · 2021 – 2023: part-time, private client work (game development and web).

## Projects

- **Hisaab**: a personal finance app, offline-first and installable, with budgets, loans and a bank-statement importer that runs in the browser. Built AI-first from my own design. React, Vite, Supabase.
- **Open-source demos**: ten small public projects with tests, including Live Canvas, a multi-user diagram editor with a live demo (React Flow, Rails, GraphQL). [github.com/Nawfaldev19](https://github.com/Nawfaldev19)

## Skills

- **Daily:** React, TypeScript, React Flow, Ruby on Rails, GraphQL, PostgreSQL, MySQL, data migrations, Git, Claude Code (subagents, skills, hooks, MCP servers)
- **Comfortable:** Next.js, REST APIs, Konva, MUI (including large migrations), React Router, accessibility, frontend performance, Tiptap, SEO, background jobs (Sidekiq, Solid Queue), Action Cable, auth (sessions, JWT, device sessions, 2FA, role-based access, Devise), query optimisation and indexing, transactions and row locking, caching, MongoDB, Supabase, Firebase, Stripe, Docker, Vercel, Netlify, DigitalOcean, Cloudflare, Heroku, Cursor, GitHub
- **Testing:** React Testing Library, Vitest, RSpec, Minitest, Playwright
- **Ways of working:** Scrum, code review, written async communication, remote teams

## Education

**BS Computer Science**, University of Central Punjab · 2017 – 2021 · CGPA 3.57 / 4.0 · Merit scholarship in every semester
