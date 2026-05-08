// Shared server-side data fetching for /stream page.
// API routes (app/api/twitch, app/api/spotify) use their own copy of this
// logic to avoid importing from lib into route handlers.

export type TwitchStream = {
  user_login: string
  user_name: string
  game_name: string
  title: string
  viewer_count: number
}

export type TwitchStatus = {
  isLive: boolean
  stream: TwitchStream | null
}

export type SpotifyStatus =
  | { isPlaying: false }
  | {
      isPlaying: true
      title: string
      artist: string
      albumImageUrl: string | null
      songUrl: string
    }

// ── Twitch ───────────────────────────────────────────────────────────────────

let _cachedToken: { token: string; expiresAt: number } | null = null

async function getTwitchAccessToken(): Promise<string | null> {
  if (_cachedToken && Date.now() < _cachedToken.expiresAt) return _cachedToken.token

  const clientId = process.env.TWITCH_CLIENT_ID
  const clientSecret = process.env.TWITCH_CLIENT_SECRET
  if (!clientId || !clientSecret) return null

  try {
    const res = await fetch(
      `https://id.twitch.tv/oauth2/token?client_id=${clientId}&client_secret=${clientSecret}&grant_type=client_credentials`,
      { method: 'POST' },
    )
    const data = await res.json() as { access_token: string; expires_in: number }
    _cachedToken = { token: data.access_token, expiresAt: Date.now() + data.expires_in * 1000 - 60_000 }
    return _cachedToken.token
  } catch { return null }
}

export async function getTwitchStatus(): Promise<TwitchStatus> {
  const clientId = process.env.TWITCH_CLIENT_ID
  const twitchLogin = process.env.TWITCH_LOGIN ?? 'shuyuandev'
  if (!clientId) return { isLive: false, stream: null }

  const token = await getTwitchAccessToken()
  if (!token) return { isLive: false, stream: null }

  try {
    const res = await fetch(
      `https://api.twitch.tv/helix/streams?user_login=${twitchLogin}`,
      {
        headers: { 'Client-ID': clientId, Authorization: `Bearer ${token}` },
        next: { revalidate: 60 },
      },
    )
    const data = await res.json() as { data: TwitchStream[] }
    const stream = data.data[0] ?? null
    return { isLive: stream !== null, stream }
  } catch { return { isLive: false, stream: null } }
}

// ── Spotify ───────────────────────────────────────────────────────────────────

async function getSpotifyAccessToken(): Promise<string | null> {
  const clientId = process.env.SPOTIFY_CLIENT_ID
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN
  if (!clientId || !clientSecret || !refreshToken) return null

  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64')
  try {
    const res = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: { Authorization: `Basic ${credentials}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refreshToken }),
    })
    const data = await res.json() as { access_token: string }
    return data.access_token
  } catch { return null }
}

export async function getSpotifyStatus(): Promise<SpotifyStatus> {
  const token = await getSpotifyAccessToken()
  if (!token) return { isPlaying: false }

  try {
    const res = await fetch('https://api.spotify.com/v1/me/player/currently-playing', {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    })
    if (res.status === 204 || res.status === 404) return { isPlaying: false }
    if (!res.ok) return { isPlaying: false }

    const data = await res.json() as {
      is_playing: boolean
      currently_playing_type: string
      item: {
        name: string
        artists: { name: string }[]
        album: { images: { url: string }[] }
        external_urls: { spotify: string }
      }
    }
    if (!data.is_playing || data.currently_playing_type !== 'track') return { isPlaying: false }

    const track = data.item
    return {
      isPlaying: true,
      title: track.name,
      artist: track.artists.map((a) => a.name).join(', '),
      albumImageUrl: track.album.images[0]?.url ?? null,
      songUrl: track.external_urls.spotify,
    }
  } catch { return { isPlaying: false } }
}
