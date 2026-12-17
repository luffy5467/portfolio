import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import MenuBar from './components/MenuBar.jsx'
import Dock from './components/Dock.jsx'
import Cursor from './components/Cursor.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Board from './components/Board.jsx'
import Contact from './components/Contact.jsx'
import { motion } from './store.js'

export default function App() {
  const wrapper = useRef()

  useGSAP(() => {
    if (motion.reduced) return
    ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.1,
      smoothTouch: false,
      effects: true,
      normalizeScroll: false,
    })
    // fonts change text metrics → recompute trigger positions once loaded
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, { scope: wrapper })

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <MenuBar />
      <div id="smooth-wrapper" ref={wrapper}>
        <div id="smooth-content">
          <main>
            <Hero />
            <Marquee />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Board />
            <Contact />
          </main>
          <footer>© {new Date().getFullYear()} Malaparaju Komal Tej · built with React, three.js &amp; GSAP on komal.os</footer>
        </div>
      </div>
      <Dock />
    </>
  )
}
