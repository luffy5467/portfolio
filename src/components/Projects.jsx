import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { projects } from '../data.js'
import { motion } from '../store.js'
import { useTilt } from '../hooks/useTilt.js'

// Pinned section: vertical scroll drives a horizontal track of 3D project windows.
export default function Projects() {
  const root = useRef()
  const track = useRef()
  useTilt(root, '.project', { max: 8 })

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 861px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => track.current.scrollWidth - window.innerWidth
      const tween = gsap.to(track.current, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: () => `+=${distance()}`,
          pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
        },
      })
      // each card swings in from a 3D angle as it enters the viewport horizontally
      gsap.utils.toArray('.project', root.current).forEach((card) => {
        gsap.fromTo(card, { rotationY: -35, z: -200, autoAlpha: 0.3 }, {
          rotationY: 0, z: 0, autoAlpha: 1, ease: 'power2.out', transformPerspective: 1100,
          scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 95%', end: 'left 45%', scrub: true },
        })
      })
      gsap.to('.progress-fill', {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, scrub: true },
      })
    })
    mm.add('(max-width: 860px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.project', root.current).forEach((card) => {
        gsap.from(card, { y: 80, rotationX: -30, autoAlpha: 0, duration: 1, ease: 'expo.out', transformPerspective: 900,
          scrollTrigger: { trigger: card, start: 'top 88%' } })
      })
    })
  }, { scope: root })

  return (
    <section className="projects" id="projects" ref={root}>
      <div className="h-track" ref={track}>
        <div className="projects-intro">
          <div className="section-label">03 — projects</div>
          <h2 className="big-head">Things<br /><em>I've built</em></h2>
          <p>Machine learning research, computer vision and real-time apps.<span className="desk-only"> Keep scrolling →</span></p>
        </div>
        {projects.map((p) => (
          <div className="project" key={p.n}>
            <article className={`card c-${p.color}`}>
              <div className="titlebar"><i /><i /><i /><span>{p.file}</span></div>
              <div className="body">
                <div className="p-top"><span className="p-num">{p.n}</span><span className="tag">{p.kind}</span></div>
                {p.stat && <div className="big-num">{p.stat}</div>}
                <h3>{p.title} <em>{p.em}</em></h3>
                <p>{p.text}</p>
                <div className="pills">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
              </div>
              <div className="glare" />
            </article>
          </div>
        ))}
      </div>
      <div className="progress"><div className="progress-fill" /></div>
    </section>
  )
}
