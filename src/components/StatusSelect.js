"use client";

import { useTransition } from "react";
import { updateStatus } from "@/app/actions";
import { STATUSES } from "@/lib/board";

export default function StatusSelect({ id, status }) {
  const [pending, startTransition] = useTransition();
  return (
    <select
      aria-label="Status"
      className="select select-sm w-36 border-2 border-base-content"
      defaultValue={status}
      disabled={pending}
      onChange={(e) => {
        const value = e.target.value;
        startTransition(() => updateStatus(id, value));
      }}
    >
      {STATUSES.map((s) => (
        <option key={s.key} value={s.key}>
          {s.label}
        </option>
      ))}
    </select>
  );
}
