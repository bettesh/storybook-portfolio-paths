import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Download } from "lucide-react";
import { EMAIL, PROFILES } from "@/lib/profile";
import { Button } from "@/components/ui/button";
import portrait from "@/assets/seam-portrait.webp";

const PersonLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="text-foreground underline decoration-brand/40 underline-offset-4 hover:decoration-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
  >
    {children}
  </a>
);

const MANTYMAKI = "https://www.utu.fi/en/people/matti-mantymaki";
const MINKKINEN = "https://www.utu.fi/en/people/matti-minkkinen";

const RAITGO = "https://des.utu.fi/research-group/projects/#:~:text=RAITGO";
const AI4WORK = "https://ai4work.eu/";
const FLAIG = "https://ai-governance.eu/flaig/";

const timeline = [
  {
    period: "Jan 2026 – present",
    title: "Doctoral Researcher, AI Governance", org: "Turku School of Economics, University of Turku", desc: (
      <>
        Researching how organisations delegate decisions to AI, oversee them and step back in. Carried out a systematic
        literature review on AI governance, now a working paper. Funded in 2026 by the <PersonLink href={RAITGO}>RAITGO</PersonLink>,{" "}
        <PersonLink href={AI4WORK}>AI4Work</PersonLink> and <PersonLink href={FLAIG}>FLAIG</PersonLink> projects.
      </>
    ),
  },
  { period: "Oct – Dec 2025", title: "Project Researcher", org: "Dept. of Management and Entrepreneurship, University of Turku", desc: "Built an API-based extraction tool and data pipeline for user dialogue data on tensions around crypto, compiled the project's methodological reference base and gathered organisational AI governance policies for analysis." },
  { period: "May – Jul 2024", title: "Learning Analytics Intern", org: "Oulu Business School, University of Oulu", desc: "Co-authored the report Advancement of Digitalization in Education, structured a MOOC on Digicampus and contributed to the digital design of two courses." },
  { period: "Sep 2020 – Feb 2022", title: "Marketing Analyst", org: "Course Platoon (education technology), Dhaka", desc: "Ran an organic Facebook campaign, tracked it with Facebook's analytics and reported the results. Contributed to marketing strategies that raised engagement and new customer acquisition." },
];

const education = [
  { period: "2026 – present", title: "Doctoral studies, Information Systems", org: "University of Turku" },
  { period: "2023 – 2025", title: "MSc Business Analytics", org: "Oulu Business School, University of Oulu" },
  { period: "2017 – 2022", title: "BBA in Finance", org: "University of Dhaka, Bangladesh" },
];

const methods = [
  "Machine learning and predictive modelling",
  "Structural equation modelling",
  "Factor analysis",
  "Survey design",
  "Qualitative content analysis",
  "Systematic literature review (PRISMA)",
  "Design science research",
];

const tools = ["Python", "R", "SQL", "Power BI", "Tableau", "Excel", "SPSS"];

type Work = {
  // Year or status, shown in the left margin.
  when: string;
  title: string;
  // Authors, with the site owner's name wrapped in ** to bold it.
  authors?: string;
  venue?: string;
  note?: string;
};

const publications: readonly Work[] = [
  {
    when: "In progress",
    title: "How AI governance research addresses the failure of human overseers: a systematic literature review",
    authors: "**Zaman, S.**, Minkkinen, M., & Mäntymäki, M.",
    note: "Working paper.",
  },
  {
    when: "2025",
    title: "Understanding nature-positive business models",
    authors: "Gomes, J. F., Yaraghi, N., **Zaman, S.**, & Ahokangas, P.",
    venue: "Proceedings of the Smart Service Summit 2025",
    note: "In press.",
  },
];

type Project = { context: string; title: string; desc: string; tags: readonly string[]; href?: string };

const projects: readonly Project[] = [
  {
    context: "Project Researcher, 2025",
    title: "From Reddit threads to a research dataset",
    desc: "Built a reusable tool that collects online discussions automatically through the Reddit API. Delivered in Google Colab, with guidance on adapting it to new topics.",
    tags: ["API data collection", "Data pipeline", "Python"],
    href: "/work/reddit-tool/",
  },
  {
    context: "MSc capstone project",
    title: "Reputation and trust at Osuuskauppa Arina",
    desc: "Designed and ran a member survey with a team for the regional cooperative and analysed what lies behind customer trust. We presented the results to Arina, our external case provider, and the University of Oulu steering group accepted them.",
    tags: ["Survey design", "Factor analysis", "R"],
    href: "/work/arina/",
  },
  {
    context: "MSc thesis, grade 5/5",
    title: "What drives customer purchasing behaviour",
    desc: "Took the Arina capstone data further, modelling how brand image shapes purchasing across 3,521 customer survey responses.",
    tags: ["Structural equation modelling", "Machine learning"],
    href: "/work/thesis/",
  },
  {
    context: "MSc team project",
    title: "Predicting nurses' stress during COVID-19",
    desc: "Predicted stress from physiological signals, testing the model on people it had not seen before.",
    tags: ["Gradient boosting", "Time-series data"],
    href: "/work/nurses/",
  },
];

