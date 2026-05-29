import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/BookingForm.css'

const TIME_SLOTS = [
  '9:00 AM – 9:45 AM',
  '10:00 AM – 10:45 AM',
  '11:00 AM – 11:45 AM',
  '2:00 PM – 2:45 PM',
  '3:00 PM – 3:45 PM',
  '4:00 PM – 4:45 PM',
]

const CHILD_AGES = [
  'Under 2 years',
  '2 years',
  '3 years',
  '4 years',
  '5 years',
  '6 years',
]

const emptyForm = {
  parentName: '',
  phone: '',
  childName: '',
  childAge: '',
  visitDate: '',
  timeSlot: '',
}

function BookingForm() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  function getTodayString() {
    return new Date().toISOString().split('T')[0]
  }

  function validate() {
    const newErrors = {}

    if (!form.parentName.trim()) {
      newErrors.parentName = 'Please enter your name.'
    }

    const phoneRegex = /^[6-9]\d{9}$/
    if (!form.phone.trim()) {
      newErrors.phone = 'Please enter your phone number.'
    } else if (!phoneRegex.test(form.phone.trim())) {
      newErrors.phone = 'Enter a valid 10-digit Indian mobile number.'
    }

    if (!form.childName.trim()) {
      newErrors.childName = "Please enter your child's name."
    }

    if (!form.childAge) {
      newErrors.childAge = "Please select your child's age."
    }

    if (!form.visitDate) {
      newErrors.visitDate = 'Please select a visit date.'
    } else if (form.visitDate < getTodayString()) {
      newErrors.visitDate = 'Visit date cannot be in the past.'
    }

    if (!form.timeSlot) {
      newErrors.timeSlot = 'Please select a time slot.'
    }

    return newErrors
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const booking = {
      ...form,
      id: Date.now().toString(),
      bookedAt: new Date().toLocaleString('en-IN'),
    }

    const existing = JSON.parse(localStorage.getItem('preschool_bookings') || '[]')
    existing.push(booking)
    localStorage.setItem('preschool_bookings', JSON.stringify(existing))
    localStorage.setItem('latest_booking', JSON.stringify(booking))

    navigate('/confirmation')
  }

  return (
    <div className="booking-form-wrapper">
      <div className="form-header">
        <span className="form-icon">📅</span>
        <h2>Book Your Centre Tour</h2>
        <p>Fill in the details below and we'll confirm your visit slot within 24 hours.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="booking-form">
        <div className="form-row">
          <div className={`form-group ${errors.parentName ? 'has-error' : ''}`}>
            <label htmlFor="parentName">Parent / Guardian Name *</label>
            <input
              id="parentName"
              name="parentName"
              type="text"
              placeholder="e.g. Ananya Sharma"
              value={form.parentName}
              onChange={handleChange}
            />
            {errors.parentName && <span className="error-msg">{errors.parentName}</span>}
          </div>

          <div className={`form-group ${errors.phone ? 'has-error' : ''}`}>
            <label htmlFor="phone">Phone Number *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="e.g. 9876543210"
              value={form.phone}
              onChange={handleChange}
              maxLength={10}
            />
            {errors.phone && <span className="error-msg">{errors.phone}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className={`form-group ${errors.childName ? 'has-error' : ''}`}>
            <label htmlFor="childName">Child's Name *</label>
            <input
              id="childName"
              name="childName"
              type="text"
              placeholder="e.g. Rohan Sharma"
              value={form.childName}
              onChange={handleChange}
            />
            {errors.childName && <span className="error-msg">{errors.childName}</span>}
          </div>

          <div className={`form-group ${errors.childAge ? 'has-error' : ''}`}>
            <label htmlFor="childAge">Child's Age *</label>
            <select
              id="childAge"
              name="childAge"
              value={form.childAge}
              onChange={handleChange}
            >
              <option value="">Select age</option>
              {CHILD_AGES.map(age => (
                <option key={age} value={age}>{age}</option>
              ))}
            </select>
            {errors.childAge && <span className="error-msg">{errors.childAge}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className={`form-group ${errors.visitDate ? 'has-error' : ''}`}>
            <label htmlFor="visitDate">Preferred Visit Date *</label>
            <input
              id="visitDate"
              name="visitDate"
              type="date"
              value={form.visitDate}
              onChange={handleChange}
              min={getTodayString()}
            />
            {errors.visitDate && <span className="error-msg">{errors.visitDate}</span>}
          </div>

          <div className={`form-group ${errors.timeSlot ? 'has-error' : ''}`}>
            <label htmlFor="timeSlot">Preferred Time Slot *</label>
            <select
              id="timeSlot"
              name="timeSlot"
              value={form.timeSlot}
              onChange={handleChange}
            >
              <option value="">Select a time slot</option>
              {TIME_SLOTS.map(slot => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
            {errors.timeSlot && <span className="error-msg">{errors.timeSlot}</span>}
          </div>
        </div>

        <div className="form-note">
          <span>ℹ️</span>
          Tours run Monday to Saturday. A confirmation call will be made before your visit.
        </div>

        <button type="submit" className="submit-btn">
          Confirm Booking →
        </button>
      </form>
    </div>
  )
}

export default BookingForm
