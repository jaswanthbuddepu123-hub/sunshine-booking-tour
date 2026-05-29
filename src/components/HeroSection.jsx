import { Link } from 'react-router-dom'
import '../styles/Home.css'

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-badge">🎒 Admissions Open 2025–26</div>
        <h1 className="hero-title">
          Where Little Stars<br />
          <span>Begin to Shine</span>
        </h1>
        <p className="hero-subtitle">
          Come visit Sunshine Preschool and see why 500+ families trust us with their
          children's earliest learning years. Book your guided centre tour today — it's free!
        </p>
        <div className="hero-actions">
          <Link to="/book-tour" className="btn-primary">📅 Book a Tour</Link>
          <a href="#about" className="btn-outline">Learn More</a>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <strong>500+</strong>
            <span>Happy Families</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <strong>15+</strong>
            <span>Years of Excellence</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <strong>4.9★</strong>
            <span>Parent Rating</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-card big-card">
          <span>🎨</span>
          <p>Creative Arts</p>
        </div>
        <div className="hero-card">
          <span>📚</span>
          <p>Story Time</p>
        </div>
        <div className="hero-card">
          <span>🌱</span>
          <p>Nature Play</p>
        </div>
        <div className="hero-card">
          <span>🎵</span>
          <p>Music & Dance</p>
        </div>
        <div className="floating-bubble b1">✨</div>
        <div className="floating-bubble b2">⭐</div>
        <div className="floating-bubble b3">🌈</div>
      </div>
    </section>
  )
}

export default HeroSection
