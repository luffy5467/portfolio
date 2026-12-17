import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { experience } from '../data.js'
import { motion } from '../store.js'
import { useTilt } from '../hooks/useTilt.js'

export default function Experience() {
  const root = useRef()
  useTilt(root, '.xp-item', { max: 6 })

  useGSAP(() => {
    if (motion.reduced) return
    // the timeline rail draws itself as you scroll
    gsap.fromTo('.rail-fill', { scaleY: 0 }, {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: '.xp-list', start: 'top 70%', end: 'bottom 60%', scrub: true },
    })
    gsap.utils.toArray('.xp-item').forEach((item, i) => {
      gsap.from(item.querySelector('.card'), {
        x: i % 2 ? 120 : -120, rotationY: i % 2 ? -25 : 25, rotationZ: i % 2 ? 3 : -3, autoAlpha: 0,
        duration: 1.2, ease: 'expo.out', transformPerspective: 900,
        scrollTrigger: { trigger: item, start: 'top 82%' },
      })
      gsap.from(item.querySelector('.node'), {
        scale: 0, duration: 0.7, ease: 'back.out(3)',
        scrollTrigger: { trigger: item, start: 'top 70%' },
      })
    })
    gsap.from('.xp-head .char-word', {
      yPercent: 120, stagger: 0.08, duration: 1.1, ease: 'expo.out',
      scrollTrigger: { trigger: '.xp-head', start: 'top 85%' },
    })
  }, { scope: root })

  return (
    <section className="experience" id="experience" ref={root}>
      <div className="section-label">02 — experience</div>
      <h2 className="xp-head big-head">
        <span className="mask"><span className="char-word">Where</span></span>{' '}
        <span className="mask"><span className="char-word"><em>I've</em></span></span>{' '}
        <span className="mask"><span className="char-word">been</span></span>
      </h2>

      <div className="xp-list">
        <div className="rail"><div className="rail-fill" /></div>
        {experience.map((x, i) => (
          <div className={`xp-item ${i % 2 ? 'right' : 'left'}`} key={x.role}>
            <span className="node" />
            <article className={`card c-${x.color}`}>
              <div className="titlebar"><i /><i /><i /><span>{x.file}</span></div>
              <div className="body">
                <div className="meta"><span>{x.org} · {x.place}</span><span>{x.when}</span></div>
                <h3>{x.role}</h3>
                <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
                {x.award && (
                  <div className="award"><span className="medal">🏅</span><div><b>{x.award}</b><br /><small>for leadership and impact</small></div></div>
                )}
              </div>
              <div className="glare" />
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}
