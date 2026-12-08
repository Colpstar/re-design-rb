import { clients, img } from '../content.js'
import { Reveal } from '../ui.jsx'

const half = Math.ceil(clients.length / 2)

function Row({ names, back }) {
  return (
    <div className={`marquee ${back ? 'back' : ''}`}>
      <div>
        {[...names, ...names].map((name, i) => (
          <img key={i} src={img(`${name}.png`)} alt={i < names.length ? name.replaceAll('-', ' ') : ''} loading="lazy" />
        ))}
      </div>
    </div>
  )
}

export default function Clients() {
  return (
    <section className="clients">
      <Reveal className="wrap">
        <h2>Trusted by industry, research and education</h2>
      </Reveal>
      <Row names={clients.slice(0, half)} />
      <Row names={clients.slice(half)} back />
    </section>
  )
}
