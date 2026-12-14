import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { FiChevronRight } from 'react-icons/fi'
import { photos, photoSrc } from '../festival'
export default function ParticipationPage({
  name,
  introduction,
  children,
  photo = 0,
}: {
  name: string
  introduction: string
  children: ReactNode
  photo?: number
}) {
  const picture = photos[photo]
  return (
    <section className="container inner-page">
      <div className="crumb">
        <Link to="/">Home</Link>
        <FiChevronRight />
        {name}
      </div>
      <div className="participation">
        <div>
          <h1>{name}</h1>
          <p className="lead">{introduction}</p>
          {children}
        </div>
        <figure>
          <img src={photoSrc(picture.slug)} alt={picture.alt} />
          <figcaption>{picture.title} · Festival archive</figcaption>
        </figure>
      </div>
    </section>
  )
}
