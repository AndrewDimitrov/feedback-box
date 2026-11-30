import Link from "next/link";
import { ArrowRight } from "lucide-react";
import VoteBox from "@/components/VoteBox";
import { ACCENTS } from "@/lib/board";

const faqs = [
  {
    q: "Is it really free?",
    a: "Yes. Create a board, add the widget, collect as many ideas as you like. There's no paid plan.",
  },
  {
    q: "Do my users need an account to vote?",
    a: "No. Anyone with the link can suggest ideas and upvote. We remember votes per browser so nobody votes twice by accident.",
  },
  {
    q: "How do I add it to my website?",
    a: "Copy the one-line script from your dashboard and paste it before </body>. It works on plain HTML, WordPress, Webflow, Shopify, React and anything else.",
  },
  {
    q: "Can I hide ideas I won't build?",
    a: "Mark them as Declined. They disappear from your public board but stay in your dashboard.",
  },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Features />
      <Faq />
      <FinalCta />
    </>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-16 pb-20 lg:grid-cols-[1.1fr_1fr] lg:pt-24">
      <div>
        <p className="mb-5 inline-block -rotate-2 rounded-full bg-base-100 px-3 py-1 font-hand text-xl sticker-sm">
          stop guessing, start shipping
        </p>
        <h1 className="font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          Build the things your users keep asking for.
        </h1>
        <p className="mt-6 max-w-md text-lg">
          A feedback board your users actually use. They post ideas and upvote the best ones. You see
          what matters and ship it.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="/signup" className="btn btn-primary btn-lg rounded-2xl">
            Create your free board <ArrowRight className="size-5" />
          </Link>
          <span className="text-sm opacity-70">Free forever · Ready in 2 minutes</span>
        </div>
      </div>

      <HeroBoard />
    </section>
  );
}

