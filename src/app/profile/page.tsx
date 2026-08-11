"use client";

import * as React from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { useLanguageStore } from "@/stores/useLanguageStore";
import {
  Settings,
  Bookmark,
  Download,
  ChevronRight,
  Globe,
} from "lucide-react";

export default function ProfilePage() {
  const { dictionary } = useLanguageStore();
  const t = dictionary.profile;

  return (
    <AppShell title={t.title}>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Profile User Card */}
        <Card className="p-6 flex items-center gap-5 bg-gradient-to-r from-parchment-subtle to-amber-50/40 border-border-subtle">
          <Avatar
            name="Dhamma Practitioner"
            size="lg"
            alt="Dhamma Practitioner Avatar"
            className="w-14 h-14 text-lg shadow-xs"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-serif font-semibold text-charcoal">
                {t.guestUser}
              </h1>
              <Badge variant="saffron" size="sm">
                Guest Mode
              </Badge>
            </div>
            <p className="text-xs text-charcoal-muted font-mono">
              {t.guestSubtitle}
            </p>
          </div>
        </Card>

        {/* Profile Quick Action Menu */}
        <Card className="divide-y divide-border-subtle p-0 overflow-hidden">
          <Link
            href="/settings"
            className="p-4 flex items-center justify-between gap-4 hover:bg-parchment-subtle transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-saffron-light/60 text-saffron flex items-center justify-center">
                <Settings size={18} />
              </div>
              <div>
                <p className="text-sm font-serif font-medium text-charcoal group-hover:text-saffron transition-colors">
                  {t.settings}
                </p>
                <p className="text-xs text-charcoal-muted">
                  Language, playback speed, downloads
                </p>
              </div>
            </div>
            <ChevronRight
              size={18}
              className="text-stone-400 group-hover:text-saffron transition-colors"
            />
          </Link>

          <Link
            href="/settings"
            className="p-4 flex items-center justify-between gap-4 hover:bg-parchment-subtle transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-amber-100/60 text-amber-800 flex items-center justify-center">
                <Globe size={18} />
              </div>
              <div>
                <p className="text-sm font-serif font-medium text-charcoal group-hover:text-saffron transition-colors">
                  {dictionary.common.language}
                </p>
                <p className="text-xs text-charcoal-muted">
                  English, Hindi, Marathi
                </p>
              </div>
            </div>
            <ChevronRight
              size={18}
              className="text-stone-400 group-hover:text-saffron transition-colors"
            />
          </Link>

          <Link
            href="/bookmarks"
            className="p-4 flex items-center justify-between gap-4 hover:bg-parchment-subtle transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-parchment-subtle text-charcoal flex items-center justify-center border border-border-subtle">
                <Bookmark size={18} />
              </div>
              <div>
                <p className="text-sm font-serif font-medium text-charcoal group-hover:text-saffron transition-colors">
                  {t.bookmarks}
                </p>
                <p className="text-xs text-charcoal-muted">
                  Saved Suttas and Dhamma teachings
                </p>
              </div>
            </div>
            <ChevronRight
              size={18}
              className="text-stone-400 group-hover:text-saffron transition-colors"
            />
          </Link>

          <Link
            href="/settings"
            className="p-4 flex items-center justify-between gap-4 hover:bg-parchment-subtle transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-parchment-subtle text-charcoal flex items-center justify-center border border-border-subtle">
                <Download size={18} />
              </div>
              <div>
                <p className="text-sm font-serif font-medium text-charcoal group-hover:text-saffron transition-colors">
                  {t.downloads}
                </p>
                <p className="text-xs text-charcoal-muted">
                  Offline audio downloads storage
                </p>
              </div>
            </div>
            <ChevronRight
              size={18}
              className="text-stone-400 group-hover:text-saffron transition-colors"
            />
          </Link>
        </Card>
      </div>
    </AppShell>
  );
}
