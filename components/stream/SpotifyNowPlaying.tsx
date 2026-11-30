import Image from 'next/image'
import Link from 'next/link'

type SpotifyPayload = {
  isPlaying: boolean
  title?: string
  artist?: string
  albumImageUrl?: string | null
  songUrl?: string
}

export function SpotifyNowPlaying({ data }: { data: SpotifyPayload }) {
  if (!data.isPlaying || !data.title) return null

  return (
    <div className="flex flex-col gap-3">
      <h2 className="font-mono text-xs text-fg-subtle">{'// now playing'}</h2>

      <Link
        href={data.songUrl ?? '#'}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 rounded border border-border bg-bg-elevated p-3 transition-colors duration-fast hover:border-border-hover group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {data.albumImageUrl && (
          <Image
            src={data.albumImageUrl}
            alt={`${data.title} album art`}
            width={40}
            height={40}
            className="rounded flex-shrink-0"
          />
        )}

        <div className="min-w-0 flex-1">
          <p className="truncate font-mono text-sm text-fg group-hover:text-accent transition-colors duration-fast">
            {data.title}
          </p>
          <p className="truncate font-mono text-xs text-fg-muted">{data.artist}</p>
        </div>

        <span className="flex-shrink-0 font-mono text-xs text-fg-subtle">
          ♫
        </span>
      </Link>
    </div>
  )
}
