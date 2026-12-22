import './App.css'
import { useState } from 'react'
import Services from './pages/Services'
import Specialists from './pages/Specialists'
import About from './pages/About'
import Booking from './pages/Booking'
import Auth from './pages/Auth'
import MyAppointments from './pages/MyAppointments'

function App() {
  const [showServices, setShowServices] = useState(false)
  const [showSpecialists, setShowSpecialists] = useState(false)
  const [showAbout, setShowAbout] = useState(false)
  const [showBooking, setShowBooking] = useState(false)
  const [showAuth, setShowAuth] = useState(false)
  const [showMyAppointments, setShowMyAppointments] = useState(false)

  if (showAuth) {
    return (
      <Auth
        onLogin={() => {
          setShowAuth(false)
          setShowBooking(true)
        }}
      />
    )
  }

  if (showBooking) {
    return <Booking />
  }
  if (showMyAppointments) {
    return <MyAppointments />
  }

  if (showServices) {
    return <Services onBook={() => setShowAuth(true)} />
  }

  if (showSpecialists) {
    return <Specialists onBook={() => setShowAuth(true)} />
  }

  if (showAbout) {
    return <About />
  }

  return (
    <main className="home-page">
      <nav className="navbar">
        <div className="brand">ELEGANCE</div>

        <div className="nav-links">

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              setShowServices(true)
            }}
          >
            خدمات
          </a>

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              setShowSpecialists(true)
            }}
          >
            متخصصان
          </a>

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              setShowAbout(true)
            }}
          >
            درباره ما
          </a>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
  <button
    className="booking-btn"
    onClick={() => setShowMyAppointments(true)}
  >
    نوبت‌های من
  </button>

  <button
    className="booking-btn"
    onClick={() => setShowAuth(true)}
  >
    رزرو نوبت
  </button>
</div>
      </nav>

      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">
            BEAUTY • CARE • ELEGANCE
          </span>

          <h1>
  زیبایی تو،
  <br />
  هنر ماست.
</h1>
          <p>
            تجربه‌ای متفاوت از زیبایی و آرامش،
            در فضایی لوکس و دلنشین.
          </p>

          <button
            className="main-btn"
            onClick={() => setShowServices(true)}
          >
            مشاهده خدمات
          </button>
        </div>

        <div className="hero-decoration">
          <div className="gold-circle"></div>
          <div className="image-placeholder">
            <span>YOUR BEAUTY STORY</span>
          </div>
        </div>
      </section>

      <section className="welcome-section">
        <span>WELCOME TO OUR SALON</span>
        <h2>زیبایی، در جزئیات معنا پیدا می‌کند.</h2>
        <p>
          با ما لحظاتی از مراقبت، آرامش و زیبایی را تجربه کنید.
        </p>
      </section>
    </main>
  )
}

export default App