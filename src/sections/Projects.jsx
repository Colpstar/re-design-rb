import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { img, projects } from '../content.js'
import { Reveal } from '../ui.jsx'

function Project({ project }) {
  const ref = useRef()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  // foto "berdiri" saat masuk layar, lalu isinya bergeser lebih lambat
  const rotateX = useTransform(scrollYProgress, [0, 0.4], [32, 0])
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.86, 1])
  const y = useTransform(scrollYProgress, [0, 1], ['-9%', '9%'])
  return (
    <div ref={ref} className="project">
      <motion.figure style={{ rotateX, scale, transformPerspective: 1100 }}>
        <motion.img src={img(project.image)} alt={project.name} loading="lazy" style={{ y }} />
        <figcaption>{project.name}</figcaption>
      </motion.figure>
    </div>
  )
}

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="wrap">
        <Reveal>
          <h2>Laboratories we build</h2>
        </Reveal>
        <div className="project-grid">
          {projects.map((p) => (
            <Project key={p.name} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
