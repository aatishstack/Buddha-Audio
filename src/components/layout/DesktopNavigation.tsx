"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Library, Bookmark, Grid, User, BookOpen } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Library", href: "/library", icon: Library },
  { label: "Bookmarks", href: "/bookmarks", icon: Bookmark },
  { label: "Categories", href: "/categories", icon: Grid },
  { label: "Articles", href: "/articles", icon: BookOpen },
  { label: "Profile", href: "/profile", icon: User },
];

export const DesktopNavigation: React.FC = () => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Desktop navigation"
      className="hidden sm:flex items-center gap-1 bg-parchment-subtle/80 p-1.5 rounded-2xl border border-border-subtle"
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive =
          pathname === item.href ||
          (item.href !== "/" && pathname?.startsWith(item.href));

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all select-none ${
              isActive
                ? "bg-parchment text-saffron shadow-xs border border-amber-200/40 font-semibold"
                : "text-charcoal-muted hover:text-charcoal hover:bg-stone-200/50"
            }`}
          >
            <Icon size={18} className={isActive ? "text-saffron" : ""} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
