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
    name: 'dailyval-web',
    date: '2025',
    tag: 'Next.js',
    description: 'Web for a 1M+ download Valorant iOS app, on CloudKit',
    href: '/work/dailyval',
  },
  {
    name: 'bibi-bot',
    date: '—',
    tag: 'Node.js',
    description: 'Discord bot for a 300+ member community',
    href: '/play/discord-bot',
  },
  {
    name: 'nextread',
    date: '—',
    tag: 'Next.js',
    description: 'Reading log with Claude API book recommendations',
    href: 'https://github.com/SHUSHU010829/nextread',
  },
  {
    name: 'obs-tool',
    date: '—',
    tag: 'Next.js',
    description: 'Twitch overlays: live chat, Spotify HUD, song requests',
    href: 'https://github.com/SHUSHU010829/obs_tool',
  },
  {
    name: 'vinyl-component',
    date: '2024',
    tag: 'CSS',
    description: 'Pure CSS spinning vinyl record',
    href: '/play/vinyl',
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
            {...(p.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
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
