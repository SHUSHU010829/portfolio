'use client'

import { useEffect, useRef } from 'react'
import { motion, animate, useMotionValue } from 'motion/react'
import { cn } from '@/lib/utils'

type VinylProps = {
  /** Whether the record is spinning */
  isPlaying: boolean
  /** Album cover image URL — defaults to a grooved placeholder */
  coverUrl?: string
  /** Diameter in pixels */
  size?: number
}

export function Vinyl({ isPlaying, coverUrl, size = 160 }: VinylProps) {
  const rotation = useMotionValue(0)
  const ctrlRef = useRef<ReturnType<typeof animate> | null>(null)

  useEffect(() => {
    ctrlRef.current = animate(rotation, [0, 360], {
      duration: 2,
      repeat: Infinity,
      ease: 'linear',
    })
    return () => ctrlRef.current?.stop()
  }, [rotation])

  useEffect(() => {
    if (!ctrlRef.current) return
    if (isPlaying) {
      ctrlRef.current.play()
    } else {
      ctrlRef.current.pause()
    }
  }, [isPlaying])

  return (
    <div
      className="relative select-none"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`Vinyl record — ${isPlaying ? 'playing' : 'paused'}`}
    >
      {/* Outer record ring */}
      <motion.div
        className={cn(
          'absolute inset-0 rounded-full',
          'bg-[radial-gradient(circle,_#1a1a1a_30%,_#0d0d0d_31%,_#222_38%,_#111_39%,_#1c1c1c_46%,_#0a0a0a_47%,_#1f1f1f_54%,_#0d0d0d_55%,_#1a1a1a_100%)]',
        )}
        style={{ rotate: rotation, willChange: 'transform' }}
      />

      {/* Center label */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full overflow-hidden"
        style={{ width: size * 0.32, height: size * 0.32 }}
      >
        {coverUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={coverUrl}
            alt="Album cover"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-accent-dim flex items-center justify-center">
            <div className="h-2 w-2 rounded-full bg-bg-overlay" />
          </div>
        )}
      </div>

      {/* Center spindle hole */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bg"
        style={{ width: size * 0.045, height: size * 0.045 }}
      />
    </div>
  )
}
