// Plain mutable state shared between GSAP (writes) and three.js frames (reads).
// No React re-renders needed: useFrame reads these every frame.
export const motion = {
  pointer: { x: 0, y: 0 },
  hero: 0,   // 0 → 1 as the hero scrolls out
  skills: 0, // 0 → 1 across the pinned skills section (rotation)
  skillsIn: 0, // 0 → 1 as the skills section scrolls into view (keys pop in)
  reduced: typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
}

if (typeof window !== 'undefined') {
  window.addEventListener('pointermove', (e) => {
    motion.pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    motion.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
  }, { passive: true })
}

// progress values, clamped and NaN-safe for use in render loops
export const prog = (v) => (Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0)
