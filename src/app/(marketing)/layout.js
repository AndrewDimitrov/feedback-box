import Link from "next/link";
import { Suspense } from "react";
import Logo from "@/components/Logo";
import { getSession } from "@/lib/auth";

export default function MarketingLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-secondary">
      <header className="sticky top-0 z-30 bg-secondary/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3">
          <div className="flex-1">
            <Logo />
          </div>
          <Link href="/#features" className="btn btn-ghost btn-sm hidden sm:inline-flex">
            Features
          </Link>
          <Link href="/#faq" className="btn btn-ghost btn-sm hidden sm:inline-flex">
            FAQ
          </Link>
          <Suspense fallback={<span className="loading loading-dots loading-sm" />}>
            <AuthLinks />
          </Suspense>
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-base-content text-base-100">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 text-sm sm:flex-row">
          <p className="font-display text-lg font-extrabold">Feedback Box</p>
          <p className="opacity-60">Built for makers who listen.</p>
          <div className="flex gap-4 opacity-80">
            <Link href="/login" className="link link-hover">Log in</Link>
            <Link href="/signup" className="link link-hover">Sign up</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

async function AuthLinks() {
  if (await getSession()) {
    return (
      <Link href="/dashboard" className="btn btn-primary btn-sm">
        Dashboard
      </Link>
    );
  }
  return (
    <>
      <Link href="/login" className="btn btn-ghost btn-sm">
        Log in
      </Link>
      <Link href="/signup" className="btn btn-primary btn-sm">
        Get started
      </Link>
    </>
  );
}
