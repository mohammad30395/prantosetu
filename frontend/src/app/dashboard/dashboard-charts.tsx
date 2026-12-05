import { demoBorrowers, formatMicrocreditDate } from "@/data/demo-microcredit";
import { demoAllocationOptions, demoBudget, demoPlanComparison } from "@/data/demo-scenario";

const loans = demoBorrowers.flatMap(({ loans }) => loans);

const loanStatuses = [
  { status: "on-track", label: "On track" },
  { status: "overdue", label: "Overdue" },
  { status: "repaid", label: "Repaid" },
  { status: "pending-approval", label: "Pending approval" },
] as const;

const loanCounts = loanStatuses.map(({ status, label }) => ({
  status,
  label,
  count: loans.filter((loan) => loan.status === status).length,
}));

const percentageFormat = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 1 });

export function BorrowerChart() {
  let offset = 0;

  return (
    <>
      <p><strong>{demoBorrowers.length} fictional borrower profiles</strong></p>
      <div className="borrower-chart">
        <div className="borrower-donut">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle className="borrower-donut-track" cx="60" cy="60" r="50" />
            {loans.length > 0 && loanCounts.filter(({ count }) => count > 0).map(({ status, count }) => {
              const percentage = (count / loans.length) * 100;
              const gap = Math.min(1.25, percentage * 0.15);
              const dashOffset = -offset;
              offset += percentage;
              return (
                <circle
                  className="chart-series"
                  key={status}
                  data-series={status}
                  cx="60"
                  cy="60"
                  r="50"
                  pathLength="100"
                  transform="rotate(-90 60 60)"
                  strokeDasharray={`${percentage - gap} ${100 - percentage + gap}`}
                  strokeDashoffset={dashOffset}
                />
              );
            })}
          </svg>
          <div className="borrower-donut-total">
            <strong>{loans.length}</strong>
            <span>{loans.length === 1 ? "loan record" : "loan records"}</span>
          </div>
        </div>
        <dl className="borrower-legend">
          {loanCounts.map(({ status, label, count }) => {
            const percent = loans.length ? (count / loans.length) * 100 : 0;
            return (
              <div key={status}>
                <dt><span className="chart-swatch chart-series" data-series={status} aria-hidden="true" />{label}</dt>
                <dd>{count} <span>({percentageFormat.format(percent)}%)</span></dd>
              </div>
            );
          })}
        </dl>
      </div>
    </>
  );
}

const activitySeries = [
  { key: "disbursements", label: "Disbursements" },
  { key: "repayments", label: "Repayments" },
] as const;

const dateTick = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const numberFormat = new Intl.NumberFormat("en-GB");

function cumulativeTransactions() {
  const daily = new Map<string, { disbursements: number; repayments: number }>();
  for (const loan of loans) {
    if (loan.status === "pending-approval") continue;
    for (const { date, type, amount } of loan.transactions) {
      const totals = daily.get(date) ?? { disbursements: 0, repayments: 0 };
      if (type === "Disbursement") totals.disbursements += amount;
      else totals.repayments += amount;
      daily.set(date, totals);
    }
  }

  let disbursements = 0;
  let repayments = 0;
  return [...daily].sort(([left], [right]) => left.localeCompare(right)).map(([date, totals]) => {
    disbursements += totals.disbursements;
    repayments += totals.repayments;
    return { date, disbursements, repayments };
  });
}

const activity = cumulativeTransactions();

