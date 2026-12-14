import { Link } from 'react-router-dom'
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCalendar,
  FiMapPin,
  FiUsers,
} from 'react-icons/fi'
import Flower from '../Flower'
import { festival, photos, photoSrc } from '../festival'

function InvitationArt() {
  return (
    <div className="invitation-art">
      <svg width="0" height="0" aria-hidden="true" className="clip-defs">
        <defs>
          <clipPath id="arch" clipPathUnits="objectBoundingBox">
            <path d="M0 1V.35Q0 .29 .09 .285Q.09 .19 .21 .18Q.23 .105 .35 .105Q.44 .104 .5 0Q.56 .104 .65 .105Q.77 .105 .79 .18Q.91 .19 .91 .285Q1 .29 1 .35V1Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="arch-outer">
        <div className="arch-inner">
          <img
            className="arch-image"
            src="/images/laddu-gopal.webp"
            alt="Painted invitation featuring Laddu Gopal in a lotus garden"
            fetchPriority="high"
          />
        </div>
      </div>
      <div className="art-caption">
        <span />
        <Flower />
        <span />
      </div>
    </div>
  )
}
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-decoration left">
          <Flower />
        </div>
        <div className="hero-decoration right">
          <Flower />
        </div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="invitation-line">
              <span /> <span lang="hi">श्री कृष्णाय नमः</span> <span />
            </div>
            <h1>
              Phoolon <em>Ki Holi</em>
            </h1>
            <p className="hero-subtitle">Laddu Gopal ke Sang</p>
            <p className="intro">
              An invitation to celebrate with flowers, music and devotion in the
              heart of Howrah.
            </p>
            <div className="actions">
              <Link className="button" to="/registration">
                Join the celebration <FiArrowUpRight />
              </Link>
              <Link className="text-link" to="/gallery">
                View gallery <FiArrowRight />
              </Link>
            </div>
          </div>
          <InvitationArt />
        </div>
      </section>
      <section className="event-band" aria-label="Festival details">
        <div className="container details">
          <div>
            <FiCalendar />
            <div>
              <span>Provisional date</span>
              <strong>{festival.date}</strong>
            </div>
          </div>
          <div>
            <FiMapPin />
            <div>
              <span>Location</span>
              <strong>
                Howrah, <span className="place-name">West Bengal</span>
              </strong>
            </div>
          </div>
          <div>
            <FiUsers />
            <div>
              <span>Presented by</span>
              <strong>{festival.organiser}</strong>
            </div>
          </div>
        </div>
      </section>
      <section id="festival" className="container story">
        <figure>
          <img
            src={photoSrc('flower-offering')}
            alt={photos[0].alt}
            loading="lazy"
          />
          <figcaption>From the festival archive · Howrah</figcaption>
        </figure>
        <div>
          <h2>
            A Holi played <em>with flowers.</em>
          </h2>
          <p>
            Families bring their Laddu Gopal idols to celebrate together.
            Marigolds, roses and a shared love for Krishna turn the gathering
            into Phoolon Ki Holi.
          </p>
          <p>
            For the upcoming celebration, we’re holding {festival.weekday},{' '}
            {festival.date}. The organising team will share the venue and
            timings once confirmed.
          </p>
          <a className="text-link" href="/phoolon-ki-holi.ics" download>
            Save the provisional date <FiCalendar />
          </a>
        </div>
      </section>
      <section className="archive-section">
        <div className="container">
          <div className="section-head">
            <h2>
              Festival <em>memories</em>
            </h2>
            <Link className="text-link" to="/gallery">
              Open gallery <FiArrowRight />
            </Link>
          </div>
          <div className="photo-grid">
            {photos.slice(1, 4).map((p) => (
              <Link to={'/gallery?photo=' + p.slug} key={p.slug}>
                <img src={photoSrc(p.slug)} alt={p.alt} loading="lazy" />
                <span>
                  {p.title} <FiArrowUpRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