function HeroBoard() {
  const ideas = [
    { title: "Export to CSV", text: "Our finance team needs it every month.", votes: 64, tag: "build this next 🔥", tagSide: "right" },
    { title: "Slack notifications", text: "Ping our channel when a new idea comes in.", votes: 23 },
    { title: "Rewrite it in Rust", text: "Because why not.", votes: 2, tag: "maybe never 🙃", tagSide: "left" },
  ];
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -top-6 -right-4 hidden size-24 rotate-12 rounded-3xl bg-accent sticker sm:block" />
      <div className="relative rounded-box bg-base-100 p-5 sticker">
        <div className="mb-4 flex items-center justify-between">
          <p className="font-display text-lg font-extrabold">Acme ideas</p>
          <span className="badge badge-sm border-base-content bg-base-200">Top</span>
        </div>
        <ul className="flex flex-col gap-3">
          {ideas.map((idea, i) => (
            <li key={idea.title} className="relative flex items-center gap-3 rounded-2xl border-2 border-base-content p-3">
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{idea.title}</p>
                <p className="text-sm opacity-70">{idea.text}</p>
              </div>
              <VoteBox count={idea.votes} active={i === 0} />
              {idea.tag && (
                <span
                  className={`absolute -bottom-4 rounded-full bg-base-100 px-2 font-hand text-lg whitespace-nowrap sticker-sm ${
                    idea.tagSide === "right" ? "-right-3 rotate-3" : "-left-3 -rotate-3"
                  }`}
                >
                  {idea.tag}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Problem() {
  const story = [
    { emoji: "🎲", title: "You guess", text: "The roadmap is a hunch and a loud customer." },
    { emoji: "🛠️", title: "You build for weeks", text: "Late nights, big launch tweet." },
    { emoji: "🦗", title: "Crickets", text: "Nobody needed it. Back to guessing." },
  ];
  return (
    <section className="px-3">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-base-content px-6 py-20 text-base-100 sm:px-12">
        <h2 className="mx-auto max-w-3xl text-center font-display text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
          Most features are built on a <span className="text-accent">hunch</span>.
        </h2>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {story.map((s, i) => (
            <div key={s.title} className="rounded-box border-2 border-base-100/20 p-6">
              <p className="text-sm opacity-50">0{i + 1}</p>
              <p className="mt-3 text-4xl">{s.emoji}</p>
              <p className="mt-3 font-display text-xl font-bold">{s.title}</p>
              <p className="mt-1 opacity-70">{s.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-center text-lg">
          Feedback Box swaps the hunch for <span className="font-hand text-3xl text-secondary">real votes</span>.
        </p>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24">
      <h2 className="text-center font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
        Everything in one tidy box
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-center text-lg opacity-80">
        Collect, prioritise and share. No setup call, no seat pricing, no 40-page docs.
      </p>

      <div className="mt-14 grid gap-5 md:grid-cols-6">
        <Card className="bg-base-100 md:col-span-3" title="Collect ideas anywhere" text="A chat-style widget on your site, plus a public board link you can share anywhere.">
          <div className="mt-5 flex flex-col gap-2">
            <div className="chat chat-start">
              <div className="chat-bubble bg-base-200 text-sm text-base-content">Got an idea or found a bug?</div>
            </div>
            <div className="chat chat-end">
              <div className="chat-bubble bg-base-content text-sm text-base-100">Dark mode for the reports page please!</div>
            </div>
            <div className="chat chat-start">
              <div className="chat-bubble bg-base-200 text-sm text-base-content">Thanks! It&apos;s on the board 🙌</div>
            </div>
          </div>
        </Card>

        <Card className="bg-accent md:col-span-3" title="Let users vote" text="The most wanted ideas float to the top. Your next sprint writes itself.">
          <div className="mt-5 flex flex-col gap-2">
            {[
              ["Team workspaces", 41],
              ["Zapier integration", 18],
              ["Custom fields", 7],
            ].map(([t, v], i) => (
              <div key={t} className="flex items-center gap-3 rounded-2xl border-2 border-base-content bg-base-100 p-2.5">
                <span className="flex-1 font-semibold">{t}</span>
                <VoteBox count={v} active={i === 0} />
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-base-100 md:col-span-2" title="Public roadmap" text="Show what's planned, in progress and shipped.">
          <div className="mt-5 grid grid-cols-3 gap-2 text-xs">
            {[
              ["Planned", ["SSO", "API"]],
              ["Building", ["Exports"]],
              ["Shipped", ["Dark mode", "Tags"]],
            ].map(([col, items]) => (
              <div key={col} className="rounded-xl bg-base-200 p-2">
                <p className="mb-2 font-bold">{col}</p>
                {items.map((it) => (
                  <p key={it} className="mb-1 rounded-lg border border-base-content bg-base-100 px-2 py-1">{it}</p>
                ))}
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-base-content text-base-100 md:col-span-2" title="Your colours" text="Pick a colour so the board feels like yours.">
          <div className="mt-6 flex flex-wrap gap-2">
            {Object.entries(ACCENTS).map(([name, hex]) => (
              <span key={name} className="size-10 rounded-full border-2 border-base-100" style={{ background: hex }} title={name} />
            ))}
          </div>
        </Card>

        <Card className="bg-base-100 md:col-span-2" title="A calm dashboard" text="Trends, top requests and a simple status for every idea.">
          <div className="mt-5 grid grid-cols-2 gap-2">
            {[
              ["Ideas", "128"],
              ["Votes", "1.9k"],
              ["Planned", "12"],
              ["Shipped", "31"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-base-200 p-3">
                <p className="text-xs opacity-60">{k}</p>
                <p className="font-display text-2xl font-extrabold">{v}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}

function Card({ title, text, className = "", children }) {
  return (
    <div className={`rounded-box p-6 sticker ${className}`}>
      <h3 className="font-display text-2xl font-extrabold">{title}</h3>
      <p className="mt-1 opacity-80">{text}</p>
      {children}
    </div>
  );
}

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-4 pb-24">
      <h2 className="text-center font-display text-4xl font-extrabold tracking-tight">Questions?</h2>
      <div className="mt-10 flex flex-col gap-3">
        {faqs.map((f, i) => (
          <div key={f.q} className="collapse collapse-plus rounded-box bg-base-100 sticker-sm">
            <input type="radio" name="faq" defaultChecked={i === 0} aria-label={f.q} />
            <div className="collapse-title font-semibold">{f.q}</div>
            <div className="collapse-content opacity-80">{f.a}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="px-3 pb-16">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-base-100 px-6 py-20 text-center sticker">
        <h2 className="mx-auto max-w-2xl font-display text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">
          Your users already know what to build next.
        </h2>
        <p className="mt-4 text-lg opacity-80">Give them a place to say it.</p>
        <Link href="/signup" className="btn btn-primary btn-lg mt-8 rounded-2xl">
          Create your free board <ArrowRight className="size-5" />
        </Link>
      </div>
    </section>
  );
}
