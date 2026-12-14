import { useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import {
  FiArrowUpRight,
  FiMenu,
  FiX,
  FiInstagram,
  FiYoutube,
} from 'react-icons/fi'
import Flower from './Flower'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import RegisterIdol from './pages/RegisterIdol'
import Donation from './pages/Donation'
import Suggestions from './pages/Suggestions'
import { Stream } from './pages/Community'
import Login from './pages/Login'
import Register from './pages/Register'
import { festival } from './festival'
import './App.css'

function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Phoolon Ki Holi home">
      <Flower />
      <span>Phoolon Ki Holi</span>
    </Link>
  )
}
const links = [
  ['Home', '/'],
  ['The festival', '/#festival'],
  ['Gallery', '/gallery'],
  ['Contact', '/contact'],
]
function Header() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()
  return (
    <header className="header">
      <div className="container header-inner">
        <Brand />
        <nav
          aria-label="Main navigation"
          className={open ? 'nav open' : 'nav'}
          id="festival-nav"
        >
          {links.map(([name, url]) => (
            <Link
              key={url}
              onClick={() => setOpen(false)}
              aria-current={url === pathname + hash ? 'page' : undefined}
              to={url}
            >
              {name}
            </Link>
          ))}
        </nav>
        <Link
          className="button small nav-cta"
          onClick={() => setOpen(false)}
          to="/registration"
        >
          Participate <FiArrowUpRight />
        </Link>
        <button
          className="menu-toggle"
          aria-controls="festival-nav"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  )
}
function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <div>
          <Brand />
          <p>{festival.organiser} · Howrah</p>
        </div>
        <div className="footer-links">
          <Link to="/donation">Contribute</Link>
          <Link to="/suggestions">Suggestions</Link>
          <Link to="/live-stream">Live stream</Link>
          <Link to="/login">Sign in</Link>
        </div>
        <div className="social">
          <a aria-label="Instagram" href={festival.instagram}>
            <FiInstagram />
          </a>
          <a aria-label="YouTube" href={festival.youtube}>
            <FiYoutube />
          </a>
        </div>
      </div>
    </footer>
  )
}
export default function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
    const title =
      document.querySelector('h1')?.textContent?.trim() || 'Festival'
    document.title =
      pathname === '/'
        ? 'Phoolon Ki Holi 2027 · Howrah'
        : title + ' · Phoolon Ki Holi'
  }, [pathname, hash])
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header key={pathname + hash} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/registration" element={<RegisterIdol />} />
          <Route path="/contact" element={<Contact />} />
          {['/donation', '/support'].map((path) => (
            <Route key={path} path={path} element={<Donation />} />
          ))}
          <Route path="/suggestions" element={<Suggestions />} />
          {['/live-stream', '/live'].map((path) => (
            <Route key={path} path={path} element={<Stream />} />
          ))}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/signup" element={<Register />} />
          <Route
            path="*"
            element={
              <section className="container inner-page">
                <h1>Page not found</h1>
                <Link to="/" className="button">
                  Return home
                </Link>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
