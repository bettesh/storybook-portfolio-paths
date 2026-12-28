import { DotGrid, Note, Panel, Points, ProjectHeader, RoleAndTools, Section, Steps } from "@/components/ProjectPage";

// The research project is not public: keep its search terms, communities and data off this page.
// Capacity per run: 15 searches, up to 30 posts each = 450, up to 10 comments per post = 4,500.

const steps = [
  { title: "Connect", text: "Log in to the Reddit API with keys that are typed in and never saved in the code" },
  { title: "Search", text: "Look for every keyword in every community, skipping posts already found" },
  { title: "Collect", text: "Gather the comments under each post and keep track of who replied to what" },
  { title: "Save", text: "Export two linked tables, posts and comments, ready for analysis" },
];

const settings = [
  { name: "keywords", value: "Any words or phrases", meaning: "What to search for" },
  { name: "subreddits", value: "Any public Reddit community", meaning: "Which communities" },
  { name: "time_filter", value: "From the past hour to all time", meaning: "How far back" },
  { name: "limits", value: "Posts per search and comments per post", meaning: "How much to collect" },
];

const choices = [
  { title: "Easy to hand over", text: "It runs in the browser, so nobody has to install anything on their own computer." },
  { title: "Careful with access", text: "It only reads, pauses between requests and keeps login keys out of the file." },
  { title: "Easy to trace", text: "Every post keeps its link, date and the keyword that found it." },
];

const RedditToolProject = () => (
  <article className="container max-w-5xl py-10 sm:py-14">
    <ProjectHeader context="Project Researcher · University research project · 2025" title="From Reddit threads to a research dataset">
      The team needed large amounts of online discussion, and copying it by hand wasn't realistic. I built a tool that collects it
      automatically.
    </ProjectHeader>

    <Panel>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
        <div>
          <h2 className="font-display text-6xl sm:text-8xl font-semibold leading-none tracking-tight">4,500</h2>
          <p className="mt-2 text-lg">comments in a single run, at most</p>
        </div>
        <p className="mt-3 flex items-center gap-2.5 text-base sm:mt-0 sm:pb-1">
          <span aria-hidden className="h-3 w-3 shrink-0 rounded-full" style={{ background: "#F2C485" }} />
          From up to 450 posts
        </p>
      </div>
      <div className="mt-7 sm:mt-9">
        {/* 110 columns of 45 dots: 450 posts and 4,500 comments. */}
        <DotGrid cols={110} rows={45} highlighted={450} label="450 highlighted dots for posts, followed by 4,500 dots for comments." />
      </div>
    </Panel>
    <Note>
      The most one run can collect with the delivered settings: 15 searches, 30 posts per search and 10 comments per post. The limits
      can be raised.
    </Note>

    <Section title="How it works">
      <Steps items={steps} />
    </Section>

    <Section title="Four settings, any topic" intro="The team can point the tool at a new question by editing one short block.">
      <dl className="mt-7 border-t-2 border-border">
        {settings.map((s) => (
          <div key={s.name} className="grid gap-x-8 gap-y-1 border-b border-border py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:py-5">
            <dt className="font-display text-lg font-semibold text-foreground">{s.meaning}</dt>
            <dd className="text-[0.9375rem] leading-relaxed text-muted-foreground">
              <code className="mr-2 bg-secondary px-2 py-1 text-sm text-foreground">{s.name}</code>
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </Section>

    <Section title="Built to be reused">
      <Points items={choices} />
      <Note>
        Reddit users are not a cross-section of the public, and a search returns a sample of posts. The data shows how people discuss a
        topic, not how common a view is. The research project is not public, so its search terms and data are not shown here.
      </Note>
    </Section>

    <RoleAndTools
      role="I built the tool with the help of AI, delivered it to the project and explained how to change the code for new needs."
      tools="Python · Reddit API (PRAW) · pandas · Google Colab"
    />
  </article>
);

export default RedditToolProject;
