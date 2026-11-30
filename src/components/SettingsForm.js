"use client";

import { useActionState } from "react";
import { updateSettings } from "@/app/actions";
import { ACCENTS } from "@/lib/board";

export default function SettingsForm({ boardName, slug, accent }) {
  const [state, formAction, pending] = useActionState(updateSettings, {});

  return (
    <form action={formAction} className="flex max-w-md flex-col gap-1">
      <fieldset className="fieldset">
        <legend className="fieldset-legend">Product name</legend>
        <input name="boardName" className="input w-full border-2 border-base-content" defaultValue={boardName} maxLength={60} required />
        <p className="label">Shown on your public board and in the widget.</p>
      </fieldset>

      <fieldset className="fieldset">
        <legend className="fieldset-legend">Link name</legend>
        <label className="input w-full border-2 border-base-content">
          <span className="opacity-50">/f/</span>
          <input name="slug" defaultValue={slug} maxLength={40} pattern="[a-z0-9-]{3,40}" required />
        </label>
        <p className="label">Changing this breaks old links and widget snippets.</p>
      </fieldset>

      <fieldset className="fieldset">
        <legend className="fieldset-legend">Board colour</legend>
        <div className="flex flex-wrap gap-3">
          {Object.entries(ACCENTS).map(([name, hex]) => (
            <label key={name} className="cursor-pointer" title={name}>
              <input type="radio" name="accent" value={name} defaultChecked={name === accent} className="peer sr-only" />
              <span
                className="block size-10 rounded-full border-2 border-base-content ring-offset-2 ring-offset-base-100 peer-checked:ring-2 peer-checked:ring-base-content peer-focus-visible:ring-2"
                style={{ background: hex }}
              />
              <span className="sr-only">{name}</span>
            </label>
          ))}
        </div>
        <p className="label">Used on your public board and the widget.</p>
      </fieldset>

      {state.error && <p className="text-sm text-error">{state.error}</p>}
      {state.ok && <p className="text-sm text-success">Saved.</p>}

      <button className="btn btn-primary mt-3 w-fit" disabled={pending}>
        {pending && <span className="loading loading-spinner loading-sm" />}
        Save changes
      </button>
    </form>
  );
}
