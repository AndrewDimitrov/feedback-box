"use client";

import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <button className="btn btn-ghost btn-sm justify-start" onClick={() => signOut({ callbackUrl: "/" })}>
      <LogOut className="size-4" /> Log out
    </button>
  );
}