const areas = [
  {
    num: "01",
    title: "AI governance",
    desc: "Who decides, who checks and who can step in when AI systems act: decision rights, human oversight and override.",
    tags: ["Oversight", "Accountability", "AI agents"],
  },
  {
    num: "02",
    title: "Data and analytics",
    desc: "Turning raw data into answers people can use, from collecting it through APIs and surveys to modelling and reporting.",
    tags: ["Python", "R", "Power BI"],
  },
  {
    num: "03",
    title: "Business context",
    desc: "A finance degree and a year and a half as a marketing analyst keep my work close to how organisations actually make decisions.",
    tags: ["Finance", "Marketing analytics"],
  },
] as const;

const questions = [
  { title: "Delegation", question: "Which decisions do organisations hand to AI, and why?" },
  { title: "Oversight", question: "How does human oversight work in practice, and when does it fail?" },
  { title: "Reclaiming authority", question: "How is authority taken back when a system must be overridden?" },
] as const;

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
} as const;

const SectionHeading = ({ kicker, children }: { kicker: string; children: React.ReactNode }) => (
  <motion.div {...fadeUp} className="mb-8 sm:mb-14">
    <div className="flex items-center gap-3 mb-4 sm:mb-5">
      <span className="h-2 w-10 bg-brand" />
      <p className="text-brand text-xs sm:text-sm font-bold tracking-normal uppercase">{kicker}</p>
    </div>
    <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-semibold tracking-tight text-foreground leading-tight">{children}</h2>
  </motion.div>
);

type TimelineItem = { period: string; title: string; org: string; desc?: React.ReactNode };

const Timeline = ({ items }: { items: readonly TimelineItem[] }) => (
  <div className="space-y-7 sm:space-y-8">
    {items.map((item, i) => (
      <motion.div key={item.title} {...fadeUp} className="relative pl-7 sm:pl-10">
        {i < items.length - 1 && (
          <span
            aria-hidden
            className="absolute left-[4px] top-[9px] -bottom-[34px] w-0.5 bg-brand/40 sm:left-[6px] sm:top-[11px] sm:-bottom-[38px]"
          />
        )}
        <span
          aria-hidden
          className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-brand bg-background sm:h-3.5 sm:w-3.5"
        />
        <p className="text-sm text-brand font-medium">{item.period}</p>
        <h4 className="font-display text-lg font-semibold text-foreground">{item.title}</h4>
        <p className="text-[0.9375rem] text-muted-foreground italic">{item.org}</p>
        {item.desc && <p className="text-[0.9375rem] leading-relaxed text-muted-foreground mt-1">{item.desc}</p>}
      </motion.div>
    ))}
  </div>
);

// Renders "A, **B**, & C" with the ** part in bold.
const Authors = ({ text }: { text: string }) => (
  <>
    {text.split("**").map((part, i) =>
      i % 2 ? (
        <strong key={i} className="font-semibold text-foreground">
          {part}
        </strong>
      ) : (
        part
      ),
    )}
  </>
);

const PublicationList = () => (
  <ol>
    {publications.map((item) => (
      <li key={item.title} className="grid gap-x-6 gap-y-1 border-b border-border py-5 last:border-0 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:py-6">
        <p className="text-sm font-medium text-brand sm:pt-1">{item.when}</p>
        <div>
          <p className="font-display text-lg sm:text-xl font-semibold leading-snug text-foreground">{item.title}</p>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted-foreground">
            {item.authors && (
              <>
                <Authors text={item.authors} />{" "}
              </>
            )}
            {item.venue && <em>{item.venue}. </em>}
            {item.note}
          </p>
        </div>
      </li>
    ))}
  </ol>
);

