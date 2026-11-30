import Link from "next/link";
import { Suspense } from "react";
import { Search } from "lucide-react";
import prisma from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { STATUSES } from "@/lib/board";
import IdeaRow from "@/components/IdeaRow";

export const metadata = { title: "Ideas" };

const tabs = [{ key: "ALL", label: "All" }, ...STATUSES];

export default function IdeasPage({ searchParams }) {
  return (
    <>
      <h1 className="mb-6 font-display text-4xl font-extrabold tracking-tight">Ideas</h1>
      <Suspense fallback={<span className="loading loading-spinner loading-lg" />}>
        <IdeasList searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function IdeasList({ searchParams }) {
  const user = await requireUser();
  const params = await searchParams;
  const status = tabs.some((t) => t.key === params.status) ? params.status : "ALL";
  const sort = params.sort === "new" ? "new" : "top";
  const q = String(params.q ?? "").trim();

  const where = {
    ownerId: user.id,
    ...(status !== "ALL" && { status }),
    ...(q && {
      OR: [
        { title: { contains: q, mode: "insensitive" } },
        { details: { contains: q, mode: "insensitive" } },
      ],
    }),
  };

  const [ideas, byStatus] = await Promise.all([
    prisma.feedback.findMany({
      where,
      include: { _count: { select: { votes: true } } },
      orderBy: sort === "new" ? { createdAt: "desc" } : [{ votes: { _count: "desc" } }, { createdAt: "desc" }],
      take: 200,
    }),
    prisma.feedback.groupBy({ by: ["status"], where: { ownerId: user.id }, _count: { _all: true } }),
  ]);
  const counts = Object.fromEntries(byStatus.map((s) => [s.status, s._count._all]));
  counts.ALL = byStatus.reduce((sum, s) => sum + s._count._all, 0);

  const href = (next) => {
    const p = new URLSearchParams({ status, sort, ...(q && { q }), ...next });
    return `/dashboard/inbox?${p}`;
  };

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Link
            key={t.key}
            href={href({ status: t.key })}
            className={`btn btn-sm rounded-full border-2 border-base-content ${status === t.key ? "btn-primary" : "bg-base-100"}`}
          >
            {t.label}
            <span className="tabular-nums opacity-70">{counts[t.key] ?? 0}</span>
          </Link>
        ))}
      </div>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <form className="w-full sm:w-80">
          <input type="hidden" name="status" value={status} />
          <input type="hidden" name="sort" value={sort} />
          <label className="input w-full border-2 border-base-content">
            <Search className="size-4 opacity-50" />
            <input type="search" name="q" defaultValue={q} placeholder="Search ideas" />
          </label>
        </form>
        <div className="join">
          <Link href={href({ sort: "top" })} className={`btn join-item btn-sm ${sort === "top" ? "btn-primary" : "bg-base-100"}`}>
            Most votes
          </Link>
          <Link href={href({ sort: "new" })} className={`btn join-item btn-sm ${sort === "new" ? "btn-primary" : "bg-base-100"}`}>
            Newest
          </Link>
        </div>
      </div>

      <div className="rounded-box bg-base-100 sticker-sm">
        {ideas.length ? (
          <ul className="divide-y divide-base-300">
            {ideas.map((idea) => (
              <IdeaRow key={idea.id} idea={idea} manage />
            ))}
          </ul>
        ) : (
          <p className="py-16 text-center opacity-60">{q ? `Nothing matches “${q}”.` : "Nothing here yet."}</p>
        )}
      </div>
    </>
  );
}
