import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { img } from '../content.js'
import { Chat } from '../ui.jsx'

// z = kedalaman dalam piksel; makin besar makin dekat ke penonton
const PIECES = [
  { name: 'fume', file: 'FHP-Cover.png', z: 0 },
  { name: 'safety', file: 'Bio-Safety-Cabinet.png', z: -220 },
  { name: 'storage', file: 'Chemical-Storage-Ductless-Flammable.png', z: -140 },
  { name: 'balance', file: 'Balance-Table-2-Pad-768x768.png', z: 170 },
  { name: 'cabinet', file: 'jas-lab-cabinet.png', z: -380 },
]

function Piece({ piece, index, scroll }) {
  // benda yang dekat melaju lebih cepat melewati kamera saat digulir
  const z = useTransform(scroll, [0, 1], [piece.z, piece.z + 420 + piece.z * 0.5])
  return (
    <motion.div className={`piece ${piece.name}`} style={{ z }}>
      <motion.div
        initial={{ opacity: 0, y: -160, rotateY: 50 }}
        animate={{ opacity: 1, y: 0, rotateY: 0 }}
        transition={{ duration: 1.3, delay: 0.15 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="bob" style={{ animationDelay: `${-index * 1.7}s` }}>
          <img src={img(piece.file)} alt="" />
        </div>
      </motion.div>
      <i className="shadow" />
    </motion.div>
  )
}

export default function Hero() {
  const ref = useRef()
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 20 })
  const textY = useTransform(smooth, [0, 1], [0, -160])
  const fade = useTransform(smooth, [0, 0.7], [1, 0])
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-14, 14]), { stiffness: 60, damping: 18 })
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [9, -9]), { stiffness: 60, damping: 18 })

  useEffect(() => {
    if (still) return
    const move = (e) => {
      x.set(e.clientX / window.innerWidth - 0.5)
      y.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [still, x, y])

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="floor" aria-hidden="true" />
      <div className="scene" aria-hidden="true">
        <motion.div className="world" style={{ rotateX, rotateY }}>
          {PIECES.map((piece, i) => (
            <Piece key={piece.name} piece={piece} index={i} scroll={still ? scrollYProgress : smooth} />
          ))}
        </motion.div>
      </div>
      <motion.div className="wrap hero-text" style={{ y: textY, opacity: fade }}>
        <span className="kicker">PT. Robust Multilab Solusindo</span>
        <h1>
          One stop total <em>laboratory solution</em>
        </h1>
        <p>Design, production and installation of laboratory furniture in Indonesia, backed by over 20 years of experience.</p>
        <div className="actions">
          <Chat>Free consultation</Chat>
          <a className="link" href="#products">Explore products ↓</a>
        </div>
      </motion.div>
    </section>
  )
}
