import { getLocale } from "@/lib/i18n/server";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getResume } from "@/lib/i18n/resume";

export default async function About() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const data = getResume(locale);

  return (
    <section className="flex w-full flex-col gap-4">
      <h3 className="font-primary text-sm font-semibold text-primary">
        {"//"} {dict.sections.about}
      </h3>
      <div className="flex flex-col gap-5 border border-border bg-card p-6">
        <h4 className="font-primary text-sm font-semibold text-foreground">
          $ whoami
        </h4>
        <p className="font-secondary text-sm leading-relaxed text-muted-foreground">
          {data.summary}
        </p>

      </div>
    </section>
  );
}
