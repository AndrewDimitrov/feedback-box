import { Suspense } from "react";
import { headers } from "next/headers";
import { ExternalLink, Globe, Link as LinkIcon } from "lucide-react";
import { requireUser } from "@/lib/auth";
import CopyButton from "@/components/CopyButton";
import WidgetPreview from "@/components/WidgetPreview";

export const metadata = { title: "Widget & link" };

export default function WidgetPage() {
  return (
    <>
      <h1 className="mb-6 font-display text-4xl font-extrabold tracking-tight">Widget & link</h1>
      <Suspense fallback={<span className="loading loading-spinner loading-lg" />}>
        <WidgetSetup />
      </Suspense>
    </>
  );
}

async function WidgetSetup() {
  const user = await requireUser();
  const h = await headers();
  const host = h.get("host");
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${proto}://${host}`;

  const snippet = `<script src="${origin}/widget.js" data-board="${user.slug}" async></script>`;
  const link = `${origin}/f/${user.slug}`;

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-box bg-base-100 sticker-sm">
        <div className="card-body">
          <h2 className="card-title">
            <Globe className="size-5 text-primary" /> Website widget
          </h2>
          <p className="text-base-content/70">
            Paste this into your website&apos;s HTML, just before <code className="font-mono">&lt;/body&gt;</code>. A
            feedback button appears in the bottom-right corner. New ideas land on your board.
          </p>
          <div className="relative mt-2 rounded-box bg-neutral p-4 pr-24 font-mono text-sm break-all text-neutral-content">
            {snippet}
            <CopyButton text={snippet} className="absolute top-3 right-3" />
          </div>
          <div role="alert" className="alert alert-info alert-soft mt-2">
            <span>
              <b>Try it now:</b> the widget is live on this page. Click <b>💡 Feedback</b> in the bottom-right
              corner and post a test idea.
            </span>
          </div>
          <details className="mt-2 text-sm">
            <summary className="cursor-pointer text-base-content/70">Customize colour and label</summary>
            <p className="mt-2 text-base-content/70">
              Change your board colour in Settings, or override it with <code className="font-mono">data-color=&quot;#0ea5e9&quot;</code>. Change the button text with{" "}
              <code className="font-mono">data-label=&quot;Send feedback&quot;</code>.
            </p>
          </details>
        </div>
      </div>

      <div className="rounded-box bg-base-100 sticker-sm">
        <div className="card-body">
          <h2 className="card-title">
            <LinkIcon className="size-5 text-primary" /> Shareable link
          </h2>
          <p className="text-base-content/70">Your public board: people can suggest ideas, upvote, and see your roadmap.</p>
          <div className="join mt-2 w-full">
            <input className="input join-item w-full font-mono text-sm" value={link} readOnly aria-label="Feedback link" />
            <CopyButton text={link} className="join-item h-auto" />
            <a href={link} target="_blank" rel="noreferrer" className="btn btn-sm join-item h-auto" aria-label="Open">
              <ExternalLink className="size-4" />
            </a>
          </div>
        </div>
      </div>

      <WidgetPreview board={user.slug} />
    </div>
  );
}
