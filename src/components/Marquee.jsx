import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion } from '../store.js'

const words = ['AI Product Engineering', 'LLM Agents & MCP', 'React · Tailwind · Framer Motion', 'Supabase & PostgreSQL', 'Deep Learning', 'Computer Vision']

// infinite ticker that speeds up and flips direction with scroll velocity
export default function Marquee() {
  const root = useRef()

  useGSAP(() => {
    if (motion.reduced) return
    const loop = gsap.to('.track', { xPercent: -50, ease: 'none', duration: 32, repeat: -1 })
    let dir = 1
    ScrollTrigger.create({
      trigger: root.current, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => {
        const v = self.getVelocity()
        if (Math.abs(v) < 5) return
        dir = v > 0 ? 1 : -1
        gsap.to(loop, { timeScale: dir * Math.min(1 + Math.abs(v) / 300, 6), duration: 0.2, overwrite: true })
        gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25, ease: 'power2.out' })
        gsap.to('.track', { skewX: gsap.utils.clamp(-10, 10, -v / 200), duration: 0.3, overwrite: 'auto' })
        gsap.to('.track', { skewX: 0, duration: 0.8, delay: 0.3 })
      },
    })
  }, { scope: root })

  return (
    <div className="marquee" ref={root} aria-hidden="true">
      <div className="track">
        {[...words, ...words].map((w, i) => <span key={i}>{w}</span>)}
      </div>
    </div>
  )
}
