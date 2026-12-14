import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowRight, FiMaximize2, FiX } from 'react-icons/fi'
import { photos, photoSrc } from '../festival'

export default function Gallery() {
  const [params, setParams] = useSearchParams()
  const dialog = useRef<HTMLDialogElement>(null)
  const index = photos.findIndex((p) => p.slug === params.get('photo'))
  const selected = photos[index]
  const select = (step: number) =>
    setParams(
      { photo: photos[(index + step + photos.length) % photos.length].slug },
      { replace: true },
    )
  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal()
    if (!selected && dialog.current?.open) dialog.current?.close()
  }, [selected])
  return (
    <section className="container inner-page">
      <h1>
        Festival <em>gallery</em>
      </h1>
      <p className="lead">
        Flowers, faces and moments from past celebrations in Howrah.
      </p>
      <div className="photo-grid gallery-grid">
        {photos.map((p) => (
          <button key={p.slug} onClick={() => setParams({ photo: p.slug })}>
            <img src={photoSrc(p.slug)} alt={p.alt} loading="lazy" />
            <span>
              {p.title}
              <FiMaximize2 />
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Festival photograph"
        onCancel={() => setParams({}, { replace: true })}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') select(1)
          if (e.key === 'ArrowLeft') select(-1)
        }}
      >
        {selected && (
          <>
            <button
              className="dialog-close"
              aria-label="Close photograph"
              onClick={() => setParams({}, { replace: true })}
            >
              <FiX />
            </button>
            <img src={photoSrc(selected.slug)} alt={selected.alt} />
            <div className="viewer-controls">
              <button
                aria-label="Previous photograph"
                onClick={() => select(-1)}
              >
                <FiArrowLeft />
              </button>
              <div>
                {selected.title}
                <small>
                  {index + 1} of {photos.length}
                </small>
              </div>
              <button aria-label="Next photograph" onClick={() => select(1)}>
                <FiArrowRight />
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}
