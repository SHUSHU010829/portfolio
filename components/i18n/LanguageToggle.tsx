"use client";

import { cn } from "@/lib/utils";
import { useLocale } from "./LocaleProvider";
import { useSwitchLocale } from "./useSwitchLocale";

type LanguageToggleProps = {
  /** Custom className */
  className?: string;
};

/**
 * Two-state language switch rendered as `EN / 中`.
 * The active locale is highlighted; the whole control is one button.
 */
export function LanguageToggle({ className }: LanguageToggleProps) {
  const { dict } = useLocale();
  const { locale, isPending, toggleLocale } = useSwitchLocale();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      disabled={isPending}
      aria-label={dict.language.switchTo}
      className={cn(
        "flex h-8 shrink-0 items-center gap-1",
        "rounded-sm border border-border px-2",
        "font-mono text-xs",
        "text-fg-subtle hover:border-border-hover",
        "disabled:opacity-60",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
        "active:scale-[0.98]",
        "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out-expo)]",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(locale === "en" ? "text-accent" : "text-fg-muted")}
      >
        {dict.language.short.en}
      </span>
      <span aria-hidden="true">/</span>
      <span
        aria-hidden="true"
        className={cn(locale === "zh-TW" ? "text-accent" : "text-fg-muted")}
      >
        {dict.language.short["zh-TW"]}
      </span>
    </button>
  );
}
