import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ConfirmationCard from '../components/ConfirmationCard'
import '../styles/Confirmation.css'

function Confirmation() {
  const [booking, setBooking] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const saved = localStorage.getItem('latest_booking')
    if (!saved) {
      navigate('/book-tour')
      return
    }
    setBooking(JSON.parse(saved))
  }, [navigate])

  return (
    <div className="confirmation-page">
      <ConfirmationCard booking={booking} />
    </div>
  )
}

export default Confirmation
