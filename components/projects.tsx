import Link from 'next/link'
import type { Locale } from '@/lib/i18n/config'
import { getLocale } from '@/lib/i18n/server'

type ProjectRow = {
  name: string
  date: string
  tag: string
  description: Record<Locale, string>
  href: string
}

const PROJECTS: ProjectRow[] = [
  {
    name: 'dailyval-web',
    date: '2025',
    tag: 'Next.js',
    description: {
      en: 'Web for a 1M+ download Valorant iOS app, on CloudKit',
      'zh-TW': '百萬下載 Valorant iOS App 的網頁端，基於 CloudKit',
    },
    href: '/work/dailyval',
  },
  {
    name: 'bibi-bot',
    date: '—',
    tag: 'Node.js',
    description: {
      en: 'Discord bot for a 300+ member community',
      'zh-TW': '為 300+ 人社群打造的 Discord 機器人',
    },
    href: '/play/discord-bot',
  },
  {
    name: 'nextread',
    date: '—',
    tag: 'Next.js',
    description: {
      en: 'Reading log with Claude API book recommendations',
      'zh-TW': '閱讀紀錄，以 Claude API 推薦書籍',
    },
    href: 'https://github.com/SHUSHU010829/nextread',
  },
  {
    name: 'obs-tool',
    date: '—',
    tag: 'Next.js',
    description: {
      en: 'Twitch overlays: live chat, Spotify HUD, song requests',
      'zh-TW': 'Twitch 疊加工具：聊天室、Spotify HUD、點歌',
    },
    href: 'https://github.com/SHUSHU010829/obs_tool',
  },
  {
    name: 'vinyl-component',
    date: '2024',
    tag: 'CSS',
    description: {
      en: 'Pure CSS spinning vinyl record',
      'zh-TW': '純 CSS 旋轉黑膠唱片',
    },
    href: '/play/vinyl',
  },
  {
    name: 'css-overlay',
    date: '2024',
    tag: 'CSS',
    description: {
      en: 'Backdrop blur compositing exploration',
      'zh-TW': '背景模糊合成效果實驗',
    },
    href: '/play/overlay',
  },
]

const PERMS = 'drwxr-xr-x'

export default async function Projects() {
  const locale = await getLocale()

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
              {p.description[locale]}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
