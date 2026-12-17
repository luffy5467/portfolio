import { ScrollSmoother } from 'gsap/ScrollSmoother'

// smooth-scroll to a section (works with or without ScrollSmoother)
export function scrollToId(id) {
  const el = id === 'top' ? document.body : document.getElementById(id)
  if (!el) return
  const smoother = ScrollSmoother.get()
  if (smoother) smoother.scrollTo(id === 'top' ? 0 : el, true, 'top 48px')
  else el.scrollIntoView({ behavior: 'smooth' })
}
