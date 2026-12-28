import { ArrowRight, ExternalLink } from "lucide-react";
import { Note, Panel, Points, ProjectHeader, RoleAndTools, Section, Steps } from "@/components/ProjectPage";

// Every figure on this page comes from the published thesis: https://urn.fi/URN:NBN:fi:oulu-202506094218
const THESIS = "https://urn.fi/URN:NBN:fi:oulu-202506094218";

const links = [
  { name: "Trust and loyalty", value: 0.3 },
  { name: "Knowing the brand", value: 0.06 },
];

const shoppers = [
  { label: "Weekly", share: 62, className: "bg-brand/60" },
  { label: "Daily", share: 26, className: "bg-brand" },
  { label: "Monthly or rarely", share: 12, className: "bg-foreground/35" },
];

const steps = [
  { title: "Clean", text: "3,608 survey answers from the Arina capstone, 3,521 kept" },
  { title: "Measure", text: "Factor analysis turns questions into three brand measures" },
  { title: "Explain", text: "Structural equation model links them to shopping frequency" },
  { title: "Predict", text: "Three machine learning models try to spot frequent shoppers" },
];

const predictions = [
  { name: "Frequent shoppers", hint: "Weekly or daily, best model: XGBoost", value: 0.93 },
  { name: "Infrequent shoppers", hint: "Monthly or rarely, best model: logistic regression", value: 0.32 },
];

const advice = [
  { title: "Invest in the relationship", text: "Responsive service, member benefits and personal communication." },
  { title: "Let value build trust", text: "Good quality and a good image were linked to shopping through trust and loyalty." },
  { title: "Be careful with awareness", text: "Spend on being known mainly when the aim is to win new customers." },
];

const ThesisProject = () => (
  <article className="container max-w-5xl py-10 sm:py-14">
    <ProjectHeader context="MSc thesis · Grade 5/5 · University of Oulu · 2025" title="Does knowing a brand bring customers back?">
      Only a little. For Osuuskauppa Arina's customers, trust and loyalty were far more strongly linked to how often they shop.
    </ProjectHeader>

    <Panel>
      <h2 className="font-display text-6xl sm:text-8xl font-semibold leading-none tracking-tight">5×</h2>
      <p className="mt-2 max-w-xl text-lg">Trust and loyalty had a five times stronger link to shopping frequency than knowing the brand.</p>
      <dl className="mt-8 space-y-6 sm:mt-10">
        {links.map((l, i) => (
          <div key={l.name}>
            <dt className="text-base font-medium">{l.name}</dt>
            <dd className="mt-2 flex items-center gap-3">
              <span
                aria-hidden
                className="h-12 rounded-r sm:h-16"
                style={{ width: `${(l.value / 0.3) * 80}%`, background: i === 0 ? "#F2C485" : "rgba(255,255,255,.55)" }}
              />
              <span className="font-display text-2xl font-semibold tabular-nums sm:text-3xl">{l.value.toFixed(2)}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Panel>
    <Note>
      Standardised path coefficients from the structural equation model (0.297, p &lt; .001 and 0.056, p = .006). The survey was
      voluntary, self-reported and taken at one point in time, so these are links, not proof of cause.
    </Note>

    <Section title="How the pieces connect">
      <ol className="mt-7 grid items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-4">
        {[
          { name: "Brand value", hint: "Quality and image" },
          { arrow: "0.90" },
          { name: "Relationship", hint: "Trust and loyalty" },
          { arrow: "0.30" },
          { name: "Shopping", hint: "How often customers buy" },
        ].map((n) =>
          "arrow" in n ? (
            <li key={n.arrow} className="flex items-center gap-2 pl-6 text-brand md:flex-col md:gap-0 md:pl-0">
              <span className="text-lg font-semibold tabular-nums">{n.arrow}</span>
              <ArrowRight aria-label="is linked to" className="h-7 w-7 rotate-90 md:rotate-0" />
            </li>
          ) : (
            <li key={n.name} className="bg-secondary px-6 py-6 md:py-8">
              <p className="font-display text-xl font-semibold text-foreground">{n.name}</p>
              <p className="mt-1 text-[0.9375rem] text-muted-foreground">{n.hint}</p>
            </li>
          ),
        )}
      </ol>
      <p className="mt-6 max-w-2xl text-[0.9375rem] leading-relaxed text-muted-foreground">
        A brand that customers rate highly was linked to more shopping through the relationship it builds.
      </p>
    </Section>

    <Section title="Four steps, one dataset">
      <Steps items={steps} />
    </Section>

    <Section title="Most customers already shop often" intro="Share of the 3,521 customers by how often they shop at Arina.">
      <div aria-hidden className="mt-7 flex h-14 gap-0.5">
        {shoppers.map((s) => (
          <span key={s.label} className={s.className} style={{ width: `${s.share}%` }} />
        ))}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-[0.9375rem] text-foreground">
        {shoppers.map((s) => (
          <li key={s.label} className="flex items-center gap-2">
            <span aria-hidden className={`h-3 w-3 ${s.className}`} />
            <span className="font-semibold tabular-nums">{s.share}%</span> {s.label}
          </li>
        ))}
      </ul>
    </Section>

    <Section title="That made the rare shoppers hard to spot" intro="How well the best model found each group. 1.00 would be perfect (F1 score).">
      <dl className="mt-8 space-y-6">
        {predictions.map((p) => (
          <div key={p.name} className="grid gap-x-8 gap-y-2 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:items-center">
            <dt>
              <span className="font-display text-xl font-semibold text-foreground">{p.name}</span>
              <span className="block text-sm leading-snug text-muted-foreground">{p.hint}</span>
            </dt>
            <dd className="flex items-center gap-3">
              <span className="h-7 flex-1 bg-secondary">
                <span aria-hidden className="block h-full rounded-r bg-[#8a3a57]" style={{ width: `${p.value * 100}%` }} />
              </span>
              <span className="w-12 text-lg font-semibold tabular-nums text-foreground">{p.value.toFixed(2)}</span>
            </dd>
          </div>
        ))}
      </dl>
      <Note>
        XGBoost was the strongest model overall, with 86.5% accuracy. Because 88% of customers shop often, accuracy alone hides how
        hard the small group is to find.
      </Note>
    </Section>

    <Section title="What it means for the business">
      <Points items={advice} />
    </Section>

    <RoleAndTools
      role="Sole author. The survey data came from the capstone project I did with my team for Arina."
      tools="R (lavaan) · Python · XGBoost · Random forest · Logistic regression · Structural equation modelling"
    >
      <a href={THESIS} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90">
        Read the thesis <ExternalLink className="ml-2 h-4 w-4" />
      </a>
    </RoleAndTools>
  </article>
);

export default ThesisProject;
