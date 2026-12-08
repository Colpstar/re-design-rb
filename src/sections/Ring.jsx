import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react'
import { img, products } from '../content.js'
import { facing, ringIndex, ringProgress, ringRadius } from '../lib/ring.js'

const COUNT = products.length
const STEP = 360 / COUNT

function useCardWidth() {
  const measure = () => (window.innerWidth > 820 ? 300 : 210)
  const [width, setWidth] = useState(measure)
  useEffect(() => {
    const resize = () => setWidth(measure())
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])
  return width
}

function Card({ product, index, turn, radius, width, onClick }) {
  const light = useTransform(turn, (t) => facing(index * STEP + t))
  const opacity = useTransform(light, [0, 0.15, 1], [0, 0.45, 1])
  const events = useTransform(light, (v) => (v > 0.2 ? 'auto' : 'none'))
  return (
    <div className="slot" style={{ width, transform: `rotateY(${index * STEP}deg) translateZ(${radius}px)` }}>
      <motion.button className={`card ${product.fit}`} style={{ opacity, pointerEvents: events }} onClick={onClick} tabIndex={-1}>
        <img src={img(product.images[0])} alt={product.name} loading="lazy" />
        <span>{product.name}</span>
      </motion.button>
    </div>
  )
}

export default function Ring({ onOpen, scrollTo }) {
  const ref = useRef()
  const [index, setIndex] = useState(0)
  const width = useCardWidth()
  const radius = ringRadius(COUNT, width + 24)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 20 })
  const turn = useTransform(smooth, (p) => -p * (COUNT - 1) * STEP)
  useMotionValueEvent(smooth, 'change', (p) => setIndex(ringIndex(p, COUNT)))
  const product = products[index]

  const go = (i) => {
    const top = ref.current.getBoundingClientRect().top + window.scrollY
    scrollTo(top + ringProgress(i, COUNT) * (ref.current.offsetHeight - window.innerHeight))
  }

  return (
    <section className="ring" id="products" ref={ref} style={{ height: `${COUNT * 32 + 100}vh` }}>
      <div className="pin">
        <div className="ring-head">
          <h2>Our laboratory range</h2>
          <span>{String(index + 1).padStart(2, '0')} / {COUNT}</span>
        </div>
        <div className="ring-view">
          <motion.div className="ring-spin" style={{ z: -radius, rotateY: turn }}>
            {products.map((p, i) => (
              <Card
                key={p.name}
                product={p}
                index={i}
                turn={turn}
                radius={radius}
                width={width}
                onClick={() => (i === index ? onOpen(p) : go(i))}
              />
            ))}
          </motion.div>
        </div>
        <div className="ring-info" aria-live="polite">
          <motion.div key={product.name} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
            <h3>{product.name}</h3>
            <p>{product.text}</p>
          </motion.div>
          <button className="button" onClick={() => onOpen(product)}>View details</button>
          <div className="steps">
            {products.map((p, i) => (
              <button key={p.name} className={i === index ? 'on' : ''} onClick={() => go(i)} aria-label={p.name} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
