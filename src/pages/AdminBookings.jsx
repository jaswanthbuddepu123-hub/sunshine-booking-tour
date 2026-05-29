import { useState, useEffect } from 'react'
import BookingTable from '../components/BookingTable'
import '../styles/BookingTable.css'
import '../styles/Admin.css'

function AdminBookings() {
  const [bookings, setBookings] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [deleteConfirmId, setDeleteConfirmId] = useState(null)

  useEffect(() => {
    loadBookings()
  }, [])

  function loadBookings() {
    const data = JSON.parse(localStorage.getItem('preschool_bookings') || '[]')
    setBookings(data)
  }

  function handleDelete(id) {
    setDeleteConfirmId(id)
  }

  function confirmDelete() {
    const updated = bookings.filter(b => b.id !== deleteConfirmId)
    localStorage.setItem('preschool_bookings', JSON.stringify(updated))
    setBookings(updated)
    setDeleteConfirmId(null)
  }

  function cancelDelete() {
    setDeleteConfirmId(null)
  }

  function handleClearAll() {
    if (window.confirm('Are you sure you want to delete ALL bookings? This cannot be undone.')) {
      localStorage.removeItem('preschool_bookings')
      setBookings([])
    }
  }

  const filteredBookings = bookings.filter(b =>
    b.parentName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div style={{ background: 'var(--bg)', padding: '52px 24px 72px', minHeight: '80vh' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div className="admin-header">
          <div>
            <h1 className="admin-title">Admin Panel</h1>
            <p className="admin-subtitle">
              Manage all centre tour bookings from here.
            </p>
          </div>
          <div className="admin-badge">
            🗓️ {bookings.length} Total Booking{bookings.length !== 1 ? 's' : ''}
          </div>
        </div>

        <div className="admin-toolbar">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by parent name..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="clear-search" onClick={() => setSearchQuery('')}>✕</button>
            )}
          </div>

          {bookings.length > 0 && (
            <button className="clear-all-btn" onClick={handleClearAll}>
              🗑️ Clear All
            </button>
          )}
        </div>

        {searchQuery && (
          <p className="search-result-info">
            Showing {filteredBookings.length} result{filteredBookings.length !== 1 ? 's' : ''} for "{searchQuery}"
          </p>
        )}

        <BookingTable bookings={filteredBookings} onDelete={handleDelete} />

        {deleteConfirmId && (
          <div className="modal-overlay" onClick={cancelDelete}>
            <div className="confirm-modal" onClick={e => e.stopPropagation()}>
              <span style={{ fontSize: '2.5rem' }}>⚠️</span>
              <h3>Delete this booking?</h3>
              <p>This action cannot be undone. The booking will be permanently removed.</p>
              <div className="modal-actions">
                <button className="btn-cancel" onClick={cancelDelete}>Cancel</button>
                <button className="btn-confirm-delete" onClick={confirmDelete}>Yes, Delete</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminBookings
