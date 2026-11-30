import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { TerminalPrompt } from '@/components/terminal/TerminalPrompt'
import { Toolbox } from './Toolbox'
import { Timeline } from './Timeline'
import { getLocale } from '@/lib/i18n/server'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { formatMessage } from '@/lib/i18n/format'

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = getDictionary(await getLocale())

  return {
    title: 'About',
    description: meta.about.description,
    openGraph: {
      title: '$ whoami — shu/dev',
      description: meta.about.ogDescription,
    },
  }
}

const NOW_UPDATED = '2026-04-23'

export default async function AboutPage() {
  const { about } = getDictionary(await getLocale())
  const { headings, sectionLabels } = about

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <Navbar />
      <main className="flex flex-col gap-14 px-10 pb-10 pt-10">
        <TerminalPrompt className="text-sm text-fg-muted">
          {about.prompt}
        </TerminalPrompt>

        {/* Story */}
        <section aria-label={sectionLabels.story} className="flex flex-col gap-5">
          <h2 className="font-mono text-xs text-fg-subtle">{headings.story}</h2>

          <div className="flex flex-col gap-4 font-mono text-sm leading-relaxed text-fg-muted">
            {about.story.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              {about.storySideProject.before}
              <Link href="/work/dailyval" className="text-accent hover:text-accent-hover transition-colors duration-fast">
                {about.storySideProject.link}
              </Link>
              {about.storySideProject.after}
            </p>
          </div>
        </section>

        {/* Now */}
        <section aria-label={sectionLabels.now} className="flex flex-col gap-4">
          <h2 className="font-mono text-xs text-fg-subtle">{headings.now}</h2>
          <p className="font-mono text-xs text-fg-subtle">
            {formatMessage(about.nowUpdated, { date: NOW_UPDATED })}
          </p>
          <ul className="flex flex-col gap-2 font-mono text-sm text-fg-muted">
            {about.now.map(item => (
              <li key={item} className="flex gap-2">
                <span className="text-accent shrink-0">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* How I Work */}
        <section aria-label={sectionLabels.howIWork} className="flex flex-col gap-4">
          <h2 className="font-mono text-xs text-fg-subtle">{headings.howIWork}</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {about.howIWork.map(({ label, desc }) => (
              <div key={label} className="flex flex-col gap-2 border border-border p-4">
                <span className="font-mono text-xs font-semibold text-accent">{label}</span>
                <span className="font-mono text-xs text-fg-muted leading-relaxed">{desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Toolbox */}
        <section id="toolbox" aria-label={sectionLabels.toolbox} className="flex flex-col gap-4">
          <h2 className="font-mono text-xs text-fg-subtle">{headings.toolbox}</h2>
          <Toolbox />
        </section>

        {/* Beyond Code */}
        <section aria-label={sectionLabels.beyondCode} className="flex flex-col gap-4">
          <h2 className="font-mono text-xs text-fg-subtle">{headings.beyondCode}</h2>
          <div className="flex flex-col gap-2 font-mono text-sm text-fg-muted">
            {about.beyondCode.map(({ icon, text }) => (
              <p key={text}>
                <span className="mr-2">{icon}</span>
                {text}
              </p>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section aria-label={sectionLabels.timeline} className="flex flex-col gap-6">
          <h2 className="font-mono text-xs text-fg-subtle">{headings.timeline}</h2>
          <Timeline />
        </section>

        {/* Links */}
        <section aria-label={sectionLabels.seeAlso} className="flex flex-col gap-3 border-t border-border pt-6">
          <p className="font-mono text-xs text-fg-subtle">{headings.seeAlso}</p>
          <div className="flex flex-wrap gap-4 font-mono text-sm">
            <Link href="/work" className="text-fg-muted hover:text-accent transition-colors duration-fast">
              → /work
            </Link>
            <Link href="/play" className="text-fg-muted hover:text-accent transition-colors duration-fast">
              → /play
            </Link>
            <Link href="/stream" className="text-fg-muted hover:text-accent transition-colors duration-fast">
              → /stream
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
