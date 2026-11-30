"use client";

import { useState, useTransition } from "react";
import { ChevronUp } from "lucide-react";
import { toggleVote } from "@/app/actions";

// Optimistic upvote toggle; colours come from the board's --board / --board-ink vars.
export default function VoteButton({ id, count, voted }) {
  const [state, setState] = useState({ count, voted });
  const [, startTransition] = useTransition();

  function onClick() {
    setState((s) => ({ count: s.count + (s.voted ? -1 : 1), voted: !s.voted }));
    startTransition(() => toggleVote(id));
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={state.voted}
      aria-label={state.voted ? "Remove upvote" : "Upvote"}
      className="flex w-14 shrink-0 cursor-pointer flex-col items-center rounded-xl border-2 border-base-content bg-base-100 py-1.5 font-bold transition hover:-translate-y-0.5"
      style={state.voted ? { background: "var(--board)", color: "var(--board-ink)" } : undefined}
    >
      <ChevronUp className="size-5" strokeWidth={3} />
      <span className="text-sm tabular-nums">{state.count}</span>
    </button>
  );
}
