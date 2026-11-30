import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, ChevronUp, Lightbulb, Rocket, Search } from "lucide-react";
import prisma from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { STATUSES, accentColor } from "@/lib/board";
import IdeaRow from "@/components/IdeaRow";

const DAYS = 14;

export default function OverviewPage() {
  return (
    <Suspense fallback={<span className="loading loading-spinner loading-lg" />}>
      <Overview />
    </Suspense>
  );
}

async function Overview() {
  const user = await requireUser();
  const where = { ownerId: user.id };
  const color = accentColor(user.accent);

  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - (DAYS - 1));

  const [total, votes, byStatus, top, lastDays] = await Promise.all([
    prisma.feedback.count({ where }),
    prisma.vote.count({ where: { feedback: where } }),
    prisma.feedback.groupBy({ by: ["status"], where, _count: { _all: true } }),
    prisma.feedback.findMany({
      where: { ...where, status: { notIn: ["DONE", "CLOSED"] } },
      include: { _count: { select: { votes: true } } },
      orderBy: [{ votes: { _count: "desc" } }, { createdAt: "desc" }],
      take: 5,
    }),
    prisma.feedback.findMany({ where: { ...where, createdAt: { gte: start } }, select: { createdAt: true } }),
  ]);

  const counts = Object.fromEntries(byStatus.map((s) => [s.status, s._count._all]));

  const days = Array.from({ length: DAYS }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return { date: d, count: 0 };
  });
  for (const { createdAt } of lastDays) {
    const i = Math.floor((createdAt - start) / 86400000);
    if (days[i]) days[i].count++;
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm opacity-60">{user.boardName}</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight">Overview</h1>
        </div>
        <Link href="/dashboard/inbox?status=REVIEW" className="btn btn-primary btn-sm">
          <Search className="size-4" /> {counts.REVIEW ?? 0} to review
        </Link>
      </div>

      {total === 0 ? (
        <EmptyState />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Stat icon={Lightbulb} label="Ideas" value={total} />
            <Stat icon={ChevronUp} label="Upvotes" value={votes} />
            <Stat icon={Search} label="Under review" value={counts.REVIEW ?? 0} />
            <Stat icon={Rocket} label="Shipped" value={counts.DONE ?? 0} />
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <div className="rounded-box bg-base-100 p-6 sticker-sm lg:col-span-2">
              <h2 className="font-display text-lg font-extrabold">New ideas, last {DAYS} days</h2>
              <TrendChart days={days} color={color} />
            </div>
            <div className="rounded-box bg-base-100 p-6 sticker-sm">
              <h2 className="font-display text-lg font-extrabold">By status</h2>
              <StatusBars counts={counts} total={total} color={color} />
            </div>
          </div>

          <div className="mt-6 rounded-box bg-base-100 sticker-sm">
            <div className="flex items-center justify-between px-6 pt-5">
              <h2 className="font-display text-lg font-extrabold">Most wanted</h2>
              <Link href="/dashboard/inbox" className="btn btn-ghost btn-sm">
                All ideas <ArrowRight className="size-4" />
              </Link>
            </div>
            {top.length ? (
              <ul className="divide-y divide-base-300">
                {top.map((idea) => (
                  <IdeaRow key={idea.id} idea={idea} />
                ))}
              </ul>
            ) : (
              <p className="px-6 py-8 text-sm opacity-60">Everything open has been shipped or declined. Nice.</p>
            )}
          </div>
        </>
      )}
    </>
  );
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="rounded-box bg-base-100 p-5 sticker-sm">
      <div className="flex items-center justify-between text-sm opacity-70">
        {label}
        <Icon className="size-4" />
      </div>
      <p className="mt-2 font-display text-4xl font-extrabold tabular-nums">{value}</p>
    </div>
  );
}

const fmt = new Intl.DateTimeFormat("en", { month: "short", day: "numeric" });

// Single-series bar chart in the board colour; hover shows the exact count.
function TrendChart({ days, color }) {
  const max = Math.max(1, ...days.map((d) => d.count));
  return (
    <figure className="mt-4">
      <ul className="flex h-40 items-end gap-1 border-b-2 border-base-content" aria-label="New ideas per day">
        {days.map((d) => (
          <li key={d.date.toISOString()} className="tooltip flex h-full flex-1 items-end" data-tip={`${fmt.format(d.date)}: ${d.count}`}>
            <span className="sr-only">{`${fmt.format(d.date)}: ${d.count} ideas`}</span>
            <div
              className="w-full rounded-t"
              style={{
                height: d.count ? `${(d.count / max) * 100}%` : "2px",
                background: d.count ? color : "var(--color-base-300)",
              }}
            />
          </li>
        ))}
      </ul>
      <figcaption className="mt-2 flex justify-between text-xs opacity-60">
        <span>{fmt.format(days[0].date)}</span>
        <span>Today</span>
      </figcaption>
    </figure>
  );
}

function StatusBars({ counts, total, color }) {
  return (
    <ul className="mt-4 flex flex-col gap-3">
      {STATUSES.map((s) => {
        const n = counts[s.key] ?? 0;
        return (
          <li key={s.key} className="text-sm">
            <div className="mb-1 flex justify-between">
              <span>{s.label}</span>
              <span className="font-semibold tabular-nums">{n}</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-base-200">
              <div className="h-full rounded-full" style={{ width: `${(n / total) * 100}%`, background: color }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function EmptyState() {
  return (
    <div className="rounded-box bg-base-100 p-12 text-center sticker">
      <p className="text-5xl">💡</p>
      <h2 className="mt-4 font-display text-2xl font-extrabold">No ideas yet</h2>
      <p className="mx-auto mt-2 max-w-md opacity-70">
        Add the widget to your site or share your public board. New ideas and votes will show up here.
      </p>
      <Link href="/dashboard/widget" className="btn btn-primary mt-6">
        Set up the widget <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}
