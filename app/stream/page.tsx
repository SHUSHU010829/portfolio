import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import { TerminalPrompt } from '@/components/terminal/TerminalPrompt'
import { TerminalCursor } from '@/components/terminal/TerminalCursor'
import { LiveBadge } from '@/components/stream/LiveBadge'
import { SpotifyNowPlaying } from '@/components/stream/SpotifyNowPlaying'
import { DiscordWidget } from '@/components/stream/DiscordWidget'
import { TwitchSection } from '@/components/stream/TwitchSection'
import { getTwitchStatus, getSpotifyStatus } from '@/lib/stream'

export const metadata: Metadata = {
  title: 'Stream',
  description: 'Live stream status, Discord community, and what I\'m listening to right now.',
  openGraph: {
    title: '$ cd /stream — shu/dev',
    description: 'Twitch live status, Discord community, and now playing.',
  },
}

export default async function StreamPage() {
  const [twitch, spotify] = await Promise.all([
    getTwitchStatus(),
    getSpotifyStatus(),
  ])

  const twitchHandle = process.env.TWITCH_LOGIN ?? 'shuyuandev'
  const discordGuildId = process.env.DISCORD_GUILD_ID
  const discordInvite = process.env.DISCORD_INVITE_URL ?? 'https://discord.gg/shuyuan'

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <Navbar />

      <main className="flex flex-col gap-12 px-10 pb-16 pt-10 max-w-2xl">
        <TerminalPrompt className="text-sm text-fg-muted">
          cd /stream
        </TerminalPrompt>

        {/* Live status */}
        <LiveBadge isLive={twitch.isLive} stream={twitch.stream} />

        {/* Spotify now playing — hidden when not playing */}
        <SpotifyNowPlaying data={spotify} />

        {/* Twitch section */}
        <TwitchSection handle={twitchHandle} />

        <hr className="border-border" />

        {/* Discord — client component for live member count */}
        <DiscordWidget guildId={discordGuildId} inviteUrl={discordInvite} />

        <p className="font-mono text-sm text-fg-muted">
          $ <TerminalCursor />
        </p>
      </main>

      <Footer />
    </div>
  )
}
