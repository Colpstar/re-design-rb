import { useEffect, useRef, useState } from 'react'
import { img } from '../content.js'
import { Chat } from '../ui.jsx'

export default function Detail({ product, onClose }) {
  const ref = useRef()
  const [shown, setShown] = useState(product)
  const [picture, setPicture] = useState(0)

  useEffect(() => {
    if (!product) return
    setShown(product)
    setPicture(0)
    ref.current.showModal()
  }, [product])

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} data-lenis-prevent>
      {shown && (
        <div className="detail">
          <button className="close" onClick={() => ref.current.close()} aria-label="Close">×</button>
          <div className="gallery">
            <img className="big" src={img(shown.images[picture] ?? shown.images[0])} alt={shown.name} />
            {shown.images.length > 1 && (
              <div className="thumbs">
                {shown.images.map((file, i) => (
                  <button key={file} className={i === picture ? 'on' : ''} onClick={() => setPicture(i)} aria-label={`Picture ${i + 1}`}>
                    <img src={img(file)} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div>
            <h2>{shown.name}</h2>
            <p>{shown.text}</p>
            <ul>
              {shown.specs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <Chat product={shown.name}>Ask about this product</Chat>
          </div>
        </div>
      )}
    </dialog>
  )
}
