import { lazy, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Safe3D from './Safe3D.jsx'
import SplitText from './SplitText.jsx'
import Socials from './Socials.jsx'
import { links } from '../data.js'
import { motion } from '../store.js'
import { scrollToId } from '../scroll.js'

const HeroScene = lazy(() => import('../three/HeroScene.jsx'))

export default function Hero() {
  const root = useRef()

  useGSAP(() => {
    // scroll progress feeds the 3D scene (computer spins away + shapes scatter)
    ScrollTrigger.create({
      trigger: root.current, start: 'top top', end: 'bottom top',
      onUpdate: (self) => { motion.hero = self.progress },
    })
    if (motion.reduced) return

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.35 })
    tl.from('.char', { yPercent: 115, rotate: 10, duration: 1.3, stagger: 0.045 })
      .from('.sticker', { scale: 0, rotate: -40, duration: 0.9, ease: 'back.out(2.2)' }, '-=0.9')
      .from('.fade-up', { y: 34, autoAlpha: 0, duration: 1.1, stagger: 0.09 }, '-=0.8')
      .from('.hero-canvas', { autoAlpha: 0, duration: 1.8 }, 0.1)

    // copy drifts up and fades as you leave the hero
    gsap.to('.hero-copy', {
      yPercent: -30, autoAlpha: 0, ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top top', end: '85% top', scrub: true },
    })
  }, { scope: root })

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-canvas" aria-hidden="true">
        <Safe3D>
          <HeroScene />
        </Safe3D>
      </div>

      <div className="hero-copy">
        <div className="eyebrow fade-up">AI Product Engineer · Tangy Sessions</div>
        <h1>
          <SplitText text="Komal" />
          <span className="line2">
            <SplitText text="Tej" className="italic" />
            <span className="sticker">✦ hi there</span>
          </span>
        </h1>
        <p className="lede fade-up">
          I build <b>AI-powered products</b> end to end: agents and LLM workflows,
          React frontends, Supabase backends, and the deep learning models in between.
          CSE undergrad at CMR College of Engineering &amp; Technology.
        </p>
        <div className="cta-row fade-up">
          <a href="#projects" className="btn dark" onClick={(e) => { e.preventDefault(); scrollToId('projects') }}>See my work ↓</a>
          <a href={links.resume} className="btn" target="_blank" rel="noopener">resume.pdf ⇩</a>
        </div>
        <Socials className="fade-up" />
      </div>

      <div className="scroll-hint fade-up"><span />scroll</div>
    </section>
  )
}
