import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import Nav from './sections/Nav.jsx'
import Hero from './sections/Hero.jsx'
import Ring from './sections/Ring.jsx'
import Detail from './sections/Detail.jsx'
import Services from './sections/Services.jsx'
import Projects from './sections/Projects.jsx'
import Clients from './sections/Clients.jsx'
import Contact from './sections/Contact.jsx'

export default function App() {
  const lenis = useRef(null)
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis.current = new Lenis({ autoRaf: true, lerp: 0.085, anchors: true })
    return () => {
      lenis.current.destroy()
      lenis.current = null
    }
  }, [])

  useEffect(() => {
    if (open) lenis.current?.stop()
    else lenis.current?.start()
  }, [open])

  const scrollTo = (y) => (lenis.current ? lenis.current.scrollTo(y) : window.scrollTo(0, y))

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ring onOpen={setOpen} scrollTo={scrollTo} />
        <Services />
        <Projects />
        <Clients />
      </main>
      <Contact />
      <Detail product={open} onClose={() => setOpen(null)} />
    </>
  )
}