export function MicrocreditActivityChart() {
  const first = activity[0];
  const last = activity.at(-1);
  if (!first || !last) return <p>No fictional transactions to chart.</p>;

  const start = Date.parse(first.date);
  const end = Date.parse(last.date);
  const range = end - start;
  const upper = Math.ceil(Math.max(last.disbursements, last.repayments, 1) / 10_000) * 10_000;
  const ticks = Array.from({ length: 6 }, (_, index) => upper * (1 - index / 5));
  const labelTimes = range ? [start, start + range / 2, end] : [start];
  const x = (date: string) => range ? (Date.parse(date) - start) / range * 100 : 50;
  const y = (amount: number) => 100 - amount / upper * 100;

  return (
    <div className="activity-chart">
      <div className="activity-legend" role="group" aria-label="Cumulative totals">
        {activitySeries.map(({ key, label }) => (
          <div key={key}>
            <span className="chart-series activity-line-key" data-series={key} aria-hidden="true" />
            <span>{label} <strong>BDT {numberFormat.format(last[key])}</strong></span>
          </div>
        ))}
      </div>
      <div className="activity-axes" aria-hidden="true">
        <span className="activity-axis-unit">BDT</span>
        <div className="activity-y-axis">
          {ticks.map((value) => <span key={value}>{value ? `${percentageFormat.format(value / 1000)}k` : "0"}</span>)}
        </div>
        <svg className="activity-plot" viewBox="0 0 100 100" preserveAspectRatio="none">
          {ticks.map((value) => (
            <line key={value} className="activity-grid-line" x1="0" x2="100" y1={y(value)} y2={y(value)} vectorEffect="non-scaling-stroke" />
          ))}
          {activitySeries.map(({ key, label }) => {
            const line = activity.map((entry, index) =>
              index === 0 ? `M ${x(entry.date)} ${y(entry[key])}` : `H ${x(entry.date)} V ${y(entry[key])}`
            ).join(" ");
            return (
              <g key={key} className="chart-series" data-series={key}>
                {key === "disbursements" && range > 0 && <path className="activity-area" d={`${line} V 100 H 0 Z`} />}
                <path className="activity-series-line" d={line} vectorEffect="non-scaling-stroke" />
                {activity.map((entry, index) => {
                  if (index > 0 && entry[key] === activity[index - 1][key]) return null;
                  return (
                    <path key={entry.date} className="activity-marker" d={`M ${x(entry.date)} ${y(entry[key])} h 0`} vectorEffect="non-scaling-stroke">
                      <title>{`${formatMicrocreditDate(entry.date)} · ${label} BDT ${numberFormat.format(entry[key])}`}</title>
                    </path>
                  );
                })}
              </g>
            );
          })}
        </svg>
        <div className="activity-x-axis" data-single-date={labelTimes.length === 1 ? "" : undefined}>
          {labelTimes.map((time) => <span key={time}>{dateTick.format(time)}</span>)}
        </div>
      </div>
      <details className="activity-details">
        <summary>View cumulative transaction values</summary>
        <table>
          <caption className="sr-only">Fictional cumulative transaction amounts in BDT</caption>
          <thead>
            <tr><th scope="col">Date</th><th scope="col">Disbursed</th><th scope="col">Repaid</th></tr>
          </thead>
          <tbody>
            {activity.map(({ date, disbursements, repayments }) => (
              <tr key={date}>
                <th scope="row"><time dateTime={date}>{formatMicrocreditDate(date)}</time></th>
                <td>{numberFormat.format(disbursements)}</td>
                <td>{numberFormat.format(repayments)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}

const maximumPoints = Math.max(1, ...demoAllocationOptions.map(({ figures }) => figures.added));

export function ScenarioCharts() {
  return (
    <>
      <div className="scenario-charts">
        <figure aria-labelledby="scenario-budget">
          <h3 id="scenario-budget">Budget used (BDT)</h3>
          <div className="scenario-axis" aria-hidden="true"><span>0</span><span>{demoBudget}</span></div>
          <dl className="scenario-rows">
            {demoAllocationOptions.map(({ id, figures }) => (
              <div key={id} data-plan={id}>
                <dt>Plan {id} · {figures.title}</dt>
                <dd><strong>{figures.cost}</strong> used · {figures.remaining} remaining</dd>
                <dd aria-hidden="true" className="scenario-track"><span style={{ width: figures.costWidth }} /></dd>
              </div>
            ))}
          </dl>
        </figure>
        <figure aria-labelledby="scenario-points">
          <h3 id="scenario-points">Additional functional water points</h3>
          <div className="scenario-axis" aria-hidden="true"><span>0</span><span>{maximumPoints} points</span></div>
          <dl className="scenario-rows">
            {demoAllocationOptions.map(({ id, figures }) => (
              <div key={id} data-plan={id}>
                <dt>Plan {id} · {figures.title}</dt>
                <dd><strong>{figures.added}</strong> additional points</dd>
                <dd aria-hidden="true" className="scenario-track"><span style={{ width: `${figures.added / maximumPoints * 100}%` }} /></dd>
              </div>
            ))}
          </dl>
        </figure>
      </div>
      <p>The combined plan shows <strong>{demoPlanComparison.costReduction} lower illustrative expenditure</strong> and <strong>{demoPlanComparison.additionalPointsIncrease} more additional functional water points</strong>.</p>
    </>
  );
}
