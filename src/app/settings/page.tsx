"use client";

import * as React from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLanguageStore } from "@/stores/useLanguageStore";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n/config";
import { Language } from "@/lib/i18n/types";
import { Globe, Play, Download, Info, Check, Code2 } from "lucide-react";

export default function SettingsPage() {
  const { language, dictionary, setLanguage } = useLanguageStore();
  const t = dictionary.settings;

  return (
    <AppShell title={t.title}>
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Settings Title Header */}
        <div className="space-y-1">
          <Badge variant="saffron" size="sm">
            {t.general}
          </Badge>
          <h1 className="text-3xl font-serif font-semibold text-charcoal">
            {t.title}
          </h1>
          <p className="text-sm text-charcoal-muted">
            Configure application preferences, UI language, and playback
            settings.
          </p>
        </div>

        {/* Section 1: Application Language Selection */}
        <section className="space-y-3">
          <SectionHeader title={t.language} subtitle={t.selectLanguage} />

          <Card className="divide-y divide-border-subtle p-0 overflow-hidden">
            {SUPPORTED_LANGUAGES.map((lang) => {
              const isSelected = language === lang.code;

              return (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code as Language)}
                  className={`w-full p-4 flex items-center justify-between gap-4 text-left transition-colors select-none ${
                    isSelected ? "bg-amber-100/40" : "hover:bg-parchment-subtle"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-saffron-light/60 text-saffron flex items-center justify-center">
                      <Globe size={18} />
                    </div>
                    <div>
                      <p className="text-base font-serif font-medium text-charcoal">
                        {lang.nativeName}
                      </p>
                      <p className="text-xs text-charcoal-muted font-mono">
                        {lang.name}
                      </p>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="w-6 h-6 rounded-full bg-saffron text-white flex items-center justify-center shrink-0">
                      <Check size={14} />
                    </div>
                  )}
                </button>
              );
            })}
          </Card>
        </section>

        {/* Section 2: Audio Playback Preferences */}
        <section className="space-y-3">
          <SectionHeader
            title={t.playback}
            subtitle="Default audio speed and player behaviors"
          />

          <Card className="divide-y divide-border-subtle p-0 overflow-hidden">
            <div className="p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-100/60 text-amber-800 flex items-center justify-center">
                  <Play size={18} />
                </div>
                <div>
                  <p className="text-sm font-serif font-medium text-charcoal">
                    {t.playbackSpeed}
                  </p>
                  <p className="text-xs text-charcoal-muted font-mono">
                    1.0x Standard
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono text-charcoal-muted px-2.5 py-1 bg-parchment-subtle rounded-md border border-border-subtle">
                1.0x
              </span>
            </div>

            <div className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-serif font-medium text-charcoal">
                  {t.autoPlayNext}
                </p>
                <p className="text-xs text-charcoal-muted">
                  Automatically play subsequent Sutta or chapter
                </p>
              </div>
              <span className="text-xs font-mono text-saffron font-semibold px-2.5 py-1 bg-saffron-light/60 rounded-md">
                On
              </span>
            </div>

            <div className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-serif font-medium text-charcoal">
                  {t.sleepTimer}
                </p>
                <p className="text-xs text-charcoal-muted">
                  Stop audio after specified duration
                </p>
              </div>
              <span className="text-xs font-mono text-charcoal-muted px-2.5 py-1 bg-parchment-subtle rounded-md border border-border-subtle">
                Off
              </span>
            </div>
          </Card>
        </section>

        {/* Section 3: Downloads & Offline Content */}
        <section className="space-y-3">
          <SectionHeader
            title={t.downloads}
            subtitle="Manage offline listening and storage preferences"
          />

          <Card className="divide-y divide-border-subtle p-0 overflow-hidden">
            <div className="p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-100/60 text-amber-800 flex items-center justify-center">
                  <Download size={18} />
                </div>
                <div>
                  <p className="text-sm font-serif font-medium text-charcoal">
                    {t.downloadWifiOnly}
                  </p>
                  <p className="text-xs text-charcoal-muted">
                    Avoid using cellular data for offline downloads
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono text-saffron font-semibold px-2.5 py-1 bg-saffron-light/60 rounded-md">
                On
              </span>
            </div>

            <div className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-serif font-medium text-charcoal">
                  {t.downloadQuality}
                </p>
                <p className="text-xs text-charcoal-muted font-mono">
                  High Quality MP3 (192 kbps)
                </p>
              </div>
              <span className="text-xs font-mono text-charcoal-muted px-2.5 py-1 bg-parchment-subtle rounded-md border border-border-subtle">
                High
              </span>
            </div>
          </Card>
        </section>

        {/* Section 4: About Platform & Open Source */}
        <section className="space-y-3">
          <SectionHeader title={t.about} />

          <Card className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-saffron-light/60 text-saffron flex items-center justify-center shrink-0 mt-0.5">
                <Info size={18} />
              </div>
              <div className="space-y-2">
                <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                  {t.aboutText}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-stone-500">
                  <span className="flex items-center gap-1.5 text-charcoal font-semibold">
                    <Code2 size={15} />
                    <a
                      href="https://github.com/aatishstack/Buddha-Audio"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-saffron underline"
                    >
                      {t.openSource}
                    </a>
                  </span>
                  <span>{t.versionLabel}: v0.1.0</span>
                </div>
                <p className="text-xs font-mono text-stone-500 pt-1">
                  {t.developerAttribution}
                </p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </AppShell>
  );
}
