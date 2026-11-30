import { Globe, LayoutList, Mail, Trash2 } from "lucide-react";
import { deleteFeedback } from "@/app/actions";
import { statusOf } from "@/lib/board";
import { timeAgo } from "@/lib/format";
import StatusSelect from "./StatusSelect";
import VoteBox from "./VoteBox";

// One idea in the dashboard; `manage` adds the status picker and delete button.
export default function IdeaRow({ idea, manage = false }) {
  const status = statusOf(idea.status);
  return (
    <li className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start">
      <div className="flex min-w-0 flex-1 items-start gap-4">
        <VoteBox count={idea._count.votes} />
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{idea.title}</p>
          {idea.details && <p className="mt-1 line-clamp-3 text-sm whitespace-pre-line opacity-75">{idea.details}</p>}
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs opacity-70">
            {!manage && <span className={`badge badge-soft badge-xs ${status.badge}`}>{status.label}</span>}
            <span className="flex items-center gap-1">
              {idea.source === "WIDGET" ? <Globe className="size-3" /> : <LayoutList className="size-3" />}
              {idea.source === "WIDGET" ? "Widget" : "Board"}
            </span>
            {idea.email && (
              <a href={`mailto:${idea.email}`} className="link flex items-center gap-1">
                <Mail className="size-3" />
                {idea.email}
              </a>
            )}
            {idea.pageUrl && (
              <span className="max-w-56 truncate" title={idea.pageUrl}>
                {idea.pageUrl.replace(/^https?:\/\//, "")}
              </span>
            )}
            <span>{timeAgo(idea.createdAt)}</span>
          </div>
        </div>
      </div>

      {manage && (
        <div className="flex items-center gap-2 pl-16 sm:pl-0">
          <StatusSelect id={idea.id} status={idea.status} />
          <form action={deleteFeedback.bind(null, idea.id)}>
            <button className="btn btn-ghost btn-sm btn-square text-error" title="Delete" aria-label="Delete">
              <Trash2 className="size-4" />
            </button>
          </form>
        </div>
      )}
    </li>
  );
}
