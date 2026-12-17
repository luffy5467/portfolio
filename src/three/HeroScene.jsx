import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows, Float, MeshDistortMaterial, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import Computer from './Computer.jsx'
import { motion, prog } from '../store.js'

const damp = THREE.MathUtils.damp

function Glossy({ color, ...rest }) {
  return <meshPhysicalMaterial color={color} roughness={0.18} clearcoat={1} clearcoatRoughness={0.1} {...rest} />
}

// Pastel shapes placed in viewport-relative coords so they frame the hero at any size.
// fx/fy: -1..1 across the visible area; z: depth; s: scale.
const SHAPES = [
  { fx: -0.08, fy: 0.72, z: -2.5, s: 0.55, kind: 'torus', color: '#cdc3ea', speed: 1.4 },
  { fx: 0.93, fy: 0.62, z: -1.2, s: 0.6, kind: 'blob', color: '#f5d977', speed: 2 },
  { fx: 0.88, fy: -0.62, z: 0.6, s: 0.45, kind: 'pill', color: '#f1c6c0', speed: 1.8 },
  { fx: -0.02, fy: -0.62, z: -1.5, s: 0.28, kind: 'knot', color: '#bccaa6', speed: 1.5 },
  { fx: 0.6, fy: 0.9, z: -3, s: 0.42, kind: 'cube', color: '#bfd8ea', speed: 1.2 },
  { fx: 0.0, fy: 0.15, z: -4, s: 0.45, kind: 'ico', color: '#f6cfa4', speed: 1.6 },
  { fx: 0.38, fy: -0.88, z: -2.5, s: 0.4, kind: 'ring', color: '#f1c6c0', speed: 1.3 },
]

function Shape({ kind, color }) {
  switch (kind) {
    case 'torus': return <mesh><torusGeometry args={[1, 0.38, 32, 96]} /><Glossy color={color} /></mesh>
    case 'blob': return <mesh><sphereGeometry args={[1, 64, 64]} /><MeshDistortMaterial color={color} roughness={0.15} distort={0.38} speed={2} /></mesh>
    case 'pill': return <mesh rotation={[0, 0, 0.9]}><capsuleGeometry args={[0.5, 1.2, 12, 32]} /><Glossy color={color} /></mesh>
    case 'knot': return <mesh><torusKnotGeometry args={[1, 0.32, 160, 24]} /><Glossy color={color} /></mesh>
    case 'cube': return <RoundedBox args={[1.4, 1.4, 1.4]} radius={0.3} smoothness={5}><Glossy color={color} /></RoundedBox>
    case 'ico': return <mesh><icosahedronGeometry args={[1, 0]} /><Glossy color={color} flatShading /></mesh>
    default: return <mesh><torusGeometry args={[1, 0.12, 16, 80]} /><Glossy color={color} /></mesh>
  }
}

function Shapes() {
  const group = useRef()
  const { viewport } = useThree()
  const wide = viewport.aspect > 1.05
  useFrame((_, dt) => {
    const g = group.current
    const p = prog(motion.hero)
    // shapes drift with the pointer and scatter outward as you scroll away
    g.position.x = damp(g.position.x, motion.pointer.x * 0.25, 3, dt)
    g.position.y = damp(g.position.y, motion.pointer.y * 0.18 + p * 1.5, 3, dt)
    g.scale.setScalar(damp(g.scale.x, 1 + p * 0.35, 4, dt))
  })
  return (
    <group ref={group}>
      {SHAPES.map((s, i) => {
        // on narrow screens the canvas only covers the top of the hero; hug the edges
        const fx = wide ? s.fx : Math.sign(s.fx || 1) * Math.max(Math.abs(s.fx), 0.75)
        const fy = s.fy
        return (
          <Float key={i} speed={motion.reduced ? 0 : s.speed} rotationIntensity={1.4} floatIntensity={1.6}
            position={[fx * viewport.width / 2, fy * viewport.height / 2, s.z]}>
            <group scale={s.s * (wide ? 1 : 0.7)}><Shape {...s} /></group>
          </Float>
        )
      })}
    </group>
  )
}

function Rig() {
  const group = useRef()
  const { viewport } = useThree()
  const wide = viewport.aspect > 1.05
  // fit the computer: right half on desktop, centred top on mobile
  const scale = wide ? Math.min(0.92, viewport.height / 5.4) : Math.min(1, viewport.width / 3.3)
  const baseX = wide ? viewport.width * 0.2 : 0
  const baseY = wide ? -0.05 : -0.05

  useFrame((state, dt) => {
    const g = group.current
    const p = prog(motion.hero)
    const { x, y } = motion.pointer
    const t = state.clock.elapsedTime
    const idle = motion.reduced ? 0 : Math.sin(t * 0.6) * 0.04
    g.rotation.y = damp(g.rotation.y, -0.42 + x * 0.32 + p * 1.6 + idle, 4, dt)
    g.rotation.x = damp(g.rotation.x, 0.1 - y * 0.12 + p * 0.25, 4, dt)
    g.position.x = damp(g.position.x, baseX - p * viewport.width * 0.1, 4, dt)
    g.position.y = damp(g.position.y, baseY + (motion.reduced ? 0 : Math.sin(t * 0.9) * 0.05) - p * 0.8, 4, dt)
  })

  return (
    <>
      <group ref={group} position={[baseX, baseY, 0]} scale={scale}>
        <Computer />
      </group>
      <ContactShadows position={[baseX, baseY - 1.62 * scale, 0.3]} opacity={0.38} scale={6 * scale} blur={2.6} far={2.5} resolution={512} color="#5a4630" />
    </>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.4, 8], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 6, 5]} intensity={1.6} color="#fff6e6" />
      <directionalLight position={[-5, 2, -2]} intensity={0.5} color="#cdc3ea" />
      <Rig />
      <Shapes />
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={2.2} position={[0, 5, -2]} scale={[10, 5, 1]} rotation-x={Math.PI / 2} />
        <Lightformer intensity={1.3} color="#f5d977" position={[-5, 1, 1]} scale={[3, 5, 1]} rotation-y={Math.PI / 2} />
        <Lightformer intensity={1.1} color="#cdc3ea" position={[5, 1, 1]} scale={[3, 5, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer intensity={1.6} position={[0, 1, 7]} scale={[8, 2, 1]} />
      </Environment>
    </Canvas>
  )
}
