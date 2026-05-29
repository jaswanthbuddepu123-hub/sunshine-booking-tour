import { Link } from 'react-router-dom'
import '../styles/Confirmation.css'

function ConfirmationCard({ booking }) {
  if (!booking) return null

  const details = [
    { label: 'Parent Name', value: booking.parentName, icon: '👤' },
    { label: 'Phone Number', value: booking.phone, icon: '📞' },
    { label: "Child's Name", value: booking.childName, icon: '👶' },
    { label: "Child's Age", value: booking.childAge, icon: '🎂' },
    { label: 'Visit Date', value: formatDate(booking.visitDate), icon: '📅' },
    { label: 'Time Slot', value: booking.timeSlot, icon: '🕐' },
  ]

  return (
    <div className="confirmation-card">
      <div className="confetti-bar">🎉🌟✨🎊🌈</div>

      <div className="success-icon">✅</div>
      <h2>Booking Confirmed!</h2>
      <p className="confirm-subtitle">
        Thank you, <strong>{booking.parentName}</strong>! Your tour has been booked.
        We'll call you to confirm the visit.
      </p>

      <div className="booking-ref">
        Booking ID: <strong>#{booking.id.slice(-6).toUpperCase()}</strong>
      </div>

      <div className="details-grid">
        {details.map((d, i) => (
          <div className="detail-item" key={i}>
            <span className="detail-icon">{d.icon}</span>
            <div>
              <span className="detail-label">{d.label}</span>
              <span className="detail-value">{d.value}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="confirmation-note">
        📌 Please arrive 5 minutes early. Bring this confirmation for reference.
      </div>

      <div className="confirm-actions">
        <Link to="/" className="btn-primary">Back to Home</Link>
        <Link to="/book-tour" className="btn-outline">Book Another Tour</Link>
      </div>
    </div>
  )
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const [y, m, d] = dateStr.split('-')
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return `${d} ${months[parseInt(m, 10) - 1]} ${y}`
}

export default ConfirmationCard
