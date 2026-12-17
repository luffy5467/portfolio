import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { useTerminalTexture } from './useTerminalTexture.js'

const BEIGE = '#e9dfcb'
const BEIGE_DARK = '#cdbf9f'
const BEIGE_DEEP = '#b3a381'

function Plastic({ color = BEIGE, rough = 0.5 }) {
  return <meshStandardMaterial color={color} roughness={rough} metalness={0} />
}

// 13×4 grid of keys + a space bar, drawn with one instanced mesh
function Keys() {
  const ref = useRef()
  const keys = useMemo(() => {
    const out = []
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 13; c++) out.push([(c - 6) * 0.19 + (r % 2) * 0.04, r])
    }
    return out
  }, [])
  useLayoutEffect(() => {
    const m = new THREE.Object3D()
    keys.forEach(([x, r], i) => {
      m.position.set(x, 0.1, (r - 1.9) * 0.19)
      m.updateMatrix()
      ref.current.setMatrixAt(i, m.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  }, [keys])
  return (
    <group>
      <instancedMesh ref={ref} args={[null, null, keys.length]}>
        <boxGeometry args={[0.15, 0.07, 0.15]} />
        <meshStandardMaterial color="#f7f1e4" roughness={0.45} />
      </instancedMesh>
      <mesh position={[0, 0.1, 2.15 * 0.19]}>
        <boxGeometry args={[1.1, 0.07, 0.15]} />
        <meshStandardMaterial color="#f7f1e4" roughness={0.45} />
      </mesh>
      {/* coloured accent keys */}
      {[['#f1c6c0', -1.26], ['#f5d977', 1.26]].map(([c, x]) => (
        <mesh key={c} position={[x, 0.1, 2.15 * 0.19]}>
          <boxGeometry args={[0.28, 0.07, 0.15]} />
          <meshStandardMaterial color={c} roughness={0.45} />
        </mesh>
      ))}
    </group>
  )
}

export default function Computer(props) {
  const screen = useTerminalTexture()
  const led = useRef()

  useFrame(({ clock }) => {
    if (led.current) led.current.emissiveIntensity = 1.6 + Math.sin(clock.elapsedTime * 3) * 0.8
  })

  return (
    <group {...props}>
      {/* ── monitor ── */}
      <group position={[0, 0.2, 0]}>
        {/* front shell */}
        <RoundedBox args={[2.7, 2.35, 1.0]} radius={0.16} smoothness={5}>
          <Plastic />
        </RoundedBox>
        {/* CRT back hump */}
        <RoundedBox args={[2.1, 1.85, 1.3]} radius={0.3} smoothness={5} position={[0, 0.06, -0.95]}>
          <Plastic color={BEIGE_DARK} rough={0.6} />
        </RoundedBox>
        <RoundedBox args={[1.4, 1.2, 0.6]} radius={0.25} smoothness={4} position={[0, 0.1, -1.65]}>
          <Plastic color={BEIGE_DARK} rough={0.6} />
        </RoundedBox>
        {/* vents on top */}
        {[-0.6, -0.3, 0, 0.3, 0.6].map((x) => (
          <mesh key={x} position={[x, 1.18, -0.2]}>
            <boxGeometry args={[0.18, 0.02, 0.5]} />
            <meshStandardMaterial color={BEIGE_DEEP} />
          </mesh>
        ))}
        {/* bezel recess */}
        <RoundedBox args={[2.24, 1.74, 0.12]} radius={0.1} smoothness={4} position={[0, 0.16, 0.47]}>
          <Plastic color={BEIGE_DEEP} rough={0.7} />
        </RoundedBox>
        {/* screen */}
        <mesh position={[0, 0.16, 0.535]}>
          <planeGeometry args={[2.0, 1.5]} />
          <meshBasicMaterial map={screen} toneMapped={false} />
        </mesh>
        {/* glass reflection */}
        <mesh position={[0, 0.16, 0.545]}>
          <planeGeometry args={[2.0, 1.5]} />
          <meshPhysicalMaterial transparent opacity={0.12} roughness={0.05} metalness={0} clearcoat={1} color="#ffffff" />
        </mesh>
        {/* badge strip */}
        <group position={[0, -0.88, 0.505]}>
          {['#f1c6c0', '#f5d977', '#bccaa6', '#bfd8ea'].map((c, i) => (
            <mesh key={c} position={[-1.05, 0.045 - i * 0.03, 0]}>
              <boxGeometry args={[0.18, 0.028, 0.01]} />
              <meshStandardMaterial color={c} />
            </mesh>
          ))}
          <mesh position={[0.35, 0, 0]}>
            <boxGeometry args={[0.7, 0.05, 0.02]} />
            <meshStandardMaterial color="#6d6250" />
          </mesh>
          <mesh position={[1.08, 0, 0.01]}>
            <sphereGeometry args={[0.035, 16, 16]} />
            <meshStandardMaterial ref={led} color="#7fdc8e" emissive="#5ff07a" emissiveIntensity={2} />
          </mesh>
        </group>
      </group>

      {/* ── stand ── */}
      <mesh position={[0, -1.15, -0.3]}>
        <cylinderGeometry args={[0.34, 0.5, 0.3, 32]} />
        <Plastic color={BEIGE_DARK} />
      </mesh>
      <RoundedBox args={[1.7, 0.14, 1.3]} radius={0.06} smoothness={4} position={[0, -1.33, -0.3]}>
        <Plastic />
      </RoundedBox>

      {/* ── keyboard ── */}
      <group position={[0, -1.42, 1.35]} rotation={[0.07, 0, 0]}>
        <RoundedBox args={[2.75, 0.14, 0.98]} radius={0.06} smoothness={4}>
          <Plastic />
        </RoundedBox>
        <Keys />
      </group>

      {/* ── mouse ── */}
      <group position={[1.95, -1.42, 1.4]} rotation={[0, -0.25, 0]}>
        <RoundedBox args={[0.36, 0.14, 0.54]} radius={0.07} smoothness={5}>
          <Plastic />
        </RoundedBox>
        <mesh position={[0, 0.072, -0.12]}>
          <boxGeometry args={[0.008, 0.005, 0.22]} />
          <meshStandardMaterial color={BEIGE_DEEP} />
        </mesh>
      </group>
    </group>
  )
}
