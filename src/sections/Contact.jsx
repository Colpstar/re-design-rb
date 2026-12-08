import { contact, img } from '../content.js'
import { Chat, Reveal } from '../ui.jsx'

export default function Contact() {
  return (
    <footer id="contact">
      <div className="wrap">
        <Reveal className="contact-top">
          <h2>Planning a new laboratory?</h2>
          <div className="actions">
            <Chat />
            <a className="button ghost" href={contact.brochure} target="_blank" rel="noreferrer">Download brochure</a>
            <a className="button ghost" href={contact.inaproc} target="_blank" rel="noreferrer">INAPROC catalogue</a>
          </div>
        </Reveal>
        <div className="contact-grid">
          <div>
            <h3>Head office</h3>
            <p>{contact.office}</p>
          </div>
          <div>
            <h3>Factory</h3>
            <p>{contact.factory}</p>
          </div>
          <div>
            <h3>Talk to us</h3>
            <p>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <br />
              <a href="tel:+62217354878">{contact.phone}</a>
              {contact.whatsapp.map((w) => (
                <span key={w.number}>
                  <br />
                  <a href={`https://wa.me/${w.number}`} target="_blank" rel="noreferrer">{w.label}</a>
                </span>
              ))}
            </p>
          </div>
        </div>
        <div className="legal">
          <img src={img('robust-multilab-solusindo-logo-white-scaled-768x188.png')} alt="" />
          <span>Redesign concept, not the official website · Content from robust-chemical.com</span>
        </div>
      </div>
    </footer>
  )
}
