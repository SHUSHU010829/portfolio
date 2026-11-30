'use client'

import { Code, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'motion/react'
import type { ExperienceEntry } from '@/types/resume'
import { formatDateRangeCompact } from '@/types/resume'
import { useLocale } from '@/components/i18n/LocaleProvider'
import { formatMessage } from '@/lib/i18n/format'

type ExperienceProps = {
  /** Localized experience entries from the resume data */
  experiences: ExperienceEntry[]
}

export default function Experience({ experiences }: ExperienceProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)
  const { dict } = useLocale()

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx)
  }

  return (
    <section className="flex w-full flex-col gap-6">
      <h3 className="font-mono text-sm font-semibold text-accent">
        {'// '}{dict.sections.experience}
      </h3>
      <div className="flex flex-col gap-4">
        {experiences.map((exp, idx) => (
          <ExperienceCard
            key={exp.id}
            exp={exp}
            isExpanded={expandedIndex === idx}
            onToggle={() => toggleExpand(idx)}
          />
        ))}
      </div>
    </section>
  )
}

function ExperienceCard({
  exp,
  isExpanded,
  onToggle,
}: {
  exp: ExperienceEntry
  isExpanded: boolean
  onToggle: () => void
}) {
  const { locale, dict } = useLocale()
  // Lead with the name in the reader's language, e.g. "友信創新 Relianz"
  const displayCompany = exp.companyZh
    ? locale === 'zh-TW'
      ? `${exp.companyZh} ${exp.company}`
      : `${exp.company} ${exp.companyZh}`
    : exp.company

  return (
    <div className="flex flex-col gap-4 border border-border bg-bg-elevated p-6">
      {/* Company name row */}
      <div className="flex min-w-0 items-center gap-3">
        {exp.logo && (
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-bg-elevated border border-border p-1">
            <Image
              src={exp.logo}
              alt={formatMessage(dict.experience.logoAlt, { company: exp.company })}
              width={24}
              height={24}
              loading="lazy"
              className="object-contain"
            />
          </div>
        )}
        {exp.companyUrl ? (
          <Link
            href={exp.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-0 font-mono font-semibold text-fg transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm break-words"
          >
            {displayCompany}
          </Link>
        ) : (
          <span className="min-w-0 font-mono font-semibold text-fg break-words">
            {displayCompany}
          </span>
        )}
        {exp.showStatus && !exp.endDate && (
          <div className="status-glow h-2 w-2 flex-shrink-0 rounded-full bg-status-indicator" />
        )}
      </div>

      {/* Job title row */}
      <div className="flex min-w-0 items-start gap-3">
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-bg-overlay">
          <Code className="h-4 w-4 text-fg-muted" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h5 className="font-mono text-sm font-semibold text-fg break-words">
            {exp.role}
          </h5>
          <div className="flex min-w-0 items-center gap-2 font-mono text-sm text-fg-muted">
            <span className="shrink-0">{exp.employmentType}</span>
            <span className="shrink-0">|</span>
            <span className="shrink-0">
              {formatDateRangeCompact(
                exp.startDate,
                exp.endDate,
                dict.experience.present
              )}
            </span>
          </div>
        </div>
        <button
          onClick={onToggle}
          className="flex-shrink-0 cursor-pointer text-fg-muted transition-colors duration-fast hover:text-fg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm"
          aria-expanded={isExpanded}
          aria-label={dict.experience.toggleDetails}
        >
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.16, ease: [0.25, 1, 0.5, 1] }}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.div>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.16, ease: [0.25, 1, 0.5, 1] }}
            className="overflow-hidden"
          >
            <div className="ml-[44px] flex flex-col gap-3 border-l-2 border-accent pl-4">
              {exp.subtitle && (
                <p className="font-mono text-sm italic text-fg-muted">
                  {exp.subtitle}
                </p>
              )}
              {exp.highlights.map((highlight, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                  <p className="font-mono text-sm text-fg-muted">{highlight}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="ml-[44px] flex flex-wrap gap-2">
        {exp.technologies.map(tech => (
          <span
            key={tech}
            className="rounded-full border border-border bg-bg-overlay px-3 py-1.5 font-mono text-xs text-fg"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}
