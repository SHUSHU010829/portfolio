'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { InteractiveObject } from './InteractiveObject'
import * as THREE from 'three'

export function TapiOnDesk() {
  const groupRef = useRef<THREE.Group>(null)
  const { scene } = useGLTF('/models/tapi.glb')
  const wagRef = useRef(0)

  function handleClick() {
    wagRef.current = Math.PI * 4
  }

  useFrame((_, delta) => {
    if (!groupRef.current) return
    if (wagRef.current > 0) {
      wagRef.current = Math.max(0, wagRef.current - delta * 8)
      groupRef.current.rotation.y = Math.sin(wagRef.current * 4) * 0.15
    }
  })

  return (
    <InteractiveObject tooltip="// good boy 🐕" onClick={handleClick}>
      <group ref={groupRef} position={[1.0, 0.05, -0.8]} scale={0.04}>
        <primitive object={scene} />
      </group>
    </InteractiveObject>
  )
}
