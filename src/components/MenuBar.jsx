import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { scrollToId } from '../scroll.js'
import { motion } from '../store.js'

const items = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['board', 'Board'],
  ['contact', 'Contact'],
]

export default function MenuBar() {
  const bar = useRef()
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
    tick()
    const id = setInterval(tick, 15000)
    return () => clearInterval(id)
  }, [])

  useGSAP(() => {
    if (motion.reduced) return
    gsap.from(bar.current, { yPercent: -110, duration: 1.1, ease: 'expo.out', delay: 0.2 })
  })

  const go = (id) => (e) => { e.preventDefault(); scrollToId(id) }

  return (
    <header className="menubar" ref={bar}>
      <a href="#top" className="logo" onClick={go('top')}><i />komal.os</a>
      <nav>
        {items.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={go(id)}>{label}</a>
        ))}
      </nav>
      <div className="right">
        <span><span className="status-dot" />Hyderabad, IN</span>
        <span className="clock">{time}</span>
      </div>
    </header>
  )
}
