import Link from 'next/link'

type TwitchSectionProps = {
  handle: string
}

export function TwitchSection({ handle }: TwitchSectionProps) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-mono text-xs text-fg-subtle">{'// twitch'}</h2>

      <div className="flex flex-col gap-3 font-mono text-sm leading-relaxed text-fg-muted">
        <p>
          I stream on Twitch — a mix of gaming, chatting, and occasionally live-coding sessions
          where I build things like the components and experiments on this site.
        </p>
        <p>
          Content is mostly in Mandarin with some English mixed in. Valorant, Deadlock,
          whatever I&apos;m into that week. Sometimes just chatting about design and engineering with viewers.
        </p>
      </div>

      <div className="font-mono text-xs text-fg-subtle flex flex-wrap gap-x-6 gap-y-1">
        <span>Chatting</span>
        <span>Gaming</span>
        <span>Sometimes coding</span>
      </div>

      <Link
        href={`https://twitch.tv/${handle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="self-start font-mono text-xs text-accent hover:text-accent-hover transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        $ open twitch.tv/{handle} →
      </Link>
    </div>
  )
}
