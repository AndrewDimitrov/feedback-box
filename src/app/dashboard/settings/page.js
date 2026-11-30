import { Suspense } from "react";
import { requireUser } from "@/lib/auth";
import SettingsForm from "@/components/SettingsForm";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <>
      <h1 className="mb-6 font-display text-4xl font-extrabold tracking-tight">Settings</h1>
      <Suspense fallback={<span className="loading loading-spinner loading-lg" />}>
        <Settings />
      </Suspense>
    </>
  );
}

async function Settings() {
  const user = await requireUser();
  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-box bg-base-100 sticker-sm">
        <div className="card-body">
          <h2 className="card-title">Board</h2>
          <SettingsForm boardName={user.boardName} slug={user.slug} accent={user.accent} />
        </div>
      </div>
      <div className="rounded-box bg-base-100 sticker-sm">
        <div className="card-body">
          <h2 className="card-title">Account</h2>
          <p className="text-base-content/70">
            Signed in as <b>{user.email}</b>
          </p>
        </div>
      </div>
    </div>
  );
}
