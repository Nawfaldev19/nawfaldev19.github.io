import { reportPerformance } from '../content/cases'
import { CaseLayout, Chart, Engineers, Highlights, RoleList, Section } from '../components/Case'

export function ReportPerformance() {
  return (
    <CaseLayout
      c={reportPerformance}
      hero={
            <Chart
              label="Database queries per report load, before and after. Finance report: 12,000+ before, about 9 after. Payment report: 5,000+ before, about 14 after. Sales report: 469 before, 2 after."
              height={232}
              caption="Database queries per report load (log scale: each gridline is 10× the last). The finance and payment before counts are measured lower bounds; their after counts are worked out from the code."
            >
              <line className="grid" x1="0" x2="0" y1="18" y2="204" />
              <text className="tick" x="0" y="224" textAnchor="start">
                1
              </text>
              <line className="grid" x1="17.4%" x2="17.4%" y1="18" y2="204" />
              <text className="tick" x="17.4%" y="224" textAnchor="middle">
                10
              </text>
              <line className="grid" x1="34.9%" x2="34.9%" y1="18" y2="204" />
              <text className="tick" x="34.9%" y="224" textAnchor="middle">
                100
              </text>
              <line className="grid" x1="52.3%" x2="52.3%" y1="18" y2="204" />
              <text className="tick" x="52.3%" y="224" textAnchor="middle">
                1,000
              </text>
              <line className="grid" x1="69.8%" x2="69.8%" y1="18" y2="204" />
              <text className="tick" x="69.8%" y="224" textAnchor="middle">
                10,000
              </text>
              <text className="lab" x="0" y="14">
                Finance report
              </text>
              <rect className="bar-b" x="0" y="22" width="71.1%" height="14" rx="2" />
              <text x="71.1%" dx="8" y="33">
                12,000+
              </text>
              <rect className="bar-a" x="0" y="40" width="16.6%" height="14" rx="2" />
              <text x="16.6%" dx="8" y="51">
                about 9
              </text>
              <text className="lab" x="0" y="86">
                Payment report
              </text>
              <rect className="bar-b" x="0" y="94" width="64.5%" height="14" rx="2" />
              <text x="64.5%" dx="8" y="105">
                5,000+
              </text>
              <rect className="bar-a" x="0" y="112" width="20.0%" height="14" rx="2" />
              <text x="20.0%" dx="8" y="123">
                about 14
              </text>
              <text className="lab" x="0" y="158">
                Sales report
              </text>
              <rect className="bar-b" x="0" y="166" width="46.6%" height="14" rx="2" />
              <text x="46.6%" dx="8" y="177">
                469
              </text>
              <rect className="bar-a" x="0" y="184" width="5.3%" height="14" rx="2" />
              <text x="5.3%" dx="8" y="195">
                2
              </text>
            </Chart>
      }
    >
      <Section title="In one line">
        <p className="lede">
          I made a finance report about 11× faster and cut its database queries from 12,000+ to about 9, on a field-sales
          and installation platform, with a before/after data comparison that caught 2 regressions.
        </p>
      </Section>

      <Section title="My role">
        <RoleList
          rows={[
            ['Title', 'Senior Full Stack Developer at DeltaLabs, on a client project.'],
            ['Team', 'two developers, the senior developer and me.'],
            ['Dates', 'March to May 2026.'],
            [
              'Mine',
              'the 7 report optimisations, the indexes behind them, the SQL-log analysis and the before/after comparison. All my committed work was back end.',
            ],
            [
              'Shared',
              "the earlier report-optimisation pattern is the senior developer's; I studied it and extended it. Most of the code was written by an AI agent (Cursor) under my direction. I set the rules and captured the data; I plan each change, review every diff, test it, and own the bugs.",
            ],
            ['Not mine', "the platform's offline desktop app, its installer web app and the code written before March 2026."],
          ]}
        />
      </Section>

      <Section title="The problem">
        <p>
          The platform runs a field-sales and installation business: leads, quotes, installations, payments and
          back-office reports.
        </p>
        <p>
          Its finance and sales reports were slow. The finance report fired more than 12,000 queries per load, because it
          looked up related records one row at a time. The payment report fired more than 5,000.
        </p>
      </Section>

      <Section title="What I did">
        <ul>
          <li>
            <strong>Measured first.</strong> I captured real "before" data and grouped the SQL log by the shape of each
            statement. Eight shapes repeated once per row. Those were the slow parts.
          </li>
          <li>
            <strong>Learned the house pattern, then extended it.</strong> The senior developer had optimised one report
            earlier. I rebuilt that history from git, then applied it to 7 reports and added two techniques it lacked.
          </li>
          <li>
            <strong>Fixed each report for its own case.</strong> The finance report now loads related records up front.
            The payment report computes its per-record fields in SQL.
          </li>
          <li>
            <strong>Added indexes carefully.</strong> 10 indexes in 3 reversible migrations, each checked against the
            existing schema first.
          </li>
          <li>
            <strong>Checked nothing changed.</strong> Before and after each change, I saved the report's JSON output and
            compared the two in depth.
          </li>
        </ul>
        <p>All 7 reports shipped, in under two weeks of work between March and May 2026.</p>
      </Section>

      <Section title="The judgment call">
        <p>The rule was simple: the report output must not change by a single value.</p>
        <p>
          Once, I committed a change after only reading the code. I then asked the agent whether the data had been
          checked. It admitted it had only reasoned about the code. I captured fresh data and compared it. Everything
          matched, but from then on the data comparison came before every commit.
        </p>
        <p>
          That comparison caught 2 regressions that reading the code had missed: a nested object that disappeared, and
          dates that came back in the wrong time zone. Both were fixed before commit.
        </p>
      </Section>

      <Section title="What changed">
        <ul>
          <li>
            <strong>Finance report:</strong> 11× faster, measured locally on the first optimised version. Queries went
            from 12,000+ (measured) to ~9 (counted from the code).
          </li>
          <li>
            <strong>Payment report:</strong> from 5,000+ queries to ~14 (counted from the code).
          </li>
          <li>
            <strong>Sales report:</strong> from 469 queries to 2.
          </li>
          <li>
            <strong>All 7 reports</strong> optimised and shipped in under two weeks of work.
          </li>
        </ul>
      </Section>

      <Section title="What I'd do differently">
        <p>
          I'd make the data comparison the gate from the first commit, and turn those captures into automated tests, so
          the next person to touch a report gets the same check for free.
        </p>
      </Section>

      <Highlights
        items={[
          [
            'Find the shapes first',
            'I grouped the SQL log by normalised statement shape before changing any code. Eight shapes repeated per row in the finance report.',
          ],
          [
            'Fallbacks that keep other callers safe',
            'The serializers are shared, so every change was additive. Each serializer method falls back in three tiers (SQL value, preloaded data, original query).',
          ],
          [
            'Equivalence, checked with data',
            'Before/after JSON captures, deep-compared. The traps were semantic: NULL versus 0 sums, soft-delete scopes and app-level time-zone rendering, which was a real regression.',
          ],
        ]}
      />
      <Engineers>
        <ul>
          <li>
            <strong>Stack:</strong> Ruby on Rails 7 API, PostgreSQL, ActiveModel serializers.
          </li>
          <li>
            <strong>Finding the N+1s:</strong> I grouped the SQL log by normalised statement shape. Eight shapes repeated
            per row in the finance report.
          </li>
          <li>
            <strong>Finance report:</strong> a preload tree on the summary path only, with in-memory equivalents of the
            model methods behind <code>loaded?</code> guards. Where the scoped association would have silently dropped
            soft-deleted records, I preloaded the unscoped one instead.
          </li>
          <li>
            <strong>Payment report:</strong> payments loaded with a JOIN for the type name; each quote loaded once, with
            correlated SQL subqueries computing its per-quote fields; quotes attached to payments by hand, so the
            serializer fires no further queries. Each serializer method falls back in three tiers (SQL value, preloaded
            data, original query), so other callers behave exactly as before.
          </li>
          <li>
            <strong>Preloads or SQL?</strong> The first plan copied the earlier SQL pre-calculation pattern everywhere.
            While building, I found the plan had the status values wrong, and that hand-written SQL duplicating business
            rules was fragile. So the finance report uses preloads; the payment report, where loading whole collections
            to compute one value each was wasteful, uses subqueries.
          </li>
          <li>
            <strong>Shared code:</strong> the serializers are shared, so every change was additive, with the original
            query kept as the last fallback. Each report group sat on its own stacked branch.
          </li>
          <li>
            <strong>Indexes:</strong> 10 indexes in 3 reversible migrations. Four proposed indexes were skipped because
            they already existed.
          </li>
          <li>
            <strong>Equivalence:</strong> before/after JSON captures, deep-compared. For most of the reports the
            comparison ran against the original code. The traps were semantic: NULL versus 0 sums, blank versus nil keys,
            empty-array <code>.all?</code>, soft-delete scopes, decimals serialised as strings, and app-level time-zone
            rendering. The time-zone one was a real regression: SQL-computed dates skipped the app's conversion.
          </li>
          <li>
            <strong>AI use:</strong> plan-then-implement with Cursor under one hard constraint: the output must not
            change. The agent wrote most of the code; the data captures, the comparison and the commit were mine.
          </li>
          <li>
            <strong>How the numbers were taken:</strong> the before query counts are measured; the after counts are
            counted from the code. The 11× is a local measurement on the first optimised version.
          </li>
        </ul>
      </Engineers>

      <Section title="Confidentiality note">
        <p className="note">
          This was client work done at DeltaLabs. The client, its product, its data and my colleagues are not named. Row
          counts and business volumes stay private, and no code or screens are shown.
        </p>
      </Section>
    </CaseLayout>
  )
}
