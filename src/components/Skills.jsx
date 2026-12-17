import { lazy, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Safe3D from './Safe3D.jsx'
import { skillRows } from '../data.js'
import { motion } from '../store.js'

const SkillsScene = lazy(() => import('../three/SkillsScene.jsx'))

export default function Skills() {
  const root = useRef()
  const [mount, setMount] = useState(false)

  // only spin up the second WebGL scene once the section is close, and after fonts load (keycap labels)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        (document.fonts?.ready ?? Promise.resolve()).then(() => setMount(true))
        io.disconnect()
      }
    }, { rootMargin: '600px 0px' })
    io.observe(root.current)
    return () => io.disconnect()
  }, [])

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: root.current, start: 'top 85%', end: 'top 20%',
      onUpdate: (self) => { motion.skillsIn = self.progress },
    })
    const mm = gsap.matchMedia()
    mm.add('(min-width: 861px)', () => {
      ScrollTrigger.create({
        trigger: root.current, start: 'top top', end: '+=120%', pin: true,
        onUpdate: (self) => { motion.skills = self.progress },
      })
    })
    mm.add('(max-width: 860px)', () => {
      ScrollTrigger.create({
        trigger: root.current, start: 'top 85%', end: 'center center',
        onUpdate: (self) => { motion.skills = self.progress },
      })
    })
    if (motion.reduced) return
    gsap.from('.skills-head > *', {
      y: 40, autoAlpha: 0, stagger: 0.1, duration: 1, ease: 'expo.out',
      scrollTrigger: { trigger: root.current, start: 'top 75%' },
    })
    gsap.from('.legend span', {
      scale: 0, stagger: 0.06, duration: 0.6, ease: 'back.out(2.5)',
      scrollTrigger: { trigger: root.current, start: 'top 40%' },
    })
  }, { scope: root })

  return (
    <section className="skills" id="skills" ref={root}>
      <div className="skills-head">
        <div className="section-label">04 — skills</div>
        <h2 className="big-head">My stack, <em>as keys</em></h2>
        <p className="hint"><span className="desk-only">Hover a key to lift it, click to press.</span><span className="touch-only">Tap a key to press it.</span></p>
      </div>
      <div className="skills-canvas">
        {mount && <Safe3D><SkillsScene /></Safe3D>}
      </div>
      <div className="legend">
        {skillRows.map((r) => (
          <span key={r.label}><i style={{ background: r.color }} />{r.label}</span>
        ))}
      </div>
    </section>
  )
}
