import { motion, useScroll } from 'motion/react'
import { img } from '../content.js'
import { Chat } from '../ui.jsx'

const LINKS = [['products', 'Products'], ['services', 'Services'], ['projects', 'Projects'], ['contact', 'Contact']]

export default function Nav() {
  const { scrollYProgress } = useScroll()
  return (
    <header className="nav">
      <a href="#top" className="logo">
        <img src={img('robust-multilab-solusindo-logo-scaled-768x188.png')} alt="PT. Robust Multilab Solusindo" />
      </a>
      <nav>
        {LINKS.map(([id, name]) => (
          <a key={id} href={`#${id}`}>{name}</a>
        ))}
      </nav>
      <Chat>Get a quote</Chat>
      <motion.i className="progress" style={{ scaleX: scrollYProgress }} />
    </header>
  )
}
