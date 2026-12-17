// Splits text into masked characters (.char) or words (.word) for GSAP to animate.
export default function SplitText({ text, by = 'char', className = '' }) {
  if (by === 'word') {
    return text.split(' ').map((w, i) => (
      <span key={i} className={`word ${className}`}>{w}{' '}</span>
    ))
  }
  return (
    <span className={`line-mask ${className}`} aria-label={text}>
      {[...text].map((c, i) => (
        <span key={i} className="char" aria-hidden="true">{c === ' ' ? '\u00a0' : c}</span>
      ))}
    </span>
  )
}
