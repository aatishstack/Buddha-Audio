"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Library, Bookmark, Grid, User } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Library", href: "/library", icon: Library },
  { label: "Bookmarks", href: "/bookmarks", icon: Bookmark },
  { label: "Categories", href: "/categories", icon: Grid },
  { label: "Profile", href: "/profile", icon: User },
];

export const BottomNavigation: React.FC = () => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-parchment/95 backdrop-blur-md border-t border-border-subtle shadow-sm"
    >
      <div className="flex items-center justify-around h-16 px-1 max-w-md mx-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname?.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center flex-1 h-full min-h-[44px] px-1 transition-colors select-none ${
                isActive
                  ? "text-saffron"
                  : "text-charcoal-muted hover:text-charcoal"
              }`}
            >
              <Icon
                size={20}
                className={
                  isActive ? "text-saffron stroke-[2.2]" : "stroke-[1.7]"
                }
              />
              <span
                className={`text-[10px] tracking-tight mt-1 leading-none ${isActive ? "font-semibold" : "font-normal"}`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
