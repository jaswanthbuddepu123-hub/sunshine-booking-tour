import { Link } from 'react-router-dom'
import '../styles/Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">☀️ Sunshine Preschool</span>
          <p>Nurturing little minds since 2008. We believe every child deserves a joyful start.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/book-tour">Book a Tour</Link></li>
            <li><Link to="/admin">Admin Panel</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>📍 12 Rainbow Lane, Hyderabad</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ hello@sunshinepreschool.in</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Sunshine Preschool. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
