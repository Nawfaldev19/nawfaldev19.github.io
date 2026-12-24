import { reportPerformance } from '../content/cases'
import { Call, CaseLayout, Chart, Engineers, Moves, Pair, Section } from '../components/Case'

export function ReportPerformance() {
  return (
    <CaseLayout
      c={reportPerformance}
      title={
        <>
          A finance report about <em>11× faster</em>
        </>
      }
      stats={[
        ['7', 'slow reports, all shipped'],
        ['Under 2', 'weeks of work'],
        ['2', 'regressions caught before commit'],
        ['10', 'database indexes added'],
      ]}
      hero={
        <Chart
          label="Database queries per report load, before and after. Finance report: 12,000+ before, about 9 after. Payment report: 5,000+ before, about 14 after. Sales report: 469 before, 2 after."
          height={204}
          caption="Database queries per report load, drawn to scale. The orange bars would be thinner than a pixel, so they're drawn 3 pixels wide. Finance and payment: before counts are measured lower bounds, after counts are worked out from the code."
        >
          <text className="lab" x="0" y="14">
            Finance report
          </text>
          <rect className="bar-b" x="0" y="22" width="84.0%" height="14" rx="2" />
          <text x="84.0%" dx="8" y="33">
            12,000+
          </text>
          <rect className="bar-a" x="0" y="40" width="3" height="14" rx="1" />
          <text x="3" dx="8" y="51">
            about 9
          </text>
          <text className="lab" x="0" y="86">
            Payment report
          </text>
          <rect className="bar-b" x="0" y="94" width="35.0%" height="14" rx="2" />
          <text x="35.0%" dx="8" y="105">
            5,000+
          </text>
          <rect className="bar-a" x="0" y="112" width="3" height="14" rx="1" />
          <text x="3" dx="8" y="123">
            about 14
          </text>
          <text className="lab" x="0" y="158">
            Sales report
          </text>
          <rect className="bar-b" x="0" y="166" width="3.3%" height="14" rx="2" />
          <text x="3.3%" dx="8" y="177">
            469
          </text>
          <rect className="bar-a" x="0" y="184" width="3" height="14" rx="1" />
          <text x="3" dx="8" y="195">
            2
          </text>
        </Chart>
      }
    >
      <Section title="The problem">
        <p>
          Seven back-office reports on a field-sales platform were slow. The finance report alone sent more than 12,000
          database queries every time it loaded, because it looked up related records one row at a time.
        </p>
      </Section>

      <Moves
        title="What I did"
        items={[
          [
            'Measured first.',
            'I grouped the SQL log by the shape of each statement. Eight shapes repeated once per row. Those were the slow parts.',
          ],
          [
            'Fixed each report for its own case.',
            'The finance report loads related records up front. The payment report computes its fields in SQL. I added 10 indexes across the reports.',
          ],
          [
            'Compared the output.',
            'I compared report data before and after. For five of the seven reports, that was against the original code.',
          ],
        ]}
      />

      <Call says="One hard rule: the output must not change by a single value.">
        <p>
          On the first two reports, comparing the data caught 2 regressions that reading the code had missed: a nested
          object that disappeared, and dates in the wrong time zone. Both were fixed before commit.
        </p>
        <p>For the other five, I compared the data after the commit, and it matched.</p>
      </Call>

      <Pair
        items={[
          [
            'My role',
            'Senior Full Stack Developer at DeltaLabs, one of two developers. I planned each change, directed an AI agent (Cursor) that wrote most of the code, reviewed every diff, tested it, and own the bugs.',
          ],
          [
            "What I'd do differently",
            "I'd turn the before and after captures into automated tests, so the next person gets the same check for free.",
          ],
        ]}
      />

      <Engineers>
        <ul>
          <li>
            <strong>Stack:</strong> Ruby on Rails 7 API, PostgreSQL, ActiveModel serializers.
          </li>
          <li>
            <strong>Finding the N+1s:</strong> I grouped the SQL log by normalised statement shape. Eight shapes
            repeated per row in the finance report.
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
            comparison ran against the original code. The traps were semantic: NULL versus 0 sums, blank versus nil
            keys, empty-array <code>.all?</code>, soft-delete scopes, decimals serialised as strings, and app-level
            time-zone rendering. The time-zone one was a real regression: SQL-computed dates skipped the app's
            conversion.
          </li>
          <li>
            <strong>AI use:</strong> plan-then-implement with Cursor under one hard constraint: the output must not
            change. The agent wrote most of the code; the data captures, the comparison and the commit were mine.
          </li>
          <li>
            <strong>Scope:</strong> 7 reports, March to May 2026, in a team of two. The earlier report-optimisation
            pattern is the senior developer's; I studied it and extended it. All my committed work was back end.
          </li>
          <li>
            <strong>How the numbers were taken:</strong> the before query counts are measured; the after counts are
            counted from the code. The 11× is a local measurement on the first optimised version.
          </li>
        </ul>
      </Engineers>

      <p className="note">Client work: the client, product and data stay private, so no code or screens are shown.</p>
    </CaseLayout>
  )
}
