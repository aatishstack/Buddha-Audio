"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguageStore } from "@/stores/useLanguageStore";

export const DesktopNavigation: React.FC = () => {
  const pathname = usePathname();
  const { dictionary } = useLanguageStore();
  const t = dictionary.common;

  const NAV_ITEMS = [
    { label: t.home, href: "/" },
    { label: t.library, href: "/library" },
    { label: t.bookmarks, href: "/bookmarks" },
    { label: t.categories, href: "/categories" },
    { label: t.articles, href: "/articles" },
  ];

  return (
    <nav
      aria-label="Desktop main navigation"
      className="hidden md:flex items-center gap-6"
    >
      {NAV_ITEMS.map((item) => {
        const isActive =
          pathname === item.href ||
          (item.href !== "/" && pathname?.startsWith(item.href));

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`text-sm font-medium transition-colors relative py-1 select-none ${
              isActive
                ? "text-charcoal font-semibold"
                : "text-charcoal-muted hover:text-charcoal"
            }`}
          >
            {item.label}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-saffron rounded-full" />
            )}
          </Link>
        );
      })}
    </nav>
  );
};
