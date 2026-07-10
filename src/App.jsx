import { useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './views/Home.jsx'
import About from './views/About.jsx'
import AppointmentGuide from './views/AppointmentGuide.jsx'
import Reviews from './views/Reviews.jsx'
import Contact from './views/Contact.jsx'
import Booking from './views/Booking.jsx'

const VIEWS = {
  home: Home,
  about: About,
  appointment: AppointmentGuide,
  reviews: Reviews,
  contact: Contact,
  booking: Booking,
}

export default function App() {
  const [view, setView] = useState('home')
  const ActiveView = VIEWS[view] ?? Home

  return (
    <div className="min-h-screen bg-pearl">
      <Header view={view} setView={setView} />
      <ActiveView setView={setView} />
      <Footer setView={setView} />
    </div>
  )
}
