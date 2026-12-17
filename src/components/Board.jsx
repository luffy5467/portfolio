import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion } from '../store.js'
import { useTilt } from '../hooks/useTilt.js'

const FILTERS = [['all', 'All pins'], ['photos', 'Photos'], ['learning', 'Learning'], ['notes', 'Notes']]

function SaveButton() {
  const [saved, setSaved] = useState(false)
  return (
    <button className={`save ${saved ? 'saved' : ''}`} onClick={() => setSaved((s) => !s)}>
      {saved ? 'Saved ✓' : 'Save'}
    </button>
  )
}

// Pinterest-style moodboard. Filtering animates with GSAP Flip.
export default function Board() {
  const root = useRef()
  const [filter, setFilter] = useState('all')
  useTilt(root, '.pin', { max: 10 })

  useGSAP(() => {
    if (motion.reduced) return
    gsap.from('.board-head > *', {
      y: 50, autoAlpha: 0, stagger: 0.1, duration: 1, ease: 'expo.out',
      scrollTrigger: { trigger: '.board-head', start: 'top 85%' },
    })
    ScrollTrigger.batch('.pin', {
      start: 'top 92%',
      once: true,
      onEnter: (els) => gsap.from(els, {
        y: 90, rotationX: -40, rotationZ: () => gsap.utils.random(-6, 6), autoAlpha: 0, transformPerspective: 900,
        transformOrigin: '50% 0%', stagger: 0.09, duration: 1.1, ease: 'expo.out',
      }),
    })
  }, { scope: root })

  const choose = (f) => {
    if (f === filter) return
    const pins = gsap.utils.toArray('.pin', root.current)
    const state = Flip.getState(pins)
    flushSync(() => setFilter(f)) // apply the new classes now, then animate from the old layout
    Flip.from(state, {
      duration: motion.reduced ? 0 : 0.7, ease: 'power3.inOut', absolute: true, stagger: 0.03,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.5 }),
      onComplete: () => ScrollTrigger.refresh(),
    })
  }

  const show = (cat) => (filter === 'all' || filter === cat ? '' : ' hide')

  return (
    <section className="board" id="board" ref={root}>
      <div className="board-head">
        <div>
          <div className="section-label">05 — moodboard</div>
          <h2 className="big-head">The board <em>/</em><br /><em>bits of me</em></h2>
        </div>
        <div className="chips" role="tablist">
          {FILTERS.map(([k, l]) => (
            <button key={k} role="tab" aria-selected={filter === k} className={`chip ${filter === k ? 'active' : ''}`} onClick={() => choose(k)}>{l}</button>
          ))}
        </div>
      </div>

      <div className="masonry">
        <div className={`pin${show('photos')}`}>
          <div className="card photo">
            <SaveButton />
            <img src="/portrait.jpg" alt="Komal Tej standing in a tech campus atrium" loading="lazy" width="1050" height="1400" />
            <div className="caption"><span>📍 that's me</span><span>2026</span></div>
            <div className="glare" />
          </div>
        </div>

        <div className={`pin${show('notes')}`}>
          <div className="card c-butter">
            <div className="titlebar"><i /><i /><i /><span>currently.md</span></div>
            <div className="body">
              <div className="tag">Currently</div>
              <h3>Building <em>AI features</em> at Tangy Sessions</h3>
              <p>Final-year CSE student, working with AI agents, MCP and full stack product engineering.</p>
            </div>
            <div className="glare" />
          </div>
        </div>

        <div className={`pin${show('notes')}`}>
          <div className="card c-blush">
            <div className="body">
              <p className="quote">"Make the model useful, then make the product feel like magic."</p>
              <p className="sig">— how I work</p>
            </div>
            <div className="glare" />
          </div>
        </div>

        <div className={`pin${show('learning')}`}>
          <div className="card">
            <div className="titlebar"><i /><i /><i /><span>education</span></div>
            <div className="body">
              <div className="tag">Education</div>
              <h3>B.Tech, Computer Science <em>&amp; Engineering</em></h3>
              <div className="meta"><span>CMR College of Engg. &amp; Tech.</span><span>2023 → 2027</span></div>
              <div className="folder-row">
                {['DSA', 'OOP', 'DBMS', 'OS', 'Networks', 'SDLC'].map((f) => <div key={f}>{f}</div>)}
              </div>
            </div>
            <div className="glare" />
          </div>
        </div>

        <div className={`pin${show('photos')}`}>
          <div className="card photo">
            <SaveButton />
            <img src="/heh.jpg" alt="Late-night desk setup with code on the monitor and handwritten notes" loading="lazy" width="736" height="981" />
            <div className="caption"><span>🌙 late night builds</span></div>
            <div className="glare" />
          </div>
        </div>

        <div className={`pin${show('learning')}`}>
          <div className="card c-lilac">
            <div className="titlebar"><i /><i /><i /><span>certificates/</span></div>
            <div className="body">
              <div className="tag">Certifications</div>
              <h3>Anthropic <em>Academy</em></h3>
              <p>Completed programs in Claude AI, Claude Code, MCP, Agent Skills, the Claude API, Amazon Bedrock, Google Vertex AI and AI Fluency.</p>
              <div className="pills">{['Claude Code', 'MCP', 'Agent Skills', 'Bedrock', 'Vertex AI'].map((s) => <span key={s}>{s}</span>)}</div>
            </div>
            <div className="glare" />
          </div>
        </div>

        <div className={`pin${show('notes')}`}>
          <div className="card c-sage">
            <div className="body">
              <div className="tag">Recognition</div>
              <div className="big-emoji">🏅</div>
              <h3>Best Coordinator <em>Award</em></h3>
              <p>The Street Cause, 2025, for leading volunteer teams across community initiatives.</p>
            </div>
            <div className="glare" />
          </div>
        </div>

        <div className={`pin${show('notes')}`}>
          <div className="card c-ink">
            <div className="titlebar"><i /><i /><i /><span>~/location — zsh</span></div>
            <div className="body mono">
              <p><span className="y">$</span> where --am-i</p>
              <p>Hyderabad, Telangana, IN</p>
              <p><span className="y">$</span> open --to</p>
              <p>AI product · full stack · collabs</p>
            </div>
            <div className="glare" />
          </div>
        </div>
      </div>
    </section>
  )
}
