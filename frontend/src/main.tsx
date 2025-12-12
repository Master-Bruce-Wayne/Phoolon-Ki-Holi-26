import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Route,Routes, BrowserRouter } from 'react-router-dom'
import './index.css'
// import App from './App.tsx'

// pages
import Home from './pages/Home.tsx'
import Gallery from './pages/Gallery.tsx'
import RegisterIdol from './pages/RegisterIdol.tsx'
import Donation from './pages/Donation.tsx'
import Contact from './pages/Contact.tsx'
import Suggestions from './pages/Suggestions.tsx'
import Login from './pages/Login.tsx'
import Register from './pages/Register.tsx'

// components

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/gallery' element={<Gallery />} />
        <Route path='/registration' element={<RegisterIdol />} />
        <Route path='/donation' element={<Donation />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/suggestions' element={<Suggestions />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
