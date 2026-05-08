import Link from 'next/link'

type ProjectRow = {
  name: string
  date: string
  tag: string
  description: string
  href: string
}

const PROJECTS: ProjectRow[] = [
  {
    name: 'design-system-relianz',
    date: '2024',
    tag: 'React',
    description: 'Dual-brand component library for FinTech',
    href: '/work/relianz',
  },
  {
    name: 'dailyval-social',
    date: '2025',
    tag: 'Next.js',
    description: 'Valorant community app on CloudKit',
    href: '/work/dailyval',
  },
  {
    name: 'softmobile-internship',
    date: '2022',
    tag: 'React Native',
    description: 'Mobile dev internship at telecom company',
    href: '/work/softmobile',
  },
  {
    name: 'vinyl-component',
    date: '2024',
    tag: 'CSS',
    description: 'Pure CSS spinning vinyl record',
    href: '/play/vinyl',
  },
  {
    name: 'discord-valorant-bot',
    date: '2023',
    tag: 'Node.js',
    description: 'Rank tracking slash-command bot',
    href: '/play/discord-bot',
  },
  {
    name: 'css-overlay',
    date: '2024',
    tag: 'CSS',
    description: 'Backdrop blur compositing exploration',
    href: '/play/overlay',
  },
]

const PERMS = 'drwxr-xr-x'

export default function Projects() {
  return (
    <section className="flex w-full flex-col gap-4">
      <h3 className="font-mono text-sm font-semibold text-accent">
        {'$ ls -la ./projects'}
      </h3>

      <div className="flex flex-col">
        {PROJECTS.map((p) => (
          <Link
            key={p.name}
            href={p.href}
            className="group flex items-baseline gap-0 rounded px-2 py-1.5 transition-colors duration-fast hover:bg-bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent -mx-2"
          >
            {/* indicator */}
            <span className="w-4 flex-shrink-0 font-mono text-xs text-accent opacity-0 transition-opacity duration-fast group-hover:opacity-100" aria-hidden>
              {'>'}
            </span>

            {/* permissions — hidden on mobile */}
            <span className="hidden sm:inline font-mono text-xs text-fg-subtle mr-4 flex-shrink-0">
              {PERMS}
            </span>

            {/* name */}
            <span className="font-mono text-sm text-fg-muted group-hover:text-fg transition-colors duration-fast w-48 flex-shrink-0 truncate">
              {p.name}
            </span>

            {/* date */}
            <span className="hidden md:inline font-mono text-xs text-fg-subtle mr-4 flex-shrink-0 w-12">
              {p.date}
            </span>

            {/* tag */}
            <span className="hidden sm:inline font-mono text-xs text-accent mr-4 flex-shrink-0 w-28 truncate">
              [{p.tag}]
            </span>

            {/* description */}
            <span className="font-mono text-xs text-fg-subtle truncate">
              {p.description}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
