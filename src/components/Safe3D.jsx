import { Component, Suspense } from 'react'

// If WebGL is unavailable or a 3D scene throws, hide that scene instead of blanking the page.
export default class Safe3D extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(err) { console.warn('3D scene disabled:', err?.message) }
  render() {
    if (this.state.failed) return null
    return <Suspense fallback={null}>{this.props.children}</Suspense>
  }
}
