"use client";

import { useActionState } from "react";
import { submitIdea } from "@/app/actions";

export default function SuggestForm({ slug }) {
  const [state, formAction, pending] = useActionState(submitIdea, {});

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <input type="hidden" name="slug" value={slug} />
      <h2 className="font-display text-xl font-extrabold">Suggest an idea</h2>
      <input
        name="title"
        className="input w-full border-2 border-base-content"
        placeholder="Short, descriptive title"
        maxLength={140}
        required
      />
      <textarea
        name="details"
        className="textarea w-full border-2 border-base-content"
        rows={4}
        placeholder="Any details? Why would it help you?"
        maxLength={2000}
      />
      <input
        name="email"
        type="email"
        className="input w-full border-2 border-base-content"
        placeholder="Email (optional, for updates)"
        maxLength={120}
      />

      {state.error && <p className="text-sm text-error">{state.error}</p>}
      {state.ok && <p className="text-sm font-medium text-success">Thanks! Your idea is on the board.</p>}

      <button
        className="btn border-2 border-base-content"
        style={{ background: "var(--board)", color: "var(--board-ink)" }}
        disabled={pending}
      >
        {pending ? <span className="loading loading-spinner loading-sm" /> : "Post idea"}
      </button>
    </form>
  );
}
