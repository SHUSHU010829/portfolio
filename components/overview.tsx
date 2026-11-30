"use client";

import { useState, useEffect } from "react";
import type { Basics } from "@/types/resume";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { formatMessage } from "@/lib/i18n/format";

type OverviewProps = {
  /** Localized `basics` block from the resume data */
  basics: Basics;
};

export default function Overview({ basics }: OverviewProps) {
  const { dict } = useLocale();
  const labels = dict.overview;
  const [time, setTime] = useState<string | null>(null);
  const [timeDiff, setTimeDiff] = useState<string | null>(null);

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();

        const timeFormatter = new Intl.DateTimeFormat("en-US", {
          timeZone: basics.locationTimezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        });

        setTime(timeFormatter.format(now));

        const userOffset = -now.getTimezoneOffset() / 60;
        const targetOffset = 8; // UTC+8 for Asia/Taipei
        const diff = targetOffset - userOffset;

        const hours = Math.abs(diff);
        if (diff === 0) {
          setTimeDiff(labels.sameTime);
        } else if (diff > 0) {
          setTimeDiff(formatMessage(labels.ahead, { hours }));
        } else {
          setTimeDiff(formatMessage(labels.behind, { hours }));
        }
      } catch (error) {
        console.error("Failed to update time:", error);
        setTime("--:--:--");
        setTimeDiff("");
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [basics.locationTimezone, labels]);

  return (
    <section className="flex w-full flex-col gap-4">
      <h3 className="font-primary text-sm font-semibold text-primary">
        {"//"} {dict.sections.overview}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border border-border shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
        <div className="flex min-w-0 flex-col gap-6 border-r border-border bg-card p-4 sm:p-8">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-primary text-[10px] uppercase tracking-wide text-muted-foreground">
              {labels.position}
            </span>
            <span className="font-secondary text-sm font-bold text-foreground break-words">
              {basics.title}
            </span>
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-primary text-[10px] uppercase tracking-wide text-muted-foreground">
              {labels.location}
            </span>
            <span className="font-secondary text-sm font-bold text-foreground break-words">
              {basics.location}
            </span>
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-primary text-[10px] uppercase tracking-wide text-muted-foreground">
              {labels.portfolio}
            </span>
            <span className="font-secondary text-sm font-bold text-primary break-all">
              {basics.portfolio}
            </span>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-6 bg-card p-4 sm:p-8">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-primary text-[10px] uppercase tracking-wide text-muted-foreground">
              {labels.email}
            </span>
            <span className="font-secondary text-sm font-bold text-foreground break-all">
              {basics.email}
            </span>
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-primary text-[10px] uppercase tracking-wide text-muted-foreground">
              {labels.localTime}
            </span>
            <div className="flex min-w-0 items-center gap-2">
              <span className="font-secondary text-sm font-bold text-foreground shrink-0">
                {time || "--:--:--"}
              </span>
              {timeDiff && (
                <span className="font-primary text-xs text-muted-foreground shrink-0">
                  {timeDiff}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
