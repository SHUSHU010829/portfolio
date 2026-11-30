import type { Locale } from "../config";
import { en, type Dictionary } from "./en";
import { zhTW } from "./zh-TW";

const DICTIONARIES: Record<Locale, Dictionary> = {
  en,
  "zh-TW": zhTW,
};

export type { Dictionary };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
