import resumeEn from "@/data/resume.json";
import resumeZhTW from "@/data/resume.zh-TW.json";
import type { ResumeData } from "@/types/resume";
import type { Locale } from "./config";

/**
 * `resume.json` stays the English source of truth (the Typst PDF reads it);
 * `resume.zh-TW.json` mirrors its shape with translated copy.
 */
const RESUMES: Record<Locale, ResumeData> = {
  en: resumeEn as ResumeData,
  "zh-TW": resumeZhTW as ResumeData,
};

export function getResume(locale: Locale): ResumeData {
  return RESUMES[locale];
}
