import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { links } from '../data.js'
import { motion } from '../store.js'

export default function Contact() {
  const root = useRef()

  useGSAP(() => {
    if (motion.reduced) return
    // the dialog window "opens" like an OS window
    gsap.from('.dialog', {
      scale: 0.6, rotationX: -50, y: 120, autoAlpha: 0, transformPerspective: 1000, duration: 1.3, ease: 'expo.out',
      scrollTrigger: { trigger: root.current, start: 'top 75%' },
    })
    gsap.from('.dialog .icon', {
      rotate: -200, scale: 0, duration: 1.2, ease: 'back.out(2)', delay: 0.3,
      scrollTrigger: { trigger: root.current, start: 'top 75%' },
    })

    // magnetic buttons
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) return
    const offs = gsap.utils.toArray('.magnetic', root.current).map((btn) => {
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'elastic.out(1, 0.4)' })
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'elastic.out(1, 0.4)' })
      const move = (e) => {
        const r = btn.getBoundingClientRect()
        xTo((e.clientX - r.left - r.width / 2) * 0.35)
        yTo((e.clientY - r.top - r.height / 2) * 0.35)
      }
      const leave = () => { xTo(0); yTo(0) }
      btn.addEventListener('pointermove', move)
      btn.addEventListener('pointerleave', leave)
      return () => { btn.removeEventListener('pointermove', move); btn.removeEventListener('pointerleave', leave) }
    })
    return () => offs.forEach((f) => f())
  }, { scope: root })

  return (
    <section className="contact" id="contact" ref={root}>
      <div className="dialog">
        <div className="titlebar"><i /><i /><i /><span>new_message.app</span></div>
        <div className="body">
          <div className="icon">💌</div>
          <div>
            <h2>Let's build<br /><em>something together.</em></h2>
            <p>Open to AI product work, full stack roles and fun side projects. Drop a message and I'll get back to you.</p>
            <div className="btns">
              <a className="btn dark magnetic" href={links.email}>Say hello →</a>
              <a className="btn magnetic" href={links.linkedin} target="_blank" rel="noopener">LinkedIn</a>
              <a className="btn magnetic" href={links.github} target="_blank" rel="noopener">GitHub</a>
              <a className="btn magnetic" href={links.resume} target="_blank" rel="noopener">Resume</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
