"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Lightbulb, Puzzle, Settings } from "lucide-react";

const items = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/inbox", label: "Ideas", icon: Lightbulb },
  { href: "/dashboard/widget", label: "Widget & link", icon: Puzzle },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function SidebarNav() {
  const pathname = usePathname();

  // Close the mobile drawer after picking a page.
  const closeDrawer = () => {
    const toggle = document.getElementById("dash-drawer");
    if (toggle) toggle.checked = false;
  };

  return (
    <ul className="menu w-full gap-1 p-0">
      {items.map(({ href, label, icon: Icon }) => {
        const active = href === "/dashboard" ? pathname === href : pathname.startsWith(href);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={closeDrawer}
              className={`font-semibold ${active ? "bg-base-100 sticker-sm" : "hover:bg-base-100/60"}`}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
