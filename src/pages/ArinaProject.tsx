import { DotGrid, Note, Panel, Points, ProjectHeader, RoleAndTools, Section, Steps } from "@/components/ProjectPage";

// Every figure on this page comes from the team's final report, analysis slides and SEM report (October 2024).

const steps = [
  { title: "Ask", text: "Survey of Arina's customers, planned with Arina" },
  { title: "Group", text: "Factor analysis sorts the answers into themes" },
  { title: "Test", text: "Structural equation model shows which themes go with trust" },
  { title: "Advise", text: "Results and recommendations presented to Arina" },
];

const themes = ["Loyalty", "Trust", "Dialogue", "Responsibility", "Innovation", "Governance", "Recognition"];

const effects = [
  { name: "Engagement", hint: "Feeling connected, loyal and responsive to the brand", value: 1.04 },
  { name: "Identity", hint: "A clear and consistent brand", value: 0.71 },
  { name: "Dialogue", hint: "How the brand communicates with customers", value: -0.35 },
];
const MIN = -0.4;
const SPAN = 1.85;
const at = (v: number) => ((v - MIN) / SPAN) * 100;

const advice = [
  { title: "Put engagement first", text: "It had the strongest link to credibility of the three." },
  { title: "Keep the identity consistent", text: "A clear brand was the second strongest link." },
  { title: "Make dialogue fit the brand", text: "More communication alone may not build trust. It has to match what the brand stands for." },
];

const ArinaProject = () => (
  <article className="container max-w-5xl py-10 sm:py-14">
    <ProjectHeader context="MSc capstone project · Osuuskauppa Arina · 2024" title="What makes customers trust a cooperative?">
      Engagement and a clear identity went hand in hand with trust in Arina. Dialogue, surprisingly, pointed the other way.
    </ProjectHeader>

    <Panel>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
        <div>
          <h2 className="font-display text-6xl sm:text-8xl font-semibold leading-none tracking-tight">3,612</h2>
          <p className="mt-2 text-lg">survey responses, one dot each</p>
        </div>
        <p className="mt-3 flex items-center gap-2.5 text-base sm:mt-0 sm:pb-1">
          <span aria-hidden className="h-3 w-3 shrink-0 rounded-full" style={{ background: "#F2C485" }} />
          Our target was 300. We got 12 times that.
        </p>
      </div>
      <div className="mt-7 sm:mt-9">
        {/* 86 columns of 42 dots is exactly 3,612. */}
        <DotGrid
          cols={86}
          rows={42}
          highlighted={300}
          label="3,612 dots, one for each survey response. The first 300, which was the target, are highlighted."
        />
      </div>
    </Panel>

    <Section title="From answers to advice">
      <Steps items={steps} />
      <div className="mt-10 grid gap-5 bg-secondary px-5 py-6 sm:px-8 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:items-center md:gap-10">
        <p className="text-[0.9375rem] leading-relaxed text-foreground">
          <span className="font-display text-3xl font-semibold">7 themes</span>
          <br />
          explained 67% of the variation in the answers.
        </p>
        <ul className="flex flex-wrap gap-2">
          {themes.map((t) => (
            <li key={t} className="bg-background px-3.5 py-2 text-[0.9375rem] font-medium text-foreground">{t}</li>
          ))}
        </ul>
      </div>
    </Section>

    <Section
      title="Engagement had the strongest link to trust"
      intro="Strength of each link to brand credibility, which combines consumer trust and brand reputation."
    >
      <dl className="mt-8 space-y-7">
        {effects.map((e) => {
          const positive = e.value > 0;
          return (
            <div key={e.name} className="grid gap-x-8 gap-y-2.5 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:items-center">
              <dt>
                <span className="font-display text-xl font-semibold text-foreground">{e.name}</span>
                <span className="block text-sm leading-snug text-muted-foreground">{e.hint}</span>
              </dt>
              <dd className="relative h-10">
                <span aria-hidden className="absolute inset-y-0 w-px md:-inset-y-3.5 bg-foreground/40" style={{ left: `${at(0)}%` }} />
                <span
                  aria-hidden
                  className={`absolute inset-y-1.5 ${positive ? "rounded-r" : "rounded-l"}`}
                  style={{
                    left: `${at(Math.min(0, e.value))}%`,
                    width: `${(Math.abs(e.value) / SPAN) * 100}%`,
                    background: positive ? "#8a3a57" : "#1a6fa8",
                  }}
                />
                <span
                  className="absolute inset-y-0 flex items-center pl-2.5 text-lg font-semibold tabular-nums text-foreground"
                  style={{ left: `${at(Math.max(0, e.value))}%` }}
                >
                  {positive ? "+" : "−"}
                  {Math.abs(e.value).toFixed(2)}
                </span>
              </dd>
            </div>
          );
        })}
      </dl>
      <Note>
        Path coefficients from the structural equation model, all p &lt; .001. The survey was voluntary and taken at one point in
        time, so these are links, not proof of cause. Three of four fit measures were good (CFI 0.996, TLI 0.923, SRMR 0.012);
        RMSEA, at 0.110, was above the usual limit.
      </Note>
    </Section>

    <Section title="What we told Arina">
      <Points items={advice} />
    </Section>

    <RoleAndTools
      role="Project secretary in a team of five. I helped design the survey in Webropol, worked on the structural equation model and reported its results, and formatted the final report."
      tools="R (lavaan) · SPSS · Webropol · Excel · Factor analysis · Structural equation modelling"
    />
  </article>
);

export default ArinaProject;
