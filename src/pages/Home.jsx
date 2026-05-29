import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import '../styles/Home.css'

const features = [
  {
    icon: '🎓',
    title: 'Qualified Educators',
    desc: 'All our teachers hold Early Childhood Education certifications and undergo regular training.',
  },
  {
    icon: '🏡',
    title: 'Safe & Nurturing Space',
    desc: 'CCTV monitored, child-proofed classrooms with soft play areas and hygienic meals.',
  },
  {
    icon: '🧩',
    title: 'Play-Based Learning',
    desc: 'We follow the internationally recognised Reggio Emilia approach to early childhood education.',
  },
  {
    icon: '🌍',
    title: 'Multilingual Environment',
    desc: 'Children are gently introduced to English, Hindi, and Telugu from a very young age.',
  },
  {
    icon: '🍎',
    title: 'Nutrition Programme',
    desc: 'Balanced, home-style meals and snacks planned by a certified child nutritionist.',
  },
  {
    icon: '🤝',
    title: 'Parent Partnership',
    desc: 'Weekly updates, monthly parent-teacher meetings, and an open-door policy all year.',
  },
]

const testimonials = [
  {
    text: 'Booking the tour was so easy, and when we visited, we fell in love. Our daughter has been here for 2 years now and thrives every single day.',
    name: 'Priya Sharma',
    child: 'Mother of Ananya, 4 yrs',
  },
  {
    text: 'The staff genuinely care. The centre tour gave us all the confidence we needed. Best decision we made for our son.',
    name: 'Ravi Konduru',
    child: 'Father of Arjun, 3 yrs',
  },
  {
    text: 'Clean, safe, and full of warmth. Sunshine Preschool felt like a second home from the moment we walked in during the tour.',
    name: 'Meena Reddy',
    child: 'Mother of Ishaan, 3.5 yrs',
  },
]

function Home() {
  return (
    <>
      <HeroSection />

      <section className="about-section" id="about">
        <div className="about-inner">
          <span className="section-label">Why Choose Us</span>
          <h2 className="section-title">Everything a Child Needs to Grow</h2>
          <p className="section-subtitle">
            From creative play to structured learning, our programme is designed to build
            confidence, curiosity, and a genuine love for coming to school.
          </p>
          <div className="features-grid">
            {features.map((f, i) => (
              <div className="feature-card" key={i}>
                <span className="feature-icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="about-inner">
          <span className="section-label">Parent Stories</span>
          <h2 className="section-title" style={{ marginBottom: '36px' }}>What Families Say</h2>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div className="testimonial-card" key={i}>
                <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <strong>{t.name}</strong>
                  <span>{t.child}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-banner">
          <h2>Ready to Visit Us?</h2>
          <p>
            Book a free guided tour of our centre. Meet our teachers, explore the classrooms,
            and let your child experience the Sunshine difference.
          </p>
          <Link to="/book-tour" className="btn-white">📅 Book Your Free Tour</Link>
        </div>
      </section>
    </>
  )
}

export default Home
