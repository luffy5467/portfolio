import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { motion } from '../store.js'

// 3D tilt + moving glare for every `selector` inside scope, driven by gsap.quickTo
export function useTilt(scope, selector, { max = 10, lift = 14 } = {}) {
  useGSAP(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine || motion.reduced) return
    const cleanups = gsap.utils.toArray(selector, scope.current).map((el) => {
      const card = el.querySelector('.card') || el
      gsap.set(card, { transformPerspective: 900, transformStyle: 'preserve-3d' })
      const rx = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3' })
      const ry = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3' })
      const z = gsap.quickTo(card, 'z', { duration: 0.5, ease: 'power3' })
      const move = (e) => {
        const r = card.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        rx((0.5 - py) * max); ry((px - 0.5) * max * 1.2); z(lift)
        card.style.setProperty('--gx', `${px * 100}%`)
        card.style.setProperty('--gy', `${py * 100}%`)
      }
      const leave = () => { rx(0); ry(0); z(0) }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
    })
    return () => cleanups.forEach((f) => f())
  }, { scope })
}
