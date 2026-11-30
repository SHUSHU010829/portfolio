"use client";

import { useCallback, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  type Locale,
} from "@/lib/i18n/config";
import { useLocale } from "./LocaleProvider";

/**
 * Persist a locale choice in a cookie, then re-render Server Components
 * via `router.refresh()` — no full reload, client state is preserved.
 */
export function useSwitchLocale() {
  const router = useRouter();
  const { locale } = useLocale();
  const [isPending, startTransition] = useTransition();

  const switchLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      try {
        document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
        // Update immediately for screen readers / fonts; server render confirms it
        document.documentElement.lang = next;
      } catch (error) {
        console.error("Failed to persist locale:", error);
        return;
      }
      startTransition(() => router.refresh());
    },
    [locale, router]
  );

  const toggleLocale = useCallback(
    () => switchLocale(locale === "en" ? "zh-TW" : "en"),
    [locale, switchLocale]
  );

  return { locale, isPending, switchLocale, toggleLocale };
}
