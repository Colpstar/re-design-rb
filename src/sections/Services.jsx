import { motion, useMotionValue, useSpring } from 'motion/react'
import { services } from '../content.js'
import { Reveal } from '../ui.jsx'

// kartu miring mengikuti kursor
function Tilt({ children }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 160, damping: 16 })
  const rotateY = useSpring(ry, { stiffness: 160, damping: 16 })
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    rx.set(-((e.clientY - box.top) / box.height - 0.5) * 18)
    ry.set(((e.clientX - box.left) / box.width - 0.5) * 18)
  }
  const leave = () => {
    rx.set(0)
    ry.set(0)
  }
  return (
    <motion.article className="tilt" style={{ rotateX, rotateY, transformPerspective: 800 }} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </motion.article>
  )
}

export default function Services() {
  return (
    <section className="wrap services" id="services">
      <Reveal>
        <h2>From first drawing to long-term care</h2>
        <p className="lead">Premium materials, strict quality control and fair pricing, handled by one team.</p>
      </Reveal>
      <div className="service-grid">
        {services.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.1}>
            <Tilt>
              <b>{String(i + 1).padStart(2, '0')}</b>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
