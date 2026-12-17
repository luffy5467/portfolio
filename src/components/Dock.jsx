import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { scrollToId } from '../scroll.js'
import { motion } from '../store.js'

const items = [
  ['top', '🏠', 'Home'],
  ['about', '👋', 'About'],
  ['experience', '💼', 'Work'],
  ['projects', '🧪', 'Projects'],
  ['skills', '🛠️', 'Skills'],
  ['board', '📌', 'Board'],
  ['contact', '💌', 'Contact'],
]

// Mac-style dock used as the mobile navigation (hidden on desktop via CSS)
export default function Dock() {
  const dock = useRef()
  const [active, setActive] = useState('top')

  useGSAP(() => {
    items.forEach(([id]) => {
      const el = document.getElementById(id)
      if (!el) return
      ScrollTrigger.create({
        trigger: el, start: 'top 55%', end: 'bottom 55%',
        onToggle: (self) => self.isActive && setActive(id),
      })
    })
    if (motion.reduced) return
    gsap.from(dock.current, { yPercent: 160, duration: 1, ease: 'expo.out', delay: 1.4 })
  })

  const tap = (id) => (e) => {
    e.preventDefault()
    scrollToId(id)
    if (!motion.reduced) {
      gsap.fromTo(e.currentTarget.querySelector('.ico'), { y: 0 }, { y: -12, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' })
    }
  }

  return (
    <nav className="dock" ref={dock} aria-label="Sections">
      {items.map(([id, icon, label]) => (
        <a key={id} href={`#${id}`} onClick={tap(id)} className={active === id ? 'on' : ''} aria-label={label}>
          <span className="ico">{icon}</span>
          <span className="lbl">{label}</span>
        </a>
      ))}
    </nav>
  )
}
