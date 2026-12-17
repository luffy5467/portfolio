import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import SplitText from './SplitText.jsx'
import { motion } from '../store.js'

const TEXT = 'I turn ideas into AI products people can actually use. From LLM agents and MCP tools to React interfaces and Supabase backends, I like owning the whole stack and making it feel effortless.'

const stats = [
  ['2', 'roles at Tangy Sessions'],
  ['4', 'AI & full stack projects'],
  ['90%+', 'liveness model accuracy'],
  ['🏅', 'Best Coordinator Award'],
]

export default function About() {
  const root = useRef()

  useGSAP(() => {
    if (motion.reduced) return
    // words light up one by one as you scroll through the paragraph
    gsap.fromTo('.about-text .word', { opacity: 0.14 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: '.about-text', start: 'top 80%', end: 'bottom 45%', scrub: true },
    })
    gsap.from('.stat', {
      y: 60, rotateX: -60, autoAlpha: 0, transformOrigin: '50% 100%', stagger: 0.1, duration: 1, ease: 'expo.out',
      scrollTrigger: { trigger: '.stats', start: 'top 85%' },
    })
  }, { scope: root })

  return (
    <section className="about" id="about" ref={root}>
      <div className="section-label">01 — about</div>
      <p className="about-text"><SplitText text={TEXT} by="word" /></p>
      <div className="stats">
        {stats.map(([n, l]) => (
          <div className="stat" key={l}><b>{n}</b><span>{l}</span></div>
        ))}
      </div>
    </section>
  )
}
