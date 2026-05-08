'use client'

import { useState } from 'react'
import { Vinyl } from './Vinyl/Vinyl'
import { InteractivePlayground } from '@/components/mdx/InteractivePlayground'

export function VinylPlayground() {
  return (
    <InteractivePlayground
      controls={[
        { type: 'switch', label: 'isPlaying', defaultValue: true },
        { type: 'slider', label: 'size', min: 80, max: 220, step: 10, defaultValue: 140 },
      ]}
    >
      {values => (
        <Vinyl
          isPlaying={values['isPlaying'] as boolean}
          size={values['size'] as number}
        />
      )}
    </InteractivePlayground>
  )
}
