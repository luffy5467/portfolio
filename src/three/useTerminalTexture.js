import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { motion } from '../store.js'

const LINES = [
  ['p', '> whoami'],
  ['', 'komal tej - ai product engineer'],
  ['p', '> cat now.txt'],
  ['', 'building ai features @ tangy sessions'],
  ['p', '> ls ./projects'],
  ['', 'rl_fountain/   liveness_3dcnn/'],
  ['', 'runwars/       orthoquick/'],
  ['p', '> stack --top'],
  ['', 'react . supabase . llm agents . mcp'],
  ['p', '> status'],
  ['d', '* online, open to collabs'],
]

const W = 1024, H = 768

// Draws a typing green-phosphor terminal onto a canvas and exposes it as a texture.
export function useTerminalTexture() {
  const { canvas, ctx, texture } = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = W; canvas.height = H
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 4
    return { canvas, ctx: canvas.getContext('2d'), texture }
  }, [])

  useEffect(() => {
    let font = '44px VT323, ui-monospace, monospace'
    let li = 0, ci = 0, done = [], timer, blink = true, idle = 0

    const draw = () => {
      const g = ctx.createRadialGradient(W / 2, H * 0.42, 40, W / 2, H / 2, W * 0.7)
      g.addColorStop(0, '#22402e'); g.addColorStop(0.7, '#132219'); g.addColorStop(1, '#08100b')
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)

      ctx.font = font
      ctx.textBaseline = 'top'
      ctx.shadowBlur = 14
      const rows = [...done]
      if (li < LINES.length) rows.push([LINES[li][0], LINES[li][1].slice(0, ci)])
      let y = 46
      rows.forEach(([cls, text]) => {
        const c = cls === 'p' ? '#f5d977' : cls === 'd' ? '#7fd08c' : '#9ef0a8'
        ctx.fillStyle = c; ctx.shadowColor = c
        ctx.fillText(text, 52, y)
        y += 56
      })
      // cursor
      if (blink) {
        const last = rows[rows.length - 1]
        const x = 52 + (last ? ctx.measureText(last[1]).width + 6 : 0)
        ctx.fillStyle = '#9ef0a8'; ctx.shadowColor = '#9ef0a8'
        ctx.fillRect(li < LINES.length ? x : 52, li < LINES.length ? y - 56 : y, 22, 40)
      }
      ctx.shadowBlur = 0
      // scanlines
      ctx.fillStyle = 'rgba(0,0,0,0.22)'
      for (let s = 0; s < H; s += 4) ctx.fillRect(0, s, W, 1.5)
      texture.needsUpdate = true
    }

    const step = () => {
      if (li >= LINES.length) {
        blink = !blink; draw()
        idle++
        timer = setTimeout(() => {
          if (idle > 16) { li = 0; ci = 0; done = []; idle = 0 } // replay after ~8s
          step()
        }, 480)
        return
      }
      const [cls, text] = LINES[li]
      ci++
      if (ci > text.length) { done.push([cls, text]); li++; ci = 0; draw(); timer = setTimeout(step, cls === 'p' ? 240 : 380); return }
      blink = true
      draw()
      timer = setTimeout(step, cls === 'p' ? 70 : 22)
    }

    const start = () => {
      if (motion.reduced) { done = LINES.map(([c, t]) => [c, t]); li = LINES.length; draw(); return }
      step()
    }
    draw()
    if (document.fonts?.load) document.fonts.load(font).then(start, start)
    else start()
    return () => clearTimeout(timer)
  }, [ctx, texture])

  return texture
}
