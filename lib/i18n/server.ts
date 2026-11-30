import { cookies, headers } from "next/headers";
import { unstable_rethrow } from "next/navigation";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  isLocale,
  matchAcceptLanguage,
  type Locale,
} from "./config";

/**
 * Resolve the current locale on the server.
 * Priority: explicit cookie choice → Accept-Language → default.
 */
export async function getLocale(): Promise<Locale> {
  try {
    const cookieStore = await cookies();
    const fromCookie = cookieStore.get(LOCALE_COOKIE)?.value;
    if (isLocale(fromCookie)) return fromCookie;

    const headerStore = await headers();
    return matchAcceptLanguage(headerStore.get("accept-language"));
  } catch (error) {
    // Let Next.js internals (dynamic-rendering bailout, etc.) propagate
    unstable_rethrow(error);
    console.error("Failed to resolve locale:", error);
    return DEFAULT_LOCALE;
  }
}
