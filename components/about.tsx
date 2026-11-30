import resumeData from "@/data/resume.json";
import type { ResumeData } from "@/types/resume";

const data = resumeData as ResumeData;

export default function About() {
  return (
    <section className="flex w-full flex-col gap-4">
      <h3 className="font-primary text-sm font-semibold text-primary">
        {"//"} About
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
