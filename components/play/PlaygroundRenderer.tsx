'use client'

import dynamic from 'next/dynamic'

const PLAYGROUNDS: Record<string, React.ComponentType> = {
  vinyl: dynamic(
    () => import('@/components/experiments/VinylPlayground').then(m => m.VinylPlayground),
    { ssr: false },
  ),
}

export function PlaygroundRenderer({ slug }: { slug: string }) {
  const Playground = PLAYGROUNDS[slug]
  if (!Playground) return null

  return (
    <div className="flex flex-col gap-2">
      <p className="font-mono text-xs text-fg-subtle">{'// live preview'}</p>
      <Playground />
    </div>
  )
}
