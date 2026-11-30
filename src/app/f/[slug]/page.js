import Link from "next/link";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { ChevronUp } from "lucide-react";
import prisma from "@/lib/prisma";
import { accentColor, accentInk, statusOf } from "@/lib/board";
import { timeAgo } from "@/lib/format";
import SuggestForm from "@/components/SuggestForm";
import VoteButton from "@/components/VoteButton";

const ROADMAP = ["PLANNED", "IN_PROGRESS", "DONE"];

export default function PublicBoardPage({ params, searchParams }) {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-screen place-items-center">
          <span className="loading loading-spinner loading-lg" />
        </div>
      }
    >
      <Board params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function Board({ params, searchParams }) {
  const { slug } = await params;
  const { view = "ideas", sort = "top" } = await searchParams;
  const board = await prisma.user.findUnique({
    where: { slug },
    select: { id: true, boardName: true, accent: true },
  });
  if (!board) notFound();

  const voter = (await cookies()).get("fb_voter")?.value ?? "";
  const ideas = await prisma.feedback.findMany({
    where: {
      ownerId: board.id,
      status: view === "roadmap" ? { in: ROADMAP } : { not: "CLOSED" },
    },
    include: {
      _count: { select: { votes: true } },
      votes: { where: { voterId: voter }, select: { id: true } },
    },
    orderBy: sort === "new" ? { createdAt: "desc" } : [{ votes: { _count: "desc" } }, { createdAt: "desc" }],
    take: 200,
  });

  const base = `/f/${slug}`;
  const tab = (active) =>
    `btn btn-sm rounded-full border-2 ${active ? "border-base-content bg-base-100 text-base-content" : "btn-ghost border-transparent"}`;

  return (
    <div
      className="min-h-screen bg-base-200"
      style={{ "--board": accentColor(board.accent), "--board-ink": accentInk(board.accent) }}
    >
      <header style={{ background: "var(--board)", color: "var(--board-ink)" }}>
        <div className="mx-auto max-w-5xl px-4 pt-12 pb-8">
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{board.boardName}</h1>
          <p className="mt-2 opacity-85">Share your ideas and vote on what we build next.</p>
          <nav className="mt-6 flex gap-2">
            <Link href={base} className={tab(view !== "roadmap")}>Ideas</Link>
            <Link href={`${base}?view=roadmap`} className={tab(view === "roadmap")}>Roadmap</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        {view === "roadmap" ? (
          <Roadmap ideas={ideas} />
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[320px_1fr]">
            <aside className="rounded-box bg-base-100 p-5 sticker lg:sticky lg:top-6">
              <SuggestForm slug={slug} />
            </aside>

            <section>
              <div className="mb-4 flex items-center justify-between">
                <p className="font-semibold">{ideas.length} ideas</p>
                <div className="join">
                  <Link href={base} className={`btn join-item btn-sm ${sort !== "new" ? "btn-primary" : "bg-base-100"}`}>Top</Link>
                  <Link href={`${base}?sort=new`} className={`btn join-item btn-sm ${sort === "new" ? "btn-primary" : "bg-base-100"}`}>New</Link>
                </div>
              </div>

              {ideas.length ? (
                <ul className="flex flex-col gap-3">
                  {ideas.map((idea) => {
                    const status = statusOf(idea.status);
                    return (
                      <li key={idea.id} className="flex items-start gap-4 rounded-box bg-base-100 p-4 sticker-sm">
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold">{idea.title}</p>
                          {idea.details && (
                            <p className="mt-1 line-clamp-3 text-sm whitespace-pre-line opacity-75">{idea.details}</p>
                          )}
                          <div className="mt-2 flex items-center gap-2 text-xs opacity-70">
                            {idea.status !== "REVIEW" && (
                              <span className={`badge badge-soft badge-xs ${status.badge}`}>{status.label}</span>
                            )}
                            <span>{timeAgo(idea.createdAt)}</span>
                          </div>
                        </div>
                        <VoteButton id={idea.id} count={idea._count.votes} voted={idea.votes.length > 0} />
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="rounded-box bg-base-100 p-10 text-center sticker-sm">
                  <p className="text-3xl">💡</p>
                  <p className="mt-2 font-semibold">No ideas yet</p>
                  <p className="text-sm opacity-70">Be the first to suggest something.</p>
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      <footer className="pb-10 text-center text-sm opacity-60">
        <Link href="/" className="link link-hover">Powered by Feedback Box</Link>
      </footer>
    </div>
  );
}

function Roadmap({ ideas }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {ROADMAP.map((key) => {
        const items = ideas.filter((i) => i.status === key);
        return (
          <section key={key} className="rounded-box bg-base-100 p-4 sticker-sm">
            <h2 className="mb-3 flex items-center justify-between font-display text-lg font-extrabold">
              {statusOf(key).label}
              <span className="badge badge-sm">{items.length}</span>
            </h2>
            <ul className="flex flex-col gap-2">
              {items.map((i) => (
                <li key={i.id} className="flex items-center gap-3 rounded-xl border-2 border-base-content p-3">
                  <span className="min-w-0 flex-1 text-sm font-medium">{i.title}</span>
                  <span className="flex items-center text-xs font-bold tabular-nums">
                    <ChevronUp className="size-3.5" strokeWidth={3} />
                    {i._count.votes}
                  </span>
                </li>
              ))}
              {!items.length && <li className="py-6 text-center text-sm opacity-50">Nothing here yet</li>}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
