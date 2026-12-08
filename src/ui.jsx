import { motion } from 'motion/react'
import { contact } from './content.js'

const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 48, rotateX: 14 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, delay, ease }}
      style={{ transformPerspective: 900 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function Chat({ children = 'WhatsApp us', product, className = 'button' }) {
  const text = product ? `?text=${encodeURIComponent(`Hello, I would like to ask about ${product}.`)}` : ''
  return (
    <a className={className} href={`https://wa.me/${contact.whatsapp[0].number}${text}`} target="_blank" rel="noreferrer">
      {children} <span aria-hidden="true">→</span>
    </a>
  )
}