const Index = () => {
  const reduceMotion = useReducedMotion();

  // The page renders after the browser's own hash scroll, so links such as /#research land at the top. Scroll once rendered.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div>
      {/* Hero */}
      <section id="home" className="min-h-[calc(85svh-4rem)] md:min-h-[85vh] flex items-stretch py-12 sm:py-16 lg:pb-0">
        <div className="container flex w-full flex-col">
          <div className="grid flex-1 lg:grid-cols-[minmax(0,1fr)_26.25rem] lg:gap-x-14 xl:grid-cols-[minmax(0,1fr)_31.25rem]">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mx-auto max-w-2xl self-center text-center lg:mx-0 lg:pb-16 lg:text-left"
            >
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-display font-semibold tracking-tight text-foreground leading-[1.05]">
                Seam Zaman
              </h1>
              <p className="mt-4 sm:mt-5 font-display text-xl sm:text-2xl text-foreground">AI Governance & Analytics</p>
              <p className="mt-1.5 text-sm sm:text-base text-muted-foreground">
                Doctoral Researcher · Turku School of Economics, University of Turku
              </p>
              <span aria-hidden className="mx-auto mt-7 sm:mt-8 block h-0.5 w-12 bg-brand lg:mx-0" />

              <p className="mx-auto mt-7 sm:mt-8 max-w-lg text-base sm:text-lg text-muted-foreground leading-relaxed lg:mx-0">
                I work on a practical problem: what AI may decide on its own, who checks it, and how people take back control when it goes wrong. I bring a background in finance and business analytics to it.
              </p>
              <div className="mt-7 sm:mt-8 flex flex-col min-[400px]:flex-row justify-center gap-3 sm:gap-4 lg:justify-start">
                <Button asChild className="min-h-12 px-5">
                  <a href="#work">
                    See My Work <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="outline" className="min-h-12 px-5">
                  <a href="#contact">Get in Touch</a>
                </Button>
              </div>
              <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-muted-foreground lg:justify-start">
                {PROFILES.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Icon className="h-4 w-4 text-brand" /> {label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative order-first mb-6 flex items-end justify-center sm:mb-8 lg:order-none lg:mb-0 lg:self-stretch"
            >
              <img
                src={portrait}
                alt="Portrait of Seam Zaman"
                draggable={false}
                className="h-auto max-h-full w-48 select-none object-contain object-bottom sm:w-60 lg:w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* What I work on */}
      <section id="focus" className="py-14 sm:py-20 md:py-24 border-t-2 border-border">
        <div className="container">
          <SectionHeading kicker="Focus">
            What I <span className="text-gradient">Work On</span>
          </SectionHeading>
          <div className="grid gap-8 md:grid-cols-3 md:gap-8">
            {areas.map((item, i) => (
              <motion.article
                key={item.num}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex flex-col border-t-2 border-border pt-6"
              >
                <span aria-hidden className="absolute -top-[7px] left-0 h-3 w-3 rounded-full border-2 border-brand bg-background" />
                <div className="mb-4 flex items-baseline gap-3">
                  <span className="font-display text-4xl sm:text-5xl font-semibold leading-none text-gradient">{item.num}</span>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-foreground">{item.title}</h3>
                </div>
                <p className="mb-4 text-[0.9375rem] leading-relaxed text-muted-foreground">{item.desc}</p>
                <p className="mt-auto text-sm text-muted-foreground">{item.tags.join(" · ")}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="py-14 sm:py-20 md:py-24 border-t-2 border-border">
        <div className="container">
          <SectionHeading kicker="Projects">
            Selected <span className="text-gradient">Work</span>
          </SectionHeading>
          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2 md:gap-y-12">
            {projects.map((item) => (
              <motion.article key={item.title} {...fadeUp} className="flex flex-col border-t-2 border-border pt-5">
                <p className="text-sm font-medium text-brand">{item.context}</p>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold leading-snug text-foreground">{item.title}</h3>
                <p className="mb-4 mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{item.desc}</p>
                <p className="mt-auto text-sm text-muted-foreground">{item.tags.join(" · ")}</p>
                {item.href && (
                  <a
                    href={item.href}
                    aria-label={`See the project: ${item.title}`}
                    className="mt-2 inline-flex min-h-11 items-center self-start text-sm font-medium text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
                  >
                    See the project <ArrowRight className="ml-1.5 h-4 w-4" />
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-14 sm:py-20 md:py-24 border-t-2 border-border">
        <div className="container max-w-3xl">
          <SectionHeading kicker="Background">
            Experience & <span className="text-gradient">Skills</span>
          </SectionHeading>
          <Timeline items={timeline} />

          <motion.h3 {...fadeUp} className="font-display font-semibold text-xl text-foreground mt-10 sm:mt-14 mb-5 sm:mb-6">Education</motion.h3>
          <Timeline items={education} />

          <motion.h3 {...fadeUp} className="font-display font-semibold text-xl text-foreground mt-10 sm:mt-14 mb-5 sm:mb-6">Skills</motion.h3>
          <motion.dl {...fadeUp} className="grid gap-x-10 gap-y-5 text-[0.9375rem] sm:grid-cols-2 sm:gap-y-6">
            <div>
              <dt className="mb-2 text-sm font-medium text-brand">Methods</dt>
              <dd>
                <ul className="flex flex-wrap leading-relaxed text-muted-foreground sm:block sm:space-y-1.5">
                  {methods.map((item) => (
                    <li key={item} className="after:mx-2 after:content-['·'] last:after:content-none sm:after:content-none">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="mb-2 text-sm font-medium text-brand">Tools</dt>
              <dd>
                <ul className="flex flex-wrap leading-relaxed text-muted-foreground sm:block sm:space-y-1.5">
                  {tools.map((item) => (
                    <li key={item} className="after:mx-2 after:content-['·'] last:after:content-none sm:after:content-none">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </motion.dl>
        </div>
      </section>

      {/* Research */}
      <section id="research" className="py-14 sm:py-20 md:py-24 border-t-2 border-border">
        <div className="container max-w-3xl">
          <SectionHeading kicker="Research">
            Research & <span className="text-gradient">Publications</span>
          </SectionHeading>
          <motion.p {...fadeUp} className="-mt-2 sm:-mt-6 mb-6 text-muted-foreground leading-relaxed">
            My dissertation asks how far organisations should delegate decisions to AI, and how they take authority back when
            it matters. It is work in progress, built around three questions.
          </motion.p>
          <motion.dl {...fadeUp} className="space-y-4">
            {questions.map((item) => (
              <div key={item.title} className="grid gap-x-6 gap-y-1 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
                <dt className="text-sm font-medium text-brand sm:pt-1">{item.title}</dt>
                <dd className="font-display text-base sm:text-lg italic leading-snug text-foreground">{item.question}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.h3 {...fadeUp} className="font-display font-semibold text-xl text-foreground mt-10 sm:mt-14">Publications</motion.h3>
          <PublicationList />

          <motion.h3 {...fadeUp} className="font-display font-semibold text-xl text-foreground mt-10 sm:mt-14 mb-3">Funding</motion.h3>
          <motion.p {...fadeUp} className="text-[0.9375rem] leading-relaxed text-muted-foreground">
            Doctoral funding from the RAITGO, AI4Work and FLAIG projects (2026) and the University of Turku Graduate School
            (24 months from 2027). Tuition scholarship from the University of Oulu, 2023–2025.
          </motion.p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-14 sm:py-20 md:py-24 border-t-2 border-border">
        <div className="container max-w-3xl">
          <SectionHeading kicker="About Me">
            From Data to <span className="text-gradient">Decisions</span>
          </SectionHeading>
          <motion.div {...fadeUp} className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              I came to AI governance through data. After a BBA in Finance at the University of Dhaka and a year and a half as a
              marketing analyst, I completed an MSc in Business Analytics at the University of Oulu. Building predictive models
              there made me curious about the decisions around them: who relies on them, who checks them, and who is
              accountable when they are wrong.
            </p>
            <p>
              That question matters more as AI moves from giving advice to acting on its own. Organisations need oversight that
              meets regulation without losing the efficiency that made them use AI in the first place.
            </p>
            <p>
              I now work on this in the{" "}
              <PersonLink href="https://des.utu.fi/">Digital Economy and Society (DES) research group</PersonLink> at the
              University of Turku, supervised by <PersonLink href={MANTYMAKI}>Prof. Matti Mäntymäki</PersonLink> and{" "}
              <PersonLink href={MINKKINEN}>Asst. Prof. Matti Minkkinen</PersonLink>. My full name is S. M. Seam-uz Zaman.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-14 sm:py-20 md:py-24 border-t-2 border-border">
        <div className="container max-w-3xl">
          <SectionHeading kicker="Contact">
            Let's <span className="text-gradient">Connect</span>
          </SectionHeading>

          <motion.p {...fadeUp} className="text-muted-foreground mb-8">
            Interested in AI governance, in research or in practice? I'm always happy to exchange ideas.
          </motion.p>

          <motion.ul {...fadeUp} className="mb-8 grid gap-x-10 text-[0.9375rem] text-muted-foreground sm:mb-10 sm:grid-cols-2">
            <li>
              <a href={`mailto:${EMAIL}`} className="flex min-h-11 items-center gap-3 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <Mail className="h-4 w-4 text-brand" /> {EMAIL}
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-3">
              <MapPin className="h-4 w-4 text-brand" /> Turku, Finland
            </li>
            {PROFILES.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-3 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <Icon className="h-4 w-4 text-brand" /> {label}
                </a>
              </li>
            ))}
          </motion.ul>

          <motion.div {...fadeUp}>
            <Button asChild variant="outline" className="min-h-12 px-5">
              <a href="/downloads/Seam_Zaman_CV.pdf" download="Seam_Zaman_CV.pdf"><Download className="mr-2 h-4 w-4" /> Download CV</a>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
