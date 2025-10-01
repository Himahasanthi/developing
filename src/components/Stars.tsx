// src/components/Stars.tsx
'use client'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { useMemo, useRef } from 'react'

function StarField({ count = 4500 }) {
  const ref = useRef<THREE.Points>(null!)
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i=0;i<count*3;i++) pos[i] = (Math.random()-0.5)*120
    return pos
  }, [count])
  useFrame((_, d) => {
    ref.current.rotation.y += d * 0.02
    ref.current.rotation.x += d * 0.004
  })
  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial size={0.03} sizeAttenuation depthWrite={false} transparent />
    </Points>
  )
}

export default function StarsCanvas(){
  return (
    <div className="pointer-events-none absolute inset-0">
      <Canvas camera={{ position:[0,0,2.7], fov: 75 }}>
        <ambientLight intensity={0.2}/>
        <StarField />
      </Canvas>
    </div>
  )
}
