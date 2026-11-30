import { ChevronUp } from "lucide-react";

// Static vote counter (landing illustrations, dashboard rows).
export default function VoteBox({ count, active = false, className = "" }) {
  return (
    <div
      className={`flex w-12 shrink-0 flex-col items-center rounded-xl border-2 border-base-content py-1 font-bold ${
        active ? "bg-accent" : "bg-base-100"
      } ${className}`}
    >
      <ChevronUp className="size-4" strokeWidth={3} />
      <span className="text-sm tabular-nums">{count}</span>
    </div>
  );
}
