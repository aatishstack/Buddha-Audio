import * as React from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export const HomeFooter: React.FC = () => {
  return (
    <footer className="mt-16 pt-10 pb-8 border-t border-border-subtle bg-parchment-subtle/50 text-charcoal-muted text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand & Mission Statement */}
          <div className="md:col-span-6 space-y-3">
            <Logo size="md" />
            <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed max-w-md">
              Buddha Audio is an open-source Buddhist knowledge and audio
              platform dedicated to making canonical Sutta recitations, Dhamma
              teachings, audiobooks, and guided meditation freely accessible for
              mindful living across all devices.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-2">
            <h5 className="text-xs font-semibold text-charcoal uppercase tracking-wider">
              Explore Platform
            </h5>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link
                  href="/library"
                  className="hover:text-saffron transition-colors"
                >
                  Library Catalog
                </Link>
              </li>
              <li>
                <Link
                  href="/categories"
                  className="hover:text-saffron transition-colors"
                >
                  All Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/articles"
                  className="hover:text-saffron transition-colors"
                >
                  Articles & Teachings
                </Link>
              </li>
              <li>
                <Link
                  href="/bookmarks"
                  className="hover:text-saffron transition-colors"
                >
                  Bookmarks
                </Link>
              </li>
            </ul>
          </div>

          {/* Open Source & Legal */}
          <div className="md:col-span-3 space-y-2">
            <h5 className="text-xs font-semibold text-charcoal uppercase tracking-wider">
              Open Source
            </h5>
            <ul className="space-y-1.5 text-xs">
              <li>
                <a
                  href="https://github.com/aatishstack/Buddha-Audio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-saffron transition-colors"
                >
                  GitHub Repository
                </a>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-saffron transition-colors"
                >
                  About Buddha Audio
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-saffron transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-saffron transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500 font-mono">
          <p>
            © {new Date().getFullYear()} Buddha Audio • Open Source Dhamma
            Platform
          </p>
          <p>Created by Aatish & Pallavi Bhagat</p>
        </div>
      </div>
    </footer>
  );
};
