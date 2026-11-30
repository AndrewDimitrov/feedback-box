import { Suspense } from "react";
import { ExternalLink, Menu } from "lucide-react";
import Logo from "@/components/Logo";
import SidebarNav from "@/components/SidebarNav";
import SignOutButton from "@/components/SignOutButton";
import { getSession } from "@/lib/auth";
import prisma from "@/lib/prisma";

export const metadata = { title: "Dashboard" };

export default function DashboardLayout({ children }) {
  return (
    <div className="drawer lg:drawer-open">
      <input id="dash-drawer" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content flex min-h-screen flex-col bg-base-200">
        <div className="navbar border-b-2 border-base-content bg-base-100 lg:hidden">
          <label htmlFor="dash-drawer" className="btn btn-square btn-ghost" aria-label="Open menu">
            <Menu className="size-5" />
          </label>
          <Logo href="/dashboard" />
        </div>
        <div className="mx-auto w-full max-w-6xl p-4 sm:p-8">{children}</div>
      </div>

      <div className="drawer-side z-40">
        <label htmlFor="dash-drawer" aria-label="Close menu" className="drawer-overlay" />
        <aside className="flex min-h-full w-64 flex-col gap-6 border-r-2 border-base-content bg-secondary p-4">
          <div className="px-2 pt-2">
            <Logo href="/dashboard" />
          </div>
          <SidebarNav />
          <div className="mt-auto">
            <Suspense fallback={null}>
              <Account />
            </Suspense>
          </div>
        </aside>
      </div>
    </div>
  );
}

async function Account() {
  const session = await getSession();
  if (!session) return null;
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { boardName: true, slug: true, email: true },
  });
  if (!user) return null;
  return (
    <div className="flex flex-col gap-2 rounded-box bg-base-100 p-3 sticker-sm">
      <p className="truncate font-semibold">{user.boardName}</p>
      <p className="-mt-2 truncate text-xs opacity-60" title={user.email}>
        {user.email}
      </p>
      <a href={`/f/${user.slug}`} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
        View public board <ExternalLink className="size-3.5" />
      </a>
      <SignOutButton />
    </div>
  );
}
