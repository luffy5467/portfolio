import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { motion } from '../store.js'

// soft blend-mode cursor that grows over links and buttons (desktop only)
export default function Cursor() {
  const dot = useRef()

  useGSAP(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine || motion.reduced) return
    gsap.set(dot.current, { xPercent: -50, yPercent: -50 })
    let shown = false
    const xTo = gsap.quickTo(dot.current, 'x', { duration: 0.35, ease: 'power3' })
    const yTo = gsap.quickTo(dot.current, 'y', { duration: 0.35, ease: 'power3' })
    const move = (e) => {
      if (!shown) { shown = true; gsap.set(dot.current, { x: e.clientX, y: e.clientY, autoAlpha: 1 }) }
      xTo(e.clientX); yTo(e.clientY)
    }
    const over = (e) => {
      const hot = e.target.closest('a, button, .pin, .project')
      gsap.to(dot.current, { scale: hot ? 3.2 : 1, duration: 0.3, ease: 'power3' })
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
    }
  })

  return <div className="cursor-dot" ref={dot} aria-hidden="true" />
}
