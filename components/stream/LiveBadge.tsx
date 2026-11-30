import Link from 'next/link'
import { cn } from '@/lib/utils'

type TwitchStream = {
  user_login: string
  user_name: string
  game_name: string
  title: string
  viewer_count: number
}

type LiveBadgeProps = {
  isLive: boolean
  stream: TwitchStream | null
}

export function LiveBadge({ isLive, stream }: LiveBadgeProps) {
  if (!isLive) return null

  const twitchHandle = process.env.TWITCH_LOGIN ?? stream?.user_login ?? 'shuyuandev'
  const twitchUrl = `https://twitch.tv/${twitchHandle}`

  return (
    <div className="flex flex-col gap-3">
      <h2 className="font-mono text-xs text-fg-subtle">{'// currently'}</h2>

      <div className={cn(
        'flex items-center gap-3 rounded border p-4',
        'border-accent/30 bg-accent-dim',
      )}>
        {/* status dot */}
        <span className="mt-[3px] flex-shrink-0">
          {isLive ? (
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
          ) : (
            <span className="inline-flex h-2 w-2 rounded-full bg-fg-subtle" />
          )}
        </span>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="font-mono text-sm text-fg">
            <span className="text-accent">LIVE</span>
            {' '}on Twitch
            {stream?.game_name ? ` · ${stream.game_name}` : ''}
            {' '}
            <span className="text-fg-subtle">·</span>
            {' '}
            <span className="text-fg-muted">{stream?.viewer_count.toLocaleString()} watching</span>
          </p>
          {stream?.title && (
            <p className="truncate font-mono text-xs text-fg-subtle">{stream.title}</p>
          )}
        </div>

        <Link
          href={twitchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 font-mono text-xs text-accent hover:text-accent-hover transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          watch now →
        </Link>
      </div>
    </div>
  )
}
