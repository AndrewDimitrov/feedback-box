import Link from "next/link";
import { ChevronUp } from "lucide-react";

export default function Logo({ href = "/" }) {
  return (
    <Link href={href} className="flex items-center gap-2 font-display text-xl font-extrabold tracking-tight">
      <span className="grid size-8 place-items-center rounded-lg bg-base-content text-base-100">
        <ChevronUp className="size-5" strokeWidth={3} />
      </span>
      Feedback Box
    </Link>
  );
}
