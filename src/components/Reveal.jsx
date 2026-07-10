import { useEffect, useRef, useState } from 'react'

/**
 * Reveal wraps its children and fades/slides them into view the first time
 * they cross the viewport threshold. Pure IntersectionObserver + Tailwind
 * transitions — no animation dependency required.
 */
export default function Reveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  as: Tag = 'div',
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(node)
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const offsets = {
    up: 'translate-y-8',
    down: '-translate-y-8',
    left: 'translate-x-8',
    right: '-translate-x-8',
    none: 'translate-y-0',
  }

  return (
    <Tag
      ref={ref}
      className={`transition-all duration-[900ms] ease-editorial will-change-transform ${
        visible ? 'opacity-100 translate-y-0 translate-x-0' : `opacity-0 ${offsets[direction]}`
      } ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
    >
      {children}
    </Tag>
  )
}
