import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, ContactShadows, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { skillRows } from '../data.js'
import { motion, prog } from '../store.js'

const damp = THREE.MathUtils.damp
const UNIT = 1        // key height/depth
const GAP = 0.14
// easeOutBack: overshoots slightly for a springy pop
const backOut = (t) => { const c = 1.9; return t <= 0 ? 0 : 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2) }
const keyWidth = (label) => Math.max(1.15, 0.36 + label.length * 0.2)

function labelTexture(text, w) {
  const c = document.createElement('canvas')
  const px = 256
  c.width = Math.round(px * w); c.height = px
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#1f1c18'
  ctx.font = '700 78px "JetBrains Mono", ui-monospace, monospace'
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  ctx.fillText(text, c.width / 2, px / 2 + 4)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

function Keycap({ label, color, position, index, total }) {
  const ref = useRef()
  const [hover, setHover] = useState(false)
  const [pressed, setPressed] = useState(false)
  const w = keyWidth(label)
  const tex = useMemo(() => labelTexture(label, w), [label, w])

  useFrame((state, dt) => {
    const g = ref.current
    // keys pop up one after another as the section scrolls in
    const local = motion.reduced ? 1 : THREE.MathUtils.clamp(prog(motion.skillsIn) * 1.7 - (index / total) * 0.7, 0, 1)
    const pop = backOut(local)
    const wave = motion.reduced ? 0 : Math.sin(state.clock.elapsedTime * 1.6 + index * 0.45) * 0.06
    const target = (1 - local) * -0.6 + wave + (hover ? 0.35 : 0) - (pressed ? 0.25 : 0)
    g.position.y = damp(g.position.y, target, hover || pressed ? 14 : 8, dt)
    g.scale.setScalar(damp(g.scale.x, Math.max(0.001, pop), 12, dt))
    g.rotation.z = damp(g.rotation.z, (1 - local) * (index % 2 ? 0.5 : -0.5), 8, dt)
  })

  return (
    <group ref={ref} position={position} scale={0.001}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { setHover(false); setPressed(false); document.body.style.cursor = '' }}
      onPointerDown={(e) => { e.stopPropagation(); setPressed(true) }}
      onPointerUp={(e) => { setPressed(false); if (e.pointerType !== 'mouse') setHover(false) }}>
      {/* skirt */}
      <RoundedBox args={[w, 0.55, UNIT]} radius={0.12} smoothness={4} position={[0, 0, 0]}>
        <meshPhysicalMaterial color={color} roughness={0.35} clearcoat={0.6} />
      </RoundedBox>
      {/* dished top */}
      <RoundedBox args={[w - 0.16, 0.14, UNIT - 0.16]} radius={0.06} smoothness={4} position={[0, 0.3, -0.02]}>
        <meshPhysicalMaterial color={new THREE.Color(color).offsetHSL(0, 0, 0.06)} roughness={0.3} clearcoat={0.8} />
      </RoundedBox>
      <mesh position={[0, 0.375, -0.02]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[w - 0.2, UNIT - 0.2]} />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
    </group>
  )
}

// Lays keys out in rows. Desktop: one row per category. Narrow screens: flow every key
// into rows no wider than maxW so the board becomes a tall, readable block.
function layout(narrow) {
  const rows = []
  if (!narrow) {
    skillRows.forEach((r) => rows.push(r.keys.map((label) => ({ label, color: r.color }))))
  } else {
    const maxW = 6.6
    let row = [], w = 0
    skillRows.forEach((r) => r.keys.forEach((label) => {
      const kw = keyWidth(label) + GAP
      if (w + kw > maxW + GAP && row.length) { rows.push(row); row = []; w = 0 }
      row.push({ label, color: r.color }); w += kw
    }))
    if (row.length) rows.push(row)
  }
  const keys = []
  let maxW = 0, i = 0
  rows.forEach((row, r) => {
    const widths = row.map((k) => keyWidth(k.label))
    const rowW = widths.reduce((a, b) => a + b, 0) + GAP * (widths.length - 1)
    maxW = Math.max(maxW, rowW)
    let x = -rowW / 2 + (narrow ? 0 : (r % 2) * 0.25)
    row.forEach((k, j) => {
      keys.push({ ...k, position: [x + widths[j] / 2, 0, (r - (rows.length - 1) / 2) * (UNIT + GAP)], index: i++ })
      x += widths[j] + GAP
    })
  })
  return { keys, width: maxW + 0.8, depth: rows.length * (UNIT + GAP) + 0.5 }
}

function Board() {
  const group = useRef()
  const { viewport } = useThree()
  const narrow = viewport.aspect < 1
  const { keys, width, depth } = useMemo(() => layout(narrow), [narrow])
  const tilt = narrow ? 1.22 : 0.95

  // fit both the width and the (tilted) depth inside the canvas
  const fit = Math.min(1, (viewport.width * 0.94) / width, (viewport.height * 0.92) / (depth * Math.sin(tilt) + 1))

  useFrame((_, dt) => {
    const g = group.current
    const p = prog(motion.skills)
    const { x, y } = motion.pointer
    const spin = narrow ? 0.25 : 1
    g.rotation.x = damp(g.rotation.x, tilt - p * (narrow ? 0.15 : 0.3) - y * 0.08, 4, dt)
    g.rotation.y = damp(g.rotation.y, (-0.25 + p * 0.5 + x * 0.12) * spin, 4, dt)
    g.rotation.z = damp(g.rotation.z, (0.05 - p * 0.1) * spin, 4, dt)
  })

  return (
    <group ref={group} scale={fit} rotation={[tilt, -0.25, 0.05]} position={[0, narrow ? 0 : -0.45, 0]}>
      {/* case */}
      <RoundedBox args={[width, 0.5, depth]} radius={0.2} smoothness={5} position={[0, -0.35, 0]}>
        <meshStandardMaterial color="#e9dfcb" roughness={0.55} />
      </RoundedBox>
      {keys.map((k) => <Keycap key={k.label} {...k} total={keys.length} />)}
      <ContactShadows position={[0, -0.62, 0]} opacity={0.35} scale={Math.max(width, depth) * 1.6} blur={2.5} far={2} color="#5a4630" />
    </group>
  )
}

export default function SkillsScene() {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.5, 12], fov: 32 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 8, 6]} intensity={1.5} color="#fff6e6" />
      <Board />
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={2} position={[0, 6, 2]} scale={[12, 6, 1]} rotation-x={Math.PI / 2} />
        <Lightformer intensity={1} color="#cdc3ea" position={[-6, 2, 2]} scale={[4, 4, 1]} rotation-y={Math.PI / 2} />
        <Lightformer intensity={1} color="#f5d977" position={[6, 2, 2]} scale={[4, 4, 1]} rotation-y={-Math.PI / 2} />
      </Environment>
    </Canvas>
  )
}
