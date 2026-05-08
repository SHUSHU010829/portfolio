'use client'

import { useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { Canvas3D } from '@/components/3d/Canvas3D'
import { StandardLights } from '@/components/3d/Lights'
import * as THREE from 'three'

useGLTF.preload('/models/tapi.glb')

function TapiModel({ isJumping, mouseX }: { isJumping: boolean; mouseX: number }) {
  const groupRef = useRef<THREE.Group>(null)
  const { scene } = useGLTF('/models/tapi.glb')
  const jumpRef = useRef(0)
  const jumpVelRef = useRef(0)

  useFrame((_, delta) => {
    if (!groupRef.current) return

    // Gentle look-at-cursor
    const targetY = mouseX * 0.4
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      delta * 4,
    )

    // Jump physics
    if (isJumping && jumpVelRef.current === 0 && jumpRef.current === 0) {
      jumpVelRef.current = 2.8
    }
    if (jumpVelRef.current > 0 || jumpRef.current > 0) {
      jumpVelRef.current -= 9 * delta
      jumpRef.current = Math.max(0, jumpRef.current + jumpVelRef.current * delta)
    }
    groupRef.current.position.y = jumpRef.current
  })

  return (
    <group ref={groupRef} scale={0.04}>
      <primitive object={scene} />
    </group>
  )
}

function TapiScene() {
  const [isJumping, setIsJumping] = useState(false)
  const mouseX = useRef(0)

  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      mouseX.current = (e.clientX / window.innerWidth) * 2 - 1
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  function handleClick() {
    setIsJumping(true)
    try {
      const eggs = JSON.parse(localStorage.getItem('shuyuan_eggs') ?? '[]') as string[]
      if (!eggs.includes('tapi-idle')) {
        localStorage.setItem('shuyuan_eggs', JSON.stringify([...eggs, 'tapi-idle']))
      }
    } catch { /* ignore */ }
    setTimeout(() => setIsJumping(false), 400)
  }

  return (
    <>
      <StandardLights />
      <TapiModel isJumping={isJumping} mouseX={mouseX.current} />
      <mesh onClick={handleClick} position={[0, 0.5, 0]}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </>
  )
}

export function TapiCanvas() {
  return (
    <Canvas3D
      camera={{ position: [0, 0.5, 3], fov: 40 }}
      style={{ width: '100%', height: '100%' }}
    >
      <TapiScene />
    </Canvas3D>
  )
}
