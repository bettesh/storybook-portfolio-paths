import { Note, Panel, Points, ProjectHeader, RoleAndTools, Section, Steps } from "@/components/ProjectPage";

// Every figure on this page comes from the team's project paper (April 2024).

const tests = [
  { name: "Random split", hint: "Same nurses in training and test", value: 98 },
  { name: "Five-fold", hint: "Same nurses, five rounds", value: 81 },
  { name: "New nurse", hint: "Tested on someone unseen", value: 59 },
];

// Accuracy of the tuned model for each of the 15 nurses, best to worst (Table III). The mean is 68%.
const perNurse = [95, 92, 88, 87, 82, 81, 80, 79, 69, 66, 48, 45, 44, 43, 25];

const steps = [
  { title: "Merge", text: "11.5 million sensor readings combined into one dataset" },
  { title: "Window", text: "Cut into 71,463 windows of five seconds, with 25 features" },
  { title: "Hold out", text: "Train on 14 nurses, test on the one left out, 15 times" },
  { title: "Tune", text: "Balance the classes and tune the model, up to 68%" },
];

const lessons = [
  { title: "Ask how it was tested", text: "The same data gave 98% or 59%, depending on the model and the test." },
  { title: "Look past the average", text: "68% overall meant 95% for one nurse and 25% for another." },
  { title: "Know when not to rely on it", text: "At this level, it is a research result and not a tool for real decisions about people." },
];

const NursesProject = () => (
  <article className="container max-w-5xl py-10 sm:py-14">
    <ProjectHeader context="MSc team project · University of Oulu · 2024" title="98% accurate, until the model met someone new">
      We predicted nurses' stress from wearable sensors during COVID-19. The real lesson was how much the test decides the score.
    </ProjectHeader>

    <Panel>
      <h2 className="text-lg">Accuracy, by how the model was tested</h2>
      <dl className="mt-8 grid grid-cols-3 gap-3 sm:gap-8">
        {tests.map((t, i) => (
          <div key={t.name} className="flex flex-col">
            <dd className="flex h-64 flex-col justify-end sm:h-80">
              <span className="mb-2 font-display text-4xl sm:text-7xl font-semibold leading-none tracking-tight">{t.value}%</span>
              <span
                aria-hidden
                className="block w-full rounded-t"
                style={{ height: `${t.value * 0.72}%`, background: i === 2 ? "#F2C485" : "rgba(255,255,255,.4)" }}
              />
            </dd>
            <dt className="mt-3 border-t border-white/40 pt-3">
              <span className="block text-base font-semibold sm:text-lg">{t.name}</span>
              <span className="mt-0.5 block text-sm leading-snug text-white/85">{t.hint}</span>
            </dt>
          </div>
        ))}
      </dl>
    </Panel>
    <Note>
      The five-fold test used a neural network and the new-nurse test used XGBoost, so part of the difference comes from the model.
    </Note>

    <Section title="From raw signals to a fair test">
      <Steps items={steps} />
      <Note>
        Tuning also merged the two smaller stress levels into one, which makes the task easier. The rise from 59% to 68% is partly
        due to that.
      </Note>
    </Section>

    <Section title="It worked well for some people and badly for others" intro="Accuracy of the tuned model for each of the 15 nurses, best to worst.">
      <ol className="mt-8 flex h-64 items-end gap-0.5 border-b border-foreground/40 sm:h-72 sm:gap-2">
        {perNurse.map((v, i) => (
          <li key={i} className="flex h-full flex-1 flex-col justify-end text-center">
            <span className="mb-1 text-xs font-semibold tabular-nums text-foreground sm:text-sm">
              {v}
              <span className="sr-only">% for nurse {i + 1}</span>
            </span>
            <span aria-hidden className={`block rounded-t ${v >= 50 ? "bg-[#8a3a57]" : "bg-[#1a6fa8]"}`} style={{ height: `${v * 0.88}%` }} />
          </li>
        ))}
      </ol>
      <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-[0.9375rem] text-foreground">
        <li className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 bg-[#8a3a57]" /> Above 50%</li>
        <li className="flex items-center gap-2"><span aria-hidden className="h-3 w-3 bg-[#1a6fa8]" /> Below 50%</li>
      </ul>
    </Section>

    <Section title="What I took from it">
      <Points items={lessons} />
    </Section>

    <RoleAndTools
      role="Data preprocessing and generating insights, in a team of four students."
      tools="Python · XGBoost · Correlation analysis · Leave-one-group-out cross-validation. Public dataset by Hosseini et al., recorded with wearable wristbands in 2020."
    />
  </article>
);

export default NursesProject;
