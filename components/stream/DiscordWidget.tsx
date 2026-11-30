'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'

type DiscordMember = {
  id: string
  username: string
  avatar_url: string
}

type DiscordWidgetData = {
  id: string
  presence_count: number
  members: DiscordMember[]
}

type DiscordWidgetProps = {
  guildId: string | undefined
  inviteUrl: string
}

export function DiscordWidget({ guildId, inviteUrl }: DiscordWidgetProps) {
  const [data, setData] = useState<DiscordWidgetData | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!guildId) { setError(true); return }

    let cancelled = false

    async function fetchWidget() {
      try {
        const res = await fetch(`https://discord.com/api/guilds/${guildId}/widget.json`)
        if (!res.ok) throw new Error('widget fetch failed')
        const json = await res.json() as DiscordWidgetData
        if (!cancelled) setData(json)
      } catch {
        if (!cancelled) setError(true)
      }
    }

    fetchWidget()
    // Re-fetch every 60 seconds to keep member count fresh
    const interval = setInterval(fetchWidget, 60_000)
    return () => { cancelled = true; clearInterval(interval) }
  }, [guildId])

  const visibleMembers = data?.members.slice(0, 12) ?? []
  const extra = data ? Math.max(0, data.members.length - 12) : 0

  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-mono text-xs text-fg-subtle">{'// discord community'}</h2>

      {/* member count + avatars */}
      {data && !error && (
        <div className="flex flex-col gap-3">
          <p className="font-mono text-sm text-fg-muted">
            <span className="inline-flex h-2 w-2 rounded-full bg-accent mr-2 translate-y-[-1px]" />
            <span className="text-fg">{data.presence_count.toLocaleString()}</span>
            {' '}online
          </p>

          {visibleMembers.length > 0 && (
            <div className="flex items-center gap-[-8px]">
              <div className="flex">
                {visibleMembers.map((m, i) => (
                  <div
                    key={m.id}
                    className="relative h-7 w-7 rounded-full border-2 border-bg overflow-hidden"
                    style={{ marginLeft: i === 0 ? 0 : -8, zIndex: visibleMembers.length - i }}
                    title={m.username}
                  >
                    <Image
                      src={m.avatar_url}
                      alt={m.username}
                      fill
                      sizes="28px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              {extra > 0 && (
                <span className="ml-2 font-mono text-xs text-fg-subtle">+{extra}</span>
              )}
            </div>
          )}
        </div>
      )}

      {/* fallback skeleton / error */}
      {!data && !error && (
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-fg-subtle animate-pulse motion-reduce:animate-none" />
          <span className="font-mono text-sm text-fg-subtle">loading…</span>
        </div>
      )}

      <div className="flex flex-col gap-3 font-mono text-sm leading-relaxed text-fg-muted">
        <p>
          A community for gaming, design, and dev conversations. We have bots for
          song queue, Valorant stats, Discord-Threads sync, and more — some of which
          I built and maintain.
        </p>
      </div>

      <Link
        href={inviteUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="self-start font-mono text-xs text-accent hover:text-accent-hover transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        $ join discord →
      </Link>
    </div>
  )
}
