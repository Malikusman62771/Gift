import { Link } from 'react-router-dom'
import FloatingHearts from '../components/FloatingHearts'
import Countdown from '../components/Countdown'

function Home() {
  return (
    <div className="page home-page">
      <FloatingHearts />

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">For the queen of my heart.  EMAN USMAN</span>
          <h1>Happy Birthday, My Queen 👑 Eman❤️</h1>
          <p>
            Every day with you turns into a beautiful memory. Here is a little celebration of
            our love, our laughter, and the life we share.
          </p>

          <div className="hero-actions">
            <Link to="/gallery" className="btn btn-primary">
              View Memories
            </Link>
            <Link to="/surprise" className="btn btn-secondary">
              Open Your Surprise
            </Link>
          </div>

          <div className="stats-grid">
            <div>
              <strong>365+</strong>
              <span>Smiles</span>
            </div>
            <div>
              <strong>10+</strong>
              <span>Dreams</span>
            </div>
            <div>
              <strong>1000+</strong>
              <span>Heartbeats</span>
            </div>
          </div>
        </div>

        <aside className="hero-card">
          <p className="card-label">Love Note</p>
          <h2>Thank you for being my everything.</h2>
          <p>
            Your kindness, strength, and smile light up my world. I am grateful for every moment
            we spend together.
          </p>
        </aside>
      </section>

      <Countdown targetDate="2026-05-16T00:00:00" />
    </div>
  )
}

export default Home
