"use client";

import Link from "next/link";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { NowPlaying } from "@/components/ui/now-playing";
import { ResumeDownload } from "@/components/ui/resume-download";
import { useCommandPalette } from "@/components/command/useCommandPalette";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { useLocale } from "@/components/i18n/LocaleProvider";

export default function Navbar() {
  const { toggle } = useCommandPalette();
  const { dict } = useLocale();

  return (
    <nav className="flex h-16 items-center justify-between px-4 sm:px-10">
      <Link href="/" className="shrink-0 font-primary text-base font-semibold text-primary hover:text-accent transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm">
        $ shu/dev
      </Link>
      <div className="flex min-w-0 items-center gap-2 sm:gap-4">
        <NowPlaying />
        <ResumeDownload />
        <button
          onClick={toggle}
          className="md:hidden flex items-center justify-center h-8 px-2 font-mono text-xs text-fg-muted hover:text-fg border border-border hover:border-border-hover rounded-sm transition-colors duration-[120ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          aria-label={dict.nav.openPalette}
        >
          &gt;_
        </button>
        <LanguageToggle />
        <AnimatedThemeToggler
          className="flex h-8 w-8 items-center justify-center text-foreground transition-colors hover:bg-secondary rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label="Toggle theme"
        />
      </div>
    </nav>
  );
}
